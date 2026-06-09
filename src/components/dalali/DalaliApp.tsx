import { useEffect, useMemo, useRef, useState, type ReactNode, type FormEvent } from "react";
import { toast, Toaster } from "sonner";
import {
  Home, Building2, LayoutDashboard, Sun, Moon, Globe, Menu, X,
  MapPin, Search, BadgeCheck, Phone, Droplet, Zap, Car, Shield,
  CheckCircle2, AlertCircle, Clock, Plus, ChevronLeft, ChevronRight,
  Users, Wallet, TrendingUp, DoorOpen, Loader2, Smartphone, Calendar,
  Eye, EyeOff, LogOut, UserPlus, LogIn, Mail, Lock, User as UserIcon, KeyRound,
  Star, Heart, Bed, Bath, Maximize2, Trees, Briefcase, Store, Warehouse,
  Quote, Instagram, Linkedin, Send, ArrowRight, Sparkles, Award,
  HeartHandshake, MessageCircle, Headphones, Building,
} from "lucide-react";
import { AppProvider, useApp, formatTsh, type Property, type Invoice, type Role, type View } from "@/lib/app-context";

/* ---------- Primitives ---------- */
function Button({ children, variant = "primary", className = "", ...rest }: {
  children: ReactNode; variant?: "primary" | "ghost" | "outline" | "danger" | "success"; className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const base = "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow-md",
    ghost: "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200",
    outline: "border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white",
  };
  return <button className={`${base} ${variants[variant]} ${className}`} {...rest}>{children}</button>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 ${className}`}>{children}</div>;
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${props.className ?? ""}`} />;
}

