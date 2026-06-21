import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translations, type Lang, type TKey } from "./translations";
import * as api from "./api";

export type Role = "tenant" | "landlord" | "admin";
export type View =
  | "home"
  | "properties"
  | "agents"
  | "resources"
  | "contact"
  | "dashboard"
  | "property"
  | "login"
  | "register"
  | "category";

/* ------------------------------------------------------------------ */
/*  Frontend data shapes (kept identical so UI components don’t break) */
/* ------------------------------------------------------------------ */
export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
};

export type Property = {
  id: string;
  title: string;
  location: string;
  price: number;
  type: "apartment" | "room" | "commercial";
  category: "houses" | "apartments" | "villas" | "land" | "commercial" | "offices" | "shops";
  image: string;
  images?: string[];
  verified: boolean;
  amenities: string[];
  description: string;
  landlordId: string;
  landlordName: string;
  landlordPhone: string;
  vacant: boolean;
};

export type Invoice = {
  id: string;
  tenantId: string;
  tenantName: string;
  landlordId: string;
  propertyId: string;
  propertyTitle: string;
  unit: string;
  cycle: string;
  dueDate: string;
  amount: number;
  status: "paid" | "overdue" | "pending";
};

/* ------------------------------------------------------------------ */
/*  AppState interface — must stay identical for all consumers       */
/* ------------------------------------------------------------------ */
type AppState = {
  lang: Lang;
  theme: "light" | "dark";
  role: Role;
  view: View;
  selectedPropertyId: string | null;
  categoryFilter: string | null;
  properties: Property[];
  invoices: Invoice[];
  currentUser: User | null;
  users: User[];
  isLoading: boolean;
  apiError: string | null;
  setLang: (l: Lang) => void;
  toggleTheme: () => void;
  setRole: (r: Role) => void;
  setView: (v: View) => void;
  goBack: () => void;
  openProperty: (id: string) => void;
  browseCategory: (category: string) => void;
  addProperty: (
    p: Omit<
      Property,
      "id" | "landlordId" | "landlordName" | "landlordPhone" | "verified" | "vacant"
    >,
  ) => void;
  updateProperty: (id: string, changes: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  payInvoice: (id: string) => void;
  addInvoice: (tenantName: string, unit: string, amount: number) => void;
  login: (
    identifier: string,
    password: string,
    remember: boolean,
  ) => Promise<{ ok: true; role: Role } | { ok: false; error: string }>;
  register: (
    data: Omit<User, "id">,
  ) => Promise<{ ok: true; role: Role } | { ok: false; error: string }>;
  logout: () => void;
  t: (k: TKey) => string;
  refreshData: () => Promise<void>;
};

const AppCtx = createContext<AppState | null>(null);

/* ------------------------------------------------------------------ */
/*  Mapping helpers — backend ↔ frontend                              */
/* ------------------------------------------------------------------ */
function mapBackendUser(u: api.User): User {
  return {
    id: u.id,
    fullName: u.full_name,
    email: u.email,
    phone: u.phone || "",
    password: "",
    role: u.role,
  };
}

function categoryToType(slug: string): Property["type"] {
  if (slug === "rooms") return "room";
  if (slug === "houses" || slug === "apartments" || slug === "villas") return "apartment";
  return "commercial";
}

function mapBackendProperty(p: api.Property): Property {
  const cat = (p.category_slug || "apartments") as Property["category"];
  return {
    id: p.id,
    title: p.title,
    location: p.location,
    price: Number(p.price),
    type: categoryToType(cat),
    category: cat,
    image: p.images?.[0] || "",
    images: p.images || [],
    verified: p.is_verified,
    amenities: p.amenities || [],
    description: p.description || "",
    landlordId: p.landlord_id,
    landlordName: p.landlord_name || "",
    landlordPhone: p.landlord_phone || "",
    vacant: p.vacant,
  };
}

function mapBackendInvoice(i: api.Invoice): Invoice {
  const s = i.status as string;
  return {
    id: i.id,
    tenantId: i.tenant_id,
    tenantName: i.tenant_name || "",
    landlordId: i.landlord_id,
    propertyId: i.property_id || "",
    propertyTitle: i.property_title || "",
    unit: "—",
    cycle: "Monthly",
    dueDate: i.due_date?.slice(0, 10) || "",
    amount: Number(i.amount),
    status: s === "cancelled" || s === "void" ? "pending" : (s as Invoice["status"]),
  };
}

function getErrorMessage(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}

/* ------------------------------------------------------------------ */
/*  Provider                                                           */
/* ------------------------------------------------------------------ */
export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [role, setRole] = useState<Role>("tenant");
  const [view, setView] = useState<View>("home");
  const [navHistory, setNavHistory] = useState<View[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  /* ── init: restore theme + try restore session ── */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedTheme = localStorage.getItem("dm_theme") as "light" | "dark" | null;
    const savedLang = localStorage.getItem("dm_lang") as Lang | null;
    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLang(savedLang);

    // Try to restore session from stored token
    api
      .getMe()
      .then(({ user }) => {
        const u = mapBackendUser(user);
        setCurrentUser(u);
        setRole(u.role);
      })
      .catch(() => {
        // no valid session, stay logged out
      });
  }, []);

  /* ── theme / lang side-effects ── */
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (typeof window !== "undefined") localStorage.setItem("dm_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("dm_lang", lang);
  }, [lang]);

  /* ── fetch public data on mount ── */
  const refreshData = useCallback(async () => {
    setIsLoading(true);
    setApiError(null);
    try {
      // Fetch properties
      const propsRes = await api.getAllProperties();
      setProperties(propsRes.properties.map(mapBackendProperty));

      // If logged in, fetch invoices
      if (currentUser) {
        try {
          const invRes = await api.getMyInvoices();
          setInvoices(invRes.invoices.map(mapBackendInvoice));
        } catch {
          setInvoices([]);
        }

        // Fetch landlords list
        try {
          const llRes = await api.getLandlords();
          setUsers(llRes.landlords.map(mapBackendUser));
        } catch {
          setUsers([]);
        }
      }
    } catch (err: unknown) {
      setApiError(getErrorMessage(err, "Failed to load data"));
    } finally {
      setIsLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    refreshData().catch(() => {});
  }, [refreshData]);

  const value = useMemo<AppState>(
    () => ({
      lang,
      theme,
      role,
      view,
      selectedPropertyId,
      categoryFilter,
      properties,
      invoices,
      currentUser,
      users,
      isLoading,
      apiError,
      setLang,
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
      setRole,
      setView: (v) => {
        setNavHistory((prev) => [...prev, view]);
        setView(v);
      },
      goBack: () => {
        setNavHistory((prev) => {
          if (prev.length === 0) {
            setView("home");
            return prev;
          }
          const last = prev[prev.length - 1];
          setView(last);
          return prev.slice(0, -1);
        });
      },
      openProperty: (id) => {
        setSelectedPropertyId(id);
        setView("property");
      },
      browseCategory: (category) => {
        setCategoryFilter(category);
        setView("category");
      },
      addProperty: async (p) => {
        try {
          const catMap: Record<string, string> = {
            houses: "houses",
            apartments: "apartments",
            villas: "villas",
            land: "land",
            commercial: "commercial",
            offices: "offices",
            shops: "shops",
          };

          // Fetch categories to find correct category_id
          const catRes = await api.getAllCategories();
          const cat = catRes.categories.find((c) => c.slug === p.category);

          const res = await api.createProperty({
            title: p.title,
            description: p.description,
            price: p.price,
            location: p.location,
            address: "",
            bedrooms: p.type === "apartment" ? 2 : null,
            bathrooms: p.type === "apartment" ? 1 : null,
            area_sqm: null,
            category_id: cat?.id || null,
            images: p.images || [],
            amenities: p.amenities,
            is_featured: false,
            vacant: true,
          });

          setProperties((prev) => [...prev, mapBackendProperty(res.property)]);
        } catch (err: unknown) {
          setApiError(getErrorMessage(err, "Failed to add property"));
        }
      },
      updateProperty: async (id, changes) => {
        try {
          const res = await api.updateProperty(id, changes);
          setProperties((prev) =>
            prev.map((p) => (p.id === id ? mapBackendProperty(res.property) : p)),
          );
        } catch (err: unknown) {
          setApiError(getErrorMessage(err, "Failed to update property"));
        }
      },
      deleteProperty: async (id) => {
        try {
          await api.deleteProperty(id);
          setProperties((prev) => prev.filter((p) => p.id !== id));
          setInvoices((prev) => prev.filter((i) => i.propertyId !== id));
        } catch (err: unknown) {
          setApiError(getErrorMessage(err, "Failed to delete property"));
        }
      },
      payInvoice: async (id) => {
        try {
          const res = await api.payInvoice(id);
          setInvoices((prev) =>
            prev.map((i) => (i.id === id ? mapBackendInvoice(res.invoice) : i)),
          );
        } catch (err: unknown) {
          setApiError(getErrorMessage(err, "Failed to pay invoice"));
        }
      },
      addInvoice: async (tenantName, unit, amount) => {
        try {
          const property =
            properties.find((p) => p.landlordId === currentUser?.id) ?? properties[0];
          const res = await api.createInvoice({
            tenant_id: currentUser?.id || "",
            property_id: property?.id || "",
            amount,
            due_date: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
            description: `Invoice for ${tenantName}`,
          });
          setInvoices((prev) => [...prev, mapBackendInvoice(res.invoice)]);
        } catch (err: unknown) {
          setApiError(getErrorMessage(err, "Failed to add invoice"));
        }
      },
      login: async (identifier, password, remember) => {
        try {
          setApiError(null);
          const res = await api.login({ identifier, password }, remember);
          const u = mapBackendUser(res.user);
          setCurrentUser(u);
          setRole(u.role);
          setView("dashboard");

          // Refresh data after login
          const propsRes = await api.getAllProperties();
          setProperties(propsRes.properties.map(mapBackendProperty));

          try {
            const invRes = await api.getMyInvoices();
            setInvoices(invRes.invoices.map(mapBackendInvoice));
          } catch {
            setInvoices([]);
          }

          return { ok: true, role: u.role };
        } catch (err: unknown) {
          const msg = getErrorMessage(err, "invalidCredentials");
          setApiError(msg);
          return { ok: false, error: msg };
        }
      },
      register: async (data) => {
        try {
          setApiError(null);
          const res = await api.register({
            email: data.email,
            password: data.password,
            full_name: data.fullName,
            phone: data.phone,
            role: data.role === "admin" ? "tenant" : data.role,
          });
          const u = mapBackendUser(res.user);
          setCurrentUser(u);
          setRole(u.role);
          setView("dashboard");

          const propsRes = await api.getAllProperties();
          setProperties(propsRes.properties.map(mapBackendProperty));

          return { ok: true, role: u.role };
        } catch (err: unknown) {
          const msg = getErrorMessage(err, "emailTaken");
          setApiError(msg);
          return { ok: false, error: msg };
        }
      },
      logout: () => {
        api.logout().catch(() => {});
        setCurrentUser(null);
        setView("home");
        setInvoices([]);
        setUsers([]);
      },
      t: (k) => translations[lang][k] ?? translations.en[k] ?? k,
      refreshData,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      lang,
      theme,
      role,
      view,
      selectedPropertyId,
      categoryFilter,
      properties,
      invoices,
      currentUser,
      users,
      isLoading,
      apiError,
    ],
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function formatTsh(n: number) {
  return n.toLocaleString("en-US") + " Tsh";
}
