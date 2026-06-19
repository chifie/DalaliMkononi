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
  | "register"
  | "category";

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
    category: "apartments",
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
    category: "apartments",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200",
    ],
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
    category: "commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    ],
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
    category: "apartments",
    image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800",
    images: [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
    ],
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
    category: "houses",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
      "https://images.unsplash.com/photo-1575517111839-3a3843a7f794?w=1200",
      "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=1200",
    ],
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
    category: "apartments",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable"],
    description: "Affordable room near UDSM, ideal for students.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  // Houses
  {
    id: "p7",
    title: "3BR Bungalow with Garden",
    location: "Mikocheni, Dar es Salaam",
    price: 1200000,
    type: "apartment",
    category: "houses",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
      "https://images.unsplash.com/photo-1575517111839-3a3843a7f794?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "parking", "security"],
    description:
      "Beautiful 3-bedroom bungalow with spacious garden, modern kitchen, and secure compound in a quiet neighborhood.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p8",
    title: "4BR Executive House",
    location: "Mbezi Beach, Dar es Salaam",
    price: 2500000,
    type: "apartment",
    category: "houses",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "parking", "security"],
    description:
      "Luxurious 4-bedroom executive house with swimming pool, fitted kitchen, and 24-hour security.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p9",
    title: "2BR Modern House",
    location: "Sinza, Dar es Salaam",
    price: 650000,
    type: "apartment",
    category: "houses",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
    ],
    verified: false,
    amenities: ["waterAvailable", "parking"],
    description:
      "Modern 2-bedroom house with tiled floors, built-in wardrobes, and a small backyard.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  // Villas
  {
    id: "p10",
    title: "Luxury Beachfront Villa",
    location: "Kunduchi, Dar es Salaam",
    price: 5000000,
    type: "apartment",
    category: "villas",
    image: "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=800",
    images: [
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "parking", "security"],
    description:
      "Exquisite beachfront villa with private pool, panoramic ocean views, and premium finishes throughout.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p11",
    title: "Hilltop Luxury Villa",
    location: "Arusha",
    price: 3500000,
    type: "apartment",
    category: "villas",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "parking", "security"],
    description:
      "Stunning hilltop villa in Arusha with panoramic views of Mount Meru, infinity pool, and lush gardens.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p12",
    title: "Beachside Villa with Pool",
    location: "Zanzibar",
    price: 6000000,
    type: "apartment",
    category: "villas",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "parking", "security"],
    description:
      "Beautiful beachside villa in Zanzibar with private pool, traditional Swahili architecture, and modern amenities.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  // Land
  {
    id: "p13",
    title: "Prime Residential Plot",
    location: "Mikocheni, Dar es Salaam",
    price: 80000000,
    type: "commercial",
    category: "land",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
      "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable", "security"],
    description:
      "Prime residential plot in Mikocheni, 500 sqm, with title deed, ready for construction.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p14",
    title: "Agricultural Land",
    location: "Morogoro",
    price: 25000000,
    type: "commercial",
    category: "land",
    image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800",
    images: [
      "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
    ],
    verified: true,
    amenities: ["waterAvailable"],
    description:
      "Fertile agricultural land in Morogoro, 5 acres, with water access and road frontage.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p15",
    title: "Commercial Plot CBD",
    location: "Dodoma",
    price: 120000000,
    type: "commercial",
    category: "land",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
    ],
    verified: true,
    amenities: ["security", "parking"],
    description:
      "Commercial plot in Dodoma CBD, 1,000 sqm, ideal for office building or retail development.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  // Offices
  {
    id: "p16",
    title: "Modern Office Space",
    location: "Masaki, Dar es Salaam",
    price: 2000000,
    type: "commercial",
    category: "offices",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    ],
    verified: true,
    amenities: ["security", "parking"],
    description:
      "Fully furnished modern office space in Masaki, open-plan layout with meeting rooms and high-speed internet.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p17",
    title: "Executive Office Suite",
    location: "Upanga, Dar es Salaam",
    price: 1500000,
    type: "commercial",
    category: "offices",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    ],
    verified: true,
    amenities: ["security", "parking"],
    description:
      "Executive office suite in Upanga, private offices with reception area and boardroom.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p18",
    title: "Co-working Space Desks",
    location: "Kijitonyama, Dar es Salaam",
    price: 350000,
    type: "commercial",
    category: "offices",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
    ],
    verified: false,
    amenities: ["security"],
    description:
      "Affordable co-working space with dedicated desks, high-speed WiFi, and meeting room access.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  // Shops
  {
    id: "p19",
    title: "Retail Shop Space",
    location: "Mlimani City, Dar es Salaam",
    price: 1800000,
    type: "commercial",
    category: "shops",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200",
    ],
    verified: true,
    amenities: ["security", "parking"],
    description:
      "Prime retail shop in Mlimani City, high foot traffic area, perfect for fashion or electronics.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p20",
    title: "Corner Shop Space",
    location: "Kariakoo, Dar es Salaam",
    price: 850000,
    type: "commercial",
    category: "shops",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800",
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200",
    ],
    verified: true,
    amenities: ["security"],
    description:
      "Busy corner shop in Kariakoo market area, high visibility and foot traffic daily.",
    landlordId: "l1",
    landlordName: "Juma Hassan",
    landlordPhone: "+255712345678",
    vacant: true,
  },
  {
    id: "p21",
    title: "Boutique Store Front",
    location: "Msasani, Dar es Salaam",
    price: 1200000,
    type: "commercial",
    category: "shops",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800",
    images: [
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200",
    ],
    verified: true,
    amenities: ["security", "parking"],
    description: "Charming boutique store front in Msasani, ideal for fashion, gifts, or a café.",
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
    propertyId: "p1",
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
    propertyId: "p1",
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
    propertyId: "p4",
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
    propertyId: "p4",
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
  const [navHistory, setNavHistory] = useState<View[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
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
    } catch {
      // session data is corrupt; reset silently
    }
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
      categoryFilter,
      properties,
      invoices,
      currentUser,
      users,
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
      updateProperty: (id, changes) => {
        setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes } : p)));
      },
      deleteProperty: (id) => {
        setProperties((prev) => prev.filter((p) => p.id !== id));
        setInvoices((prev) => prev.filter((i) => i.propertyId !== id));
      },
      payInvoice: (id) => {
        setInvoices((prev) => prev.map((i) => (i.id === id ? { ...i, status: "paid" } : i)));
      },
      addInvoice: (tenantName, unit, amount) => {
        const property = properties.find((p) => p.landlordId === currentUser?.id) ?? properties[0];
        setInvoices((prev) => [
          ...prev,
          {
            id: `i${Date.now()}`,
            tenantId: "t-new",
            tenantName,
            landlordId: property?.landlordId ?? currentUser?.id ?? "l1",
            propertyId: property?.id ?? "p1",
            propertyTitle: property?.title ?? "—",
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
        const nextUsers = [...users, newUser];
        setUsers(nextUsers);
        setCurrentUser(newUser);
        setRole(newUser.role);
        setView("dashboard");
        if (typeof window !== "undefined") {
          localStorage.setItem("dm_users", JSON.stringify(nextUsers));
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