function Select({ children, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return <select {...rest} className={`w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${rest.className ?? ""}`}>{children}</select>;
}

function Modal({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-[fadeIn_0.2s_ease-out]" onClick={onClose}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-[scaleIn_0.2s_ease-out]" onClick={(e) => e.stopPropagation()}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-5 h-5 text-slate-500" /></button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

function Badge({ children, color }: { children: ReactNode; color: "green" | "red" | "amber" | "indigo" }) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    indigo: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  };
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>{children}</span>;
}

/* ---------- Navbar ---------- */
function Navbar() {
  const { t, lang, setLang, theme, toggleTheme, view, setView, currentUser, logout } = useApp();
  const [open, setOpen] = useState(false);
  const navItems: { key: typeof view; label: string; icon: any }[] = [
    { key: "home", label: t("home"), icon: Home },
    { key: "properties", label: t("properties"), icon: Building2 },
    ...(currentUser ? [{ key: "dashboard" as const, label: t("dashboard"), icon: LayoutDashboard }] : []),
  ];
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => setView("home")} className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white"><Home className="w-4 h-4" /></div>
          DalaliMkononi
        </button>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((n) => (
            <button key={n.key} onClick={() => setView(n.key)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${view === n.key ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
              <n.icon className="w-4 h-4" />{n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === "en" ? "sw" : "en")} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1 text-xs font-semibold">
            <Globe className="w-4 h-4" />{lang.toUpperCase()}
          </button>
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2">
              <div className="text-right leading-tight">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">{currentUser.fullName.split(" ")[0]}</p>
                <p className="text-[10px] uppercase tracking-wide text-indigo-600 dark:text-indigo-400">{t(currentUser.role)}</p>
              </div>
              <button onClick={() => { logout(); toast.success(t("loggedOut")); }} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600" title={t("logout")}>
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1">
              <Button variant="ghost" onClick={() => setView("login")}><LogIn className="w-4 h-4" />{t("signIn")}</Button>
              <Button onClick={() => setView("register")}><UserPlus className="w-4 h-4" />{t("signUp")}</Button>
            </div>
          )}
          <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-2 bg-white dark:bg-slate-900">
          {navItems.map((n) => (
            <button key={n.key} onClick={() => { setView(n.key); setOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              <n.icon className="w-4 h-4" />{n.label}
            </button>
          ))}
          {currentUser ? (
            <button onClick={() => { logout(); setOpen(false); toast.success(t("loggedOut")); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
              <LogOut className="w-4 h-4" />{t("logout")} ({currentUser.fullName})
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => { setView("login"); setOpen(false); }}><LogIn className="w-4 h-4" />{t("signIn")}</Button>
              <Button onClick={() => { setView("register"); setOpen(false); }}><UserPlus className="w-4 h-4" />{t("signUp")}</Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

/* ---------- Landing ---------- */
function Landing() {
  const { t, setView } = useApp();
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">{t("heroTitle")}</h1>
          <p className="mt-4 text-lg md:text-xl text-indigo-100 max-w-2xl">{t("heroSubtitle")}</p>
          <div className="mt-8"><Button variant="success" onClick={() => setView("properties")}><Search className="w-4 h-4" />{t("browseProperties")}</Button></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
        <Card className="p-6 shadow-xl">
          <SearchBar onSearch={() => setView("properties")} />
        </Card>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: BadgeCheck, title: t("verifiedListings"), desc: t("verifiedListingsDesc"), color: "text-emerald-600" },
          { icon: Smartphone, title: t("directPayments"), desc: t("directPaymentsDesc"), color: "text-indigo-600" },
          { icon: Wallet, title: t("noHiddenFees"), desc: t("noHiddenFeesDesc"), color: "text-amber-600" },
        ].map((f, i) => (
          <Card key={i} className="p-6 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg">
            <f.icon className={`w-10 h-10 ${f.color}`} />
            <h3 className="mt-4 font-semibold text-lg text-slate-900 dark:text-white">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}

function SearchBar({ onSearch }: { onSearch: () => void }) {
  const { t } = useApp();
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch(); }} className="grid md:grid-cols-4 gap-3">
      <div className="md:col-span-2">
        <label className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" />{t("searchLocation")}</label>
        <Input placeholder="Sinza, Masaki, Dodoma..." />
      </div>
      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">{t("propertyType")}</label>
        <Select>
          <option value="">{t("allTypes")}</option>
          <option value="apartment">{t("apartment")}</option>
          <option value="room">{t("room")}</option>
          <option value="commercial">{t("commercial")}</option>
        </Select>
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full"><Search className="w-4 h-4" />{t("search")}</Button>
      </div>
    </form>
  );
}

/* ---------- Properties Grid ---------- */
function PropertiesPage() {
  const { properties, t, openProperty } = useApp();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000000);

  const filtered = useMemo(() => properties.filter((p) =>
    (!q || p.location.toLowerCase().includes(q.toLowerCase()) || p.title.toLowerCase().includes(q.toLowerCase())) &&
    (!type || p.type === type) &&
    p.price <= maxPrice
  ), [properties, q, type, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{t("browseProperties")}</h1>
      <Card className="mt-6 p-4 grid md:grid-cols-4 gap-3">
        <div className="md:col-span-2">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">{t("searchLocation")}</label>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Masaki, Sinza..." />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">{t("propertyType")}</label>
          <Select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t("allTypes")}</option>
            <option value="apartment">{t("apartment")}</option>
            <option value="room">{t("room")}</option>
            <option value="commercial">{t("commercial")}</option>
          </Select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">{t("budget")}: {formatTsh(maxPrice)}</label>
          <input type="range" min={100000} max={2000000} step={50000} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-indigo-600" />
        </div>
      </Card>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => <PropertyCard key={p.id} property={p} onClick={() => openProperty(p.id)} />)}
        {filtered.length === 0 && <div className="col-span-full text-center py-12 text-slate-500">No properties match your filters.</div>}
      </div>
    </div>
  );
}

function PropertyCard({ property, onClick }: { property: Property; onClick: () => void }) {
  const { t } = useApp();
  return (
    <Card className="overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer group" >
      <div onClick={onClick} className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {property.verified && <div className="absolute top-3 left-3"><Badge color="green"><BadgeCheck className="w-3 h-3" />{t("verified")}</Badge></div>}
        <div className="absolute top-3 right-3"><Badge color="indigo">{t(property.type)}</Badge></div>
      </div>
      <div className="p-4" onClick={onClick}>
        <h3 className="font-semibold text-slate-900 dark:text-white">{property.title}</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3" />{property.location}</p>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{formatTsh(property.price)}</span>
          <span className="text-xs text-slate-500">{t("perMonth")}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {property.amenities.slice(0, 3).map((a) => <Badge key={a} color="indigo">{t(a as any)}</Badge>)}
        </div>
      </div>
    </Card>
  );
}

/* ---------- Property Details ---------- */
function PropertyDetails() {
  const { properties, selectedPropertyId, setView, t } = useApp();
  const property = properties.find((p) => p.id === selectedPropertyId);
  const [imgIdx, setImgIdx] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  if (!property) return null;
  const images = property.images ?? [property.image];
  const amenityIcons: Record<string, any> = { waterAvailable: Droplet, subMeter: Zap, parking: Car, security: Shield };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button onClick={() => setView("properties")} className="text-sm text-indigo-600 hover:underline flex items-center gap-1 mb-4"><ChevronLeft className="w-4 h-4" />{t("properties")}</button>
      <Card className="overflow-hidden">
        <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800">
          <img src={images[imgIdx]} alt={property.title} className="w-full h-full object-cover" />
          {images.length > 1 && (
            <>
              <button onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={() => setImgIdx((i) => (i + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow"><ChevronRight className="w-5 h-5" /></button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {images.map((_, i) => <button key={i} onClick={() => setImgIdx(i)} className={`w-2 h-2 rounded-full ${i === imgIdx ? "bg-white" : "bg-white/50"}`} />)}
              </div>
            </>
          )}
          {property.verified && <div className="absolute top-4 left-4"><Badge color="green"><BadgeCheck className="w-3 h-3" />{t("verified")}</Badge></div>}
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{property.title}</h1>
              <p className="mt-1 text-slate-500 dark:text-slate-400 flex items-center gap-1"><MapPin className="w-4 h-4" />{property.location}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{formatTsh(property.price)}</div>
              <div className="text-xs text-slate-500">{t("perMonth")}</div>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="font-semibold text-slate-900 dark:text-white">{t("description")}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{property.description}</p>
          </div>
          <div className="mt-6">
            <h3 className="font-semibold text-slate-900 dark:text-white">{t("amenities")}</h3>
            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
              {property.amenities.map((a) => {
                const Icon = amenityIcons[a] ?? CheckCircle2;
                return (
                  <div key={a} className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                    <Icon className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">{t(a as any)}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setBookOpen(true)}><Calendar className="w-4 h-4" />{t("bookViewing")}</Button>
            <Button variant="outline" onClick={() => setContactOpen(true)}><Phone className="w-4 h-4" />{t("contactLandlord")}</Button>
          </div>
        </div>
      </Card>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} property={property} />
      <BookViewingModal open={bookOpen} onClose={() => setBookOpen(false)} />
    </div>
  );
}

function ContactModal({ open, onClose, property }: { open: boolean; onClose: () => void; property: Property }) {
  const { t } = useApp();
  const [sent, setSent] = useState(false);
  return (
    <Modal open={open} onClose={() => { setSent(false); onClose(); }} title={t("contactLandlord")}>
      {sent ? (
        <div className="text-center py-6">
          <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
          <p className="mt-3 font-medium text-slate-900 dark:text-white">{t("sendMessage")} ✓</p>
          <p className="mt-1 text-sm text-slate-500">{property.landlordName} · {property.landlordPhone}</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-3">
          <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("yourName")}</label><Input required /></div>
          <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("yourPhone")}</label><Input required type="tel" /></div>
          <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("yourMessage")}</label>
            <textarea required rows={3} className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={onClose}>{t("cancel")}</Button><Button type="submit">{t("sendMessage")}</Button></div>
        </form>
      )}
    </Modal>
  );
}

function BookViewingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useApp();
  const [date, setDate] = useState("");
  const [done, setDone] = useState(false);
  return (
    <Modal open={open} onClose={() => { setDone(false); onClose(); }} title={t("bookViewing")}>
      {done ? (
        <div className="text-center py-6">
          <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
          <p className="mt-3 font-medium text-slate-900 dark:text-white">Booked for {date}</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-3">
          <Input type="date" required value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} />
          <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={onClose}>{t("cancel")}</Button><Button type="submit">{t("save")}</Button></div>
        </form>
      )}
    </Modal>
  );
}

/* ---------- Dashboards ---------- */
function Dashboard() {
  const { role } = useApp();
  if (role === "landlord") return <LandlordDashboard />;
  if (role === "admin") return <AdminDashboard />;
  return <TenantDashboard />;
}

function MetricCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {
  return (
    <Card className="p-5 hover:-translate-y-0.5 transition-transform">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}><Icon className="w-6 h-6" /></div>
      </div>
    </Card>
  );
}

