import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations, type Lang, type TKey } from "./translations";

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
  | "register";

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
  propertyTitle: string;
  unit: string;
  cycle: string;
  dueDate: string;
  amount: number;
  status: "paid" | "overdue" | "pending";
};

type AppState = {
  lang: Lang;
  theme: "light" | "dark";
  role: Role;
  view: View;
  selectedPropertyId: string | null;
  properties: Property[];
  invoices: Invoice[];
  currentUser: User | null;
  users: User[];
  setLang: (l: Lang) => void;
  toggleTheme: () => void;
  setRole: (r: Role) => void;
  setView: (v: View) => void;
  openProperty: (id: string) => void;
  addProperty: (
    p: Omit<
      Property,
      "id" | "landlordId" | "landlordName" | "landlordPhone" | "verified" | "vacant"
    >,
  ) => void;
  payInvoice: (id: string) => void;
  addInvoice: (tenantName: string, unit: string, amount: number) => void;
  login: (
    identifier: string,
    password: string,
    remember: boolean,
  ) => { ok: true; role: Role } | { ok: false; error: string };
  register: (data: Omit<User, "id">) => { ok: true; role: Role } | { ok: false; error: string };
  logout: () => void;
  t: (k: TKey) => string;
};

const AppCtx = createContext<AppState | null>(null);

const seedProperties: Property[] = [
  {
    id: "p1",
    title: "Modern 2BR Apartment",
    location: "Masaki, Dar es Salaam",
    price: 850000,
    type: "apartment",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "subMeter", "parking", "security"],
    description:
      "Spacious 2-bedroom apartment with sea view, fully furnished, in the heart of Masaki.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: false,
  },
  {
    id: "p2",
    title: "Single Room — Sinza",
    location: "Sinza, Dar es Salaam",
    price: 180000,
    type: "room",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    verified: true,
    amenities: ["waterAvailable", "subMeter"],
    description: "Clean, well-ventilated single room. Shared bathroom. Quiet neighborhood.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p3",
    title: "Commercial Space",
    location: "Dodoma CBD",
    price: 1200000,
    type: "commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    verified: true,
    amenities: ["security", "parking"],
    description: "Prime commercial space, ground floor, perfect for retail or office.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p4",
    title: "Cozy 1BR Apartment",
    location: "Mikocheni, Dar es Salaam",
    price: 450000,
    type: "apartment",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800",
    verified: true,
    amenities: ["waterAvailable", "subMeter", "security"],
    description: "Bright 1-bedroom with balcony, modern kitchen, secure compound.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: false,
  },
  {
    id: "p5",
    title: "Family House",
    location: "Mbezi Beach",
    price: 1500000,
    type: "apartment",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    verified: false,
    amenities: ["waterAvailable", "parking", "security"],
    description: "4-bedroom standalone house with garden and parking for two cars.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p6",
    title: "Student Room",
    location: "Kinondoni",
    price: 120000,
    type: "room",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",
    verified: true,
    amenities: ["waterAvailable"],
    description: "Affordable room near UDSM, ideal for students.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
];

const seedInvoices: Invoice[] = [
  {
    id: "i1",
    tenantId: "t1",
    tenantName: "Asha Mwinyi",
    landlordId: "l1",
    propertyTitle: "Modern 2BR Apartment",
    unit: "A-101",
    cycle: "Monthly",
    dueDate: "2026-06-30",
    amount: 850000,
    status: "pending",
  },
  {
    id: "i2",
    tenantId: "t1",
    tenantName: "Asha Mwinyi",
    landlordId: "l1",
    propertyTitle: "Modern 2BR Apartment",
    unit: "A-101",
    cycle: "Monthly",
    dueDate: "2026-05-30",
    amount: 850000,
    status: "overdue",
  },
  {
    id: "i3",
    tenantId: "t2",
    tenantName: "Baraka John",
    landlordId: "l1",
    propertyTitle: "Cozy 1BR Apartment",
    unit: "B-204",
    cycle: "Monthly",
    dueDate: "2026-05-15",
    amount: 450000,
    status: "paid",
  },
  {
    id: "i4",
    tenantId: "t2",
    tenantName: "Baraka John",
    landlordId: "l1",
    propertyTitle: "Cozy 1BR Apartment",
    unit: "B-204",
    cycle: "Monthly",
    dueDate: "2026-06-15",
    amount: 450000,
    status: "pending",
  },
];

const seedUsers: User[] = [
  {
    id: "u-admin",
    fullName: "System Admin",
    email: "admin@dalali.tz",
    phone: "0700000000",
    password: "admin123",
    role: "admin",
  },
  {
    id: "u-landlord",
    fullName: "Juma Hassan",
    email: "juma@dalali.tz",
    phone: "0712345678",
    password: "landlord123",
    role: "landlord",
  },
  {
    id: "u-tenant",
    fullName: "Asha Mwinyi",
    email: "asha@dalali.tz",
    phone: "0765432100",
    password: "tenant123",
    role: "tenant",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [role, setRole] = useState<Role>("tenant");
  const [view, setView] = useState<View>("home");
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [properties, setProperties] = useState<Property[]>(seedProperties);
  const [invoices, setInvoices] = useState<Invoice[]>(seedInvoices);
  const [users, setUsers] = useState<User[]>(seedUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedTheme = localStorage.getItem("dm_theme") as "light" | "dark" | null;
    const savedLang = localStorage.getItem("dm_lang") as Lang | null;
    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLang(savedLang);
    try {
      const savedUsers = localStorage.getItem("dm_users");
      if (savedUsers) setUsers(JSON.parse(savedUsers));
      const savedSession =
        localStorage.getItem("dm_session") || sessionStorage.getItem("dm_session");
      if (savedSession) {
        const u: User = JSON.parse(savedSession);
        setCurrentUser(u);
        setRole(u.role);
        setView("dashboard");
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (typeof window !== "undefined") localStorage.setItem("dm_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("dm_lang", lang);
  }, [lang]);

  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("dm_users", JSON.stringify(users));
  }, [users]);

  const value = useMemo<AppState>(
    () => ({
      lang,
      theme,
      role,
      view,
      selectedPropertyId,
      properties,
      invoices,
      currentUser,
      users,
      setLang,
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
      setRole,
      setView,
      openProperty: (id) => {
        setSelectedPropertyId(id);
        setView("property");
      },
      addProperty: (p) => {
        setProperties((prev) => [
          ...prev,
          {
            ...p,
            id: `p${Date.now()}`,
            landlordId: "l1",
            landlordName: "Juma Hassan",
            landlordPhone: "+255712345678",
            verified: false,
            vacant: true,
          },
        ]);
      },
      payInvoice: (id) => {
        setInvoices((prev) => prev.map((i) => (i.id === id ? { ...i, status: "paid" } : i)));
      },
      addInvoice: (tenantName, unit, amount) => {
        setInvoices((prev) => [
          ...prev,
          {
            id: `i${Date.now()}`,
            tenantId: "t-new",
            tenantName,
            landlordId: "l1",
            propertyTitle: "—",
            unit,
            cycle: "Monthly",
            dueDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
            amount,
            status: "pending",
          },
        ]);
      },
      login: (identifier, password, remember) => {
        const id = identifier.trim().toLowerCase();
        const user = users.find(
          (u) =>
            (u.email.toLowerCase() === id || u.phone === identifier.trim()) &&
            u.password === password,
        );
        if (!user) return { ok: false, error: "invalidCredentials" };
        setCurrentUser(user);
        setRole(user.role);
        setView("dashboard");
        if (typeof window !== "undefined") {
          const store = remember ? localStorage : sessionStorage;
          store.setItem("dm_session", JSON.stringify(user));
          (remember ? sessionStorage : localStorage).removeItem("dm_session");
        }
        return { ok: true, role: user.role };
      },
      register: (data) => {
        if (data.role === "admin") return { ok: false, error: "invalidCredentials" };
        if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
          return { ok: false, error: "emailTaken" };
        }
        const newUser: User = { ...data, id: `u${Date.now()}` };
        setUsers((prev) => [...prev, newUser]);
        setCurrentUser(newUser);
        setRole(newUser.role);
        setView("dashboard");
        if (typeof window !== "undefined") {
          localStorage.setItem("dm_session", JSON.stringify(newUser));
        }
        return { ok: true, role: newUser.role };
      },
      logout: () => {
        setCurrentUser(null);
        setView("home");
        if (typeof window !== "undefined") {
          localStorage.removeItem("dm_session");
          sessionStorage.removeItem("dm_session");
        }
      },
      t: (k) => translations[lang][k] ?? translations.en[k] ?? k,
    }),
    [lang, theme, role, view, selectedPropertyId, properties, invoices, currentUser, users],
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