function LandlordDashboard() {
  const { t, properties, invoices, addProperty, addInvoice } = useApp();
  const [addOpen, setAddOpen] = useState(false);
  const myProps = properties;
  const revenue = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const overdue = invoices.filter((i) => i.status === "overdue").length;
  const vacant = myProps.filter((p) => p.vacant).length;
  const active = myProps.filter((p) => !p.vacant).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{t("landlord")} {t("dashboard")}</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Karibu Juma Hassan</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={TrendingUp} label={t("totalRevenue")} value={formatTsh(revenue)} color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30" />
        <MetricCard icon={Users} label={t("activeTenants")} value={String(active)} color="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30" />
        <MetricCard icon={DoorOpen} label={t("vacantUnits")} value={String(vacant)} color="bg-amber-100 text-amber-600 dark:bg-amber-900/30" />
        <MetricCard icon={AlertCircle} label={t("overduePayments")} value={String(overdue)} color="bg-red-100 text-red-600 dark:bg-red-900/30" />
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900 dark:text-white">{t("myProperties")}</h2>
          <Button onClick={() => setAddOpen(true)}><Plus className="w-4 h-4" />{t("addProperty")}</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myProps.map((p) => (
            <div key={p.id} className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
              <img src={p.image} className="w-full h-32 object-cover" alt={p.title} />
              <div className="p-3">
                <p className="font-medium text-sm text-slate-900 dark:text-white truncate">{p.title}</p>
                <p className="text-xs text-slate-500">{p.location}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-indigo-600">{formatTsh(p.price)}</span>
                  {p.vacant ? <Badge color="amber">Vacant</Badge> : <Badge color="green">Occupied</Badge>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">{t("tenantLedger")}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-slate-700">
                <th className="py-2 pr-3">{t("tenantName")}</th>
                <th className="py-2 pr-3">{t("unit")}</th>
                <th className="py-2 pr-3">{t("rentCycle")}</th>
                <th className="py-2 pr-3">{t("dueDate")}</th>
                <th className="py-2 pr-3">{t("price")}</th>
                <th className="py-2 pr-3">{t("status")}</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((i) => (
                <tr key={i.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 pr-3 text-slate-900 dark:text-white">{i.tenantName}</td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{i.unit}</td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{i.cycle}</td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{i.dueDate}</td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">{formatTsh(i.amount)}</td>
                  <td className="py-3 pr-3"><StatusBadge status={i.status} /></td>
                  <td className="py-3"><Button variant="outline" className="!py-1 !text-xs" onClick={() => addInvoice(i.tenantName, i.unit, i.amount)}>{t("generateInvoice")}</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <AddPropertyModal open={addOpen} onClose={() => setAddOpen(false)} onAdd={(p) => { addProperty(p); setAddOpen(false); }} />
    </div>
  );
}

function StatusBadge({ status }: { status: Invoice["status"] }) {
  const { t } = useApp();
  if (status === "paid") return <Badge color="green"><CheckCircle2 className="w-3 h-3" />{t("paid")}</Badge>;
  if (status === "overdue") return <Badge color="red"><AlertCircle className="w-3 h-3" />{t("overdue")}</Badge>;
  return <Badge color="amber"><Clock className="w-3 h-3" />{t("pending")}</Badge>;
}

function AddPropertyModal({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (p: any) => void }) {
  const { t } = useApp();
  const [form, setForm] = useState({ title: "", price: 300000, location: "", type: "apartment", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" });
  return (
    <Modal open={open} onClose={onClose} title={t("addProperty")}>
      <form onSubmit={(e) => { e.preventDefault(); onAdd({ ...form, amenities: ["waterAvailable", "subMeter"], description: form.title }); }} className="space-y-3">
        <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("title")}</label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("price")}</label><Input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} /></div>
          <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("propertyType")}</label>
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="apartment">{t("apartment")}</option>
              <option value="room">{t("room")}</option>
              <option value="commercial">{t("commercial")}</option>
            </Select>
          </div>
        </div>
        <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("location")}</label><Input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
        <div><label className="text-xs text-slate-600 dark:text-slate-400">{t("imageUrl")}</label><Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></div>
        <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={onClose}>{t("cancel")}</Button><Button type="submit">{t("save")}</Button></div>
      </form>
    </Modal>
  );
}

/* ---------- Tenant Dashboard ---------- */
function TenantDashboard() {
  const { t, invoices, properties } = useApp();
  const myInvoices = invoices.filter((i) => i.tenantId === "t1");
  const activeProp = properties.find((p) => p.title === myInvoices[0]?.propertyTitle);
  const [payInvoice, setPayInvoice] = useState<Invoice | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{t("tenant")} {t("dashboard")}</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Karibu Asha Mwinyi</p>
      </div>

      {activeProp && (
        <Card className="overflow-hidden">
          <div className="md:flex">
            <img src={activeProp.image} alt={activeProp.title} className="md:w-64 h-48 md:h-auto w-full object-cover" />
            <div className="p-5 flex-1">
              <p className="text-xs uppercase tracking-wide text-indigo-600 font-semibold">{t("activeTenancy")}</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{activeProp.title}</h2>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{activeProp.location}</p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-500">{t("landlordContact")}</p>
                  <p className="font-medium text-slate-900 dark:text-white">{activeProp.landlordName}</p>
                  <p className="text-slate-600 dark:text-slate-300">{activeProp.landlordPhone}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">{t("contractDuration")}</p>
                  <p className="font-medium text-slate-900 dark:text-white">12 months</p>
                  <p className="text-slate-600 dark:text-slate-300">Jan 2026 – Dec 2026</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">{t("invoices")}</h2>
        <div className="space-y-3">
          {myInvoices.map((i) => (
            <div key={i.id} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{i.propertyTitle} — {i.unit}</p>
                <p className="text-xs text-slate-500">Due {i.dueDate} · {formatTsh(i.amount)}</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={i.status} />
                {i.status !== "paid" && <Button onClick={() => setPayInvoice(i)}><Smartphone className="w-4 h-4" />{t("payWithPhone")}</Button>}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <PaymentModal invoice={payInvoice} onClose={() => setPayInvoice(null)} />
    </div>
  );
}

function PaymentModal({ invoice, onClose }: { invoice: Invoice | null; onClose: () => void }) {
  const { t, payInvoice } = useApp();
  const [provider, setProvider] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const reset = () => { setProvider(""); setPhone(""); setError(""); setLoading(false); setSuccess(false); };
  const close = () => { reset(); onClose(); };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!provider) return setError(t("requiredField"));
    if (!/^0[67]\d{8}$/.test(phone)) return setError(t("invalidPhone"));
    setError(""); setLoading(true);
    setTimeout(() => {
      if (invoice) payInvoice(invoice.id);
      setLoading(false); setSuccess(true);
      setTimeout(close, 1800);
    }, 3000);
  };

  const providers = [
    { id: "mpesa", name: "M-Pesa", color: "bg-red-500" },
    { id: "airtel", name: "Airtel Money", color: "bg-red-600" },
    { id: "tigo", name: "Tigo Pesa", color: "bg-blue-500" },
    { id: "halopesa", name: "HaloPesa", color: "bg-orange-500" },
  ];

  return (
    <Modal open={!!invoice} onClose={close} title={t("payWithPhone")}>
      {success ? (
        <div className="text-center py-8 animate-[scaleIn_0.3s_ease-out]">
          <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          </div>
          <p className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{t("paymentSuccess")}</p>
          <p className="mt-1 text-sm text-slate-500">{invoice && formatTsh(invoice.amount)}</p>
        </div>
      ) : loading ? (
        <div className="text-center py-10">
          <Loader2 className="w-12 h-12 text-indigo-600 mx-auto animate-spin" />
          <p className="mt-4 text-slate-700 dark:text-slate-200">{t("waitingPin")}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t("selectProvider")}</p>
            <div className="grid grid-cols-2 gap-2">
              {providers.map((p) => (
                <button type="button" key={p.id} onClick={() => setProvider(p.id)} className={`p-3 rounded-lg border-2 transition flex items-center gap-2 ${provider === p.id ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"}`}>
                  <div className={`w-8 h-8 rounded-full ${p.color} flex items-center justify-center text-white text-xs font-bold`}>{p.name.charAt(0)}</div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{p.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 block">{t("enterPhone")}</label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0712345678" inputMode="numeric" maxLength={10} />
          </div>
          {error && <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}
          {invoice && <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 flex justify-between text-sm"><span className="text-slate-600 dark:text-slate-400">Amount</span><span className="font-semibold text-slate-900 dark:text-white">{formatTsh(invoice.amount)}</span></div>}
          <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={close}>{t("cancel")}</Button><Button type="submit">{t("pay")}</Button></div>
        </form>
      )}
    </Modal>
  );
}

/* ---------- Admin ---------- */
function AdminDashboard() {
  const { t, properties, invoices } = useApp();
  const totalPayments = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{t("systemOverview")}</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">{t("admin")}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={Users} label={t("totalUsers")} value="248" color="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30" />
        <MetricCard icon={Building2} label={t("totalProperties")} value={String(properties.length)} color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30" />
        <MetricCard icon={Wallet} label={t("totalPayments")} value={formatTsh(totalPayments)} color="bg-amber-100 text-amber-600 dark:bg-amber-900/30" />
        <MetricCard icon={BadgeCheck} label={t("verified")} value={String(properties.filter((p) => p.verified).length)} color="bg-purple-100 text-purple-600 dark:bg-purple-900/30" />
      </div>
      <Card className="p-5">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">{t("recentActivity")}</h2>
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {invoices.map((i) => (
            <li key={i.id} className="py-3 flex items-center justify-between text-sm">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{i.tenantName}</p>
                <p className="text-xs text-slate-500">{i.propertyTitle} · {i.unit}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-600 dark:text-slate-300">{formatTsh(i.amount)}</span>
                <StatusBadge status={i.status} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const { t } = useApp();
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white"><Home className="w-3.5 h-3.5" /></div>
          <div>
            <p className="font-semibold text-sm">DalaliMkononi</p>
            <p className="text-xs text-slate-500">{t("footerTagline")}</p>
          </div>
        </div>
        <p className="text-xs text-slate-500">© 2026 DalaliMkononi. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ---------- Shell + Protected Routes ---------- */
function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white p-12 flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center"><Home className="w-5 h-5" /></div>
            DalaliMkononi
          </div>
        </div>
        <div className="relative space-y-4">
          <h2 className="text-4xl font-bold leading-tight">{title}</h2>
          <p className="text-indigo-100 text-lg">{subtitle}</p>
          <div className="grid grid-cols-2 gap-3 mt-8 max-w-md">
            {[
              { icon: BadgeCheck, label: "Verified" },
              { icon: Smartphone, label: "Mobile Money" },
              { icon: Shield, label: "Secure" },
              { icon: Wallet, label: "No Fees" },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-2 p-3 rounded-lg bg-white/10 backdrop-blur">
                <f.icon className="w-5 h-5" /><span className="text-sm">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-indigo-200">© 2026 DalaliMkononi</p>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12 bg-slate-50 dark:bg-slate-950">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

function PasswordInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />
      <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

function IconInput({ icon: Icon, ...rest }: { icon: any } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input {...rest} className={`w-full pl-10 pr-3 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${rest.className ?? ""}`} />
    </div>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]"><AlertCircle className="w-3 h-3" />{msg}</p>;
}

function LoginPage({ onSwitch }: { onSwitch: () => void }) {
  const { t, login } = useApp();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!identifier.trim() || !password) { setErr(t("requiredField")); return; }
    setLoading(true);
    setTimeout(() => {
      const res = login(identifier, password, remember);
      setLoading(false);
      if (!res.ok) { setErr(t(res.error as any)); toast.error(t(res.error as any)); return; }
      toast.success(`${t("welcome")}, ${t(res.role)}!`);
    }, 700);
  };

  return (
    <AuthLayout title={t("welcomeBack")} subtitle={t("signInSubtitle")}>
      <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t("signIn")}</h1>
          <p className="mt-1 text-sm text-slate-500">{t("signInSubtitle")}</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("emailOrPhone")}</label>
            <IconInput icon={Mail} value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="you@email.com or 07XXXXXXXX" autoComplete="username" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("password")}</label>
            <PasswordInput value={password} onChange={setPassword} placeholder="••••••••" />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded accent-indigo-600" />
              {t("rememberMe")}
            </label>
            <button type="button" className="text-indigo-600 hover:underline">{t("forgotPassword")}</button>
          </div>
          {err && <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]"><AlertCircle className="w-4 h-4" />{err}</div>}
          <Button type="submit" disabled={loading} className="w-full !py-2.5">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
            {loading ? "..." : t("signIn")}
          </Button>
        </form>
        <div className="text-center text-sm text-slate-600 dark:text-slate-400">
          {t("noAccount")}{" "}
          <button onClick={onSwitch} className="text-indigo-600 hover:underline font-medium">{t("signUp")}</button>
        </div>
        <div className="text-xs text-slate-500 p-3 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <p className="font-semibold mb-1">Demo accounts:</p>
          <p>Tenant: asha@dalali.tz / tenant123</p>
          <p>Landlord: juma@dalali.tz / landlord123</p>
          <p>Admin: admin@dalali.tz / admin123</p>
        </div>
      </div>
    </AuthLayout>
  );
}

function RegisterPage({ onSwitch }: { onSwitch: () => void }) {
  const { t, register } = useApp();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "", role: "tenant" as Role });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = t("requiredField");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t("invalidEmail");
    if (!/^0[67]\d{8}$/.test(form.phone)) e.phone = t("invalidPhone");
    if (form.password.length < 6) e.password = t("passwordTooShort");
    if (form.confirm !== form.password) e.confirm = t("passwordsDontMatch");
    return e;
  }, [form, t]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, phone: true, password: true, confirm: true });
    if (Object.keys(errors).length) return;
    setErr(""); setLoading(true);
    setTimeout(() => {
      const res = register({ fullName: form.fullName, email: form.email, phone: form.phone, password: form.password, role: form.role });
      setLoading(false);
      if (!res.ok) { setErr(t(res.error as any)); toast.error(t(res.error as any)); return; }
      toast.success(`${t("welcome")}, ${form.fullName}!`);
    }, 700);
  };

  const show = (k: string) => touched[k] && errors[k];

  return (
    <AuthLayout title={t("createAccount")} subtitle={t("signUpSubtitle")}>
      <div className="space-y-5 animate-[fadeIn_0.3s_ease-out]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t("createAccount")}</h1>
          <p className="mt-1 text-sm text-slate-500">{t("signUpSubtitle")}</p>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t("chooseRole")}</p>
          <div className="grid grid-cols-2 gap-3">
            {([
              { role: "tenant" as Role, icon: UserIcon, desc: t("tenantRoleDesc") },
              { role: "landlord" as Role, icon: Building2, desc: t("landlordRoleDesc") },
            ]).map((r) => (
              <button key={r.role} type="button" onClick={() => setForm({ ...form, role: r.role })}
                className={`p-4 rounded-xl border-2 text-left transition-all ${form.role === r.role ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 shadow-sm" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"}`}>
                <r.icon className={`w-6 h-6 ${form.role === r.role ? "text-indigo-600" : "text-slate-500"}`} />
                <p className="mt-2 font-semibold text-sm text-slate-900 dark:text-white">{t(r.role)}</p>
                <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("fullName")}</label>
            <IconInput icon={UserIcon} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} onBlur={() => setTouched({ ...touched, fullName: true })} placeholder="Juma Hassan" />
            <FieldError msg={show("fullName") ? errors.fullName : ""} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("email")}</label>
            <IconInput icon={Mail} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onBlur={() => setTouched({ ...touched, email: true })} placeholder="you@email.com" />
            <FieldError msg={show("email") ? errors.email : ""} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("phoneNumber")}</label>
            <IconInput icon={Phone} type="tel" inputMode="numeric" maxLength={10} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} onBlur={() => setTouched({ ...touched, phone: true })} placeholder="0712345678" />
            <FieldError msg={show("phone") ? errors.phone : ""} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("password")}</label>
              <PasswordInput value={form.password} onChange={(v) => { setForm({ ...form, password: v }); setTouched({ ...touched, password: true }); }} placeholder="••••••••" />
              <FieldError msg={show("password") ? errors.password : ""} />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">{t("confirmPassword")}</label>
              <PasswordInput value={form.confirm} onChange={(v) => { setForm({ ...form, confirm: v }); setTouched({ ...touched, confirm: true }); }} placeholder="••••••••" />
              <FieldError msg={show("confirm") ? errors.confirm : ""} />
            </div>
          </div>
          {err && <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2"><AlertCircle className="w-4 h-4" />{err}</div>}
          <Button type="submit" disabled={loading} className="w-full !py-2.5">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
            {loading ? "..." : t("createAccount")}
          </Button>
        </form>

        <div className="text-center text-sm text-slate-600 dark:text-slate-400">
          {t("haveAccount")}{" "}
          <button onClick={onSwitch} className="text-indigo-600 hover:underline font-medium">{t("signIn")}</button>
        </div>
      </div>
    </AuthLayout>
  );
}

function Shell() {
  const { view, currentUser, setView } = useApp();
  const protectedViews: View[] = ["dashboard"];
  const effectiveView: View = !currentUser && protectedViews.includes(view) ? "login" : view;

  let content: ReactNode;
  if (effectiveView === "login") content = <LoginPage onSwitch={() => setView("register")} />;
  else if (effectiveView === "register") content = <RegisterPage onSwitch={() => setView("login")} />;
  else if (effectiveView === "home") content = <Landing />;
  else if (effectiveView === "properties") content = <PropertiesPage />;
  else if (effectiveView === "property") content = <PropertyDetails />;
  else if (effectiveView === "dashboard") content = <Dashboard />;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">{content}</main>
      <Footer />
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}

export default function DalaliApp() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}