import { useEffect, useMemo, useRef, useState, type ReactNode, type FormEvent } from "react";
import { toast, Toaster } from "sonner";
import {
  Home,
  Building2,
  LayoutDashboard,
  Sun,
  Moon,
  Globe,
  Contact,
  Menu,
  X,
  MapPin,
  Search,
  BadgeCheck,
  Phone,
  Droplet,
  Zap,
  Car,
  Shield,
  CheckCircle2,
  AlertCircle,
  Clock,
  Plus,
  ChevronLeft,
  ChevronRight,
  Users,
  Wallet,
  TrendingUp,
  DoorOpen,
  Loader2,
  Smartphone,
  Calendar,
  Eye,
  EyeOff,
  LogOut,
  UserPlus,
  LogIn,
  Mail,
  Lock,
  User as UserIcon,
  Star,
  Heart,
  Bed,
  Bath,
  Maximize2,
  Trees,
  Briefcase,
  Store,
  Warehouse,
  Quote,
  Instagram,
  Linkedin,
  Send,
  ArrowRight,
  Sparkles,
  Award,
  HeartHandshake,
  MessageCircle,
  Headphones,
  Building,
  BookOpen,
  FileText,
  Trash2,
  Edit3,
} from "lucide-react";
import {
  AppProvider,
  useApp,
  formatTsh,
  type Property,
  type Invoice,
  type Role,
  type View,
} from "@/lib/app-context";
import type { TKey } from "@/lib/translations";

/* ---------- Primitives ---------- */
function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...rest
}: {
  children: ReactNode;
  variant?: "primary" | "ghost" | "outline" | "danger" | "success";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-primary-deep hover:opacity-90 text-white shadow-soft hover:shadow-strong",
    ghost: "bg-bg-hover text-text-secondary",
    outline: "border border-border bg-transparent hover:bg-bg-hover text-text-secondary",
    danger: "bg-destructive text-destructive-foreground hover:opacity-90",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white",
  };
  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

function Card({
  children,
  className = "",
  ...rest
}: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`bg-card rounded-xl border border-border shadow-soft ${className}`} {...rest}>
      {children}
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full px-3 py-2 rounded-lg bg-input-bg border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-deep ${props.className ?? ""}`}
    />
  );
}

function Select({
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <select
      {...rest}
      className={`w-full px-3 py-2 rounded-lg bg-input-bg border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-deep ${rest.className ?? ""}`}
    >
      {children}
    </select>
  );
}

function Modal({
  open,
  onClose,
  children,
  title,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl shadow-strong max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-[scaleIn_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
            <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-bg-hover">
              <X className="w-5 h-5 text-text-muted" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

function Badge({
  children,
  color,
}: {
  children: ReactNode;
  color: "green" | "red" | "amber" | "indigo";
}) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    indigo: "bg-bg-section text-primary-deep",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}
    >
      {children}
    </span>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const { t, lang, setLang, theme, toggleTheme, view, setView, currentUser, logout } = useApp();
  const [open, setOpen] = useState(false);
  const navItems = [
    { key: "home" as View, label: t("home"), icon: Home },
    { key: "properties" as View, label: t("properties"), icon: Building2 },
    { key: "agents" as View, label: "Agents", icon: Users },
    { key: "resources" as View, label: "Resources", icon: BookOpen },
    { key: "contact" as View, label: "Contact", icon: Contact },
    ...(currentUser
      ? [{ key: "dashboard" as View, label: t("dashboard"), icon: LayoutDashboard }]
      : []),
  ];
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => setView("home")}
          className="flex items-center gap-2 font-bold text-lg text-text-primary"
          type="button"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-deep to-secondary-sky flex items-center justify-center text-white">
            <Home className="w-4 h-4" />
          </div>
          DalaliMkononi
        </button>
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((n) => (
            <button
              key={n.key}
              onClick={() => setView(n.key)}
              type="button"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition whitespace-nowrap ${view === n.key ? "bg-bg-section text-primary-deep" : "text-text-secondary hover:bg-bg-hover"}`}
            >
              <n.icon className="w-4 h-4" />
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "en" ? "sw" : "en")}
            type="button"
            className="p-2 rounded-lg hover:bg-bg-hover text-text-secondary flex items-center gap-1 text-xs font-semibold"
          >
            <Globe className="w-4 h-4" />
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-bg-hover text-text-secondary"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2">
              <div className="text-right leading-tight">
                <p className="text-xs font-semibold text-text-primary">
                  {currentUser.fullName.split(" ")[0]}
                </p>
                <p className="text-[10px] uppercase tracking-wide text-accent-gold">
                  {t(currentUser.role)}
                </p>
              </div>
              <button
                onClick={() => {
                  logout();
                  toast.success(t("loggedOut"));
                }}
                type="button"
                className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600"
                title={t("logout")}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1">
              <Button variant="ghost" onClick={() => setView("login")}>
                <LogIn className="w-4 h-4" />
                {t("signIn")}
              </Button>
              <Button onClick={() => setView("register")}>
                <UserPlus className="w-4 h-4" />
                {t("signUp")}
              </Button>
            </div>
          )}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-bg-hover"
            type="button"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border px-4 py-3 space-y-2 bg-card">
          {navItems.map((n) => (
            <button
              key={n.key}
              onClick={() => {
                setView(n.key);
                setOpen(false);
              }}
              type="button"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-hover"
            >
              <n.icon className="w-4 h-4" />
              {n.label}
            </button>
          ))}
          {currentUser ? (
            <button
              onClick={() => {
                logout();
                setOpen(false);
                toast.success(t("loggedOut"));
              }}
              type="button"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut className="w-4 h-4" />
              {t("logout")} ({currentUser.fullName})
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setView("login");
                  setOpen(false);
                }}
              >
                <LogIn className="w-4 h-4" />
                {t("signIn")}
              </Button>
              <Button
                onClick={() => {
                  setView("register");
                  setOpen(false);
                }}
              >
                <UserPlus className="w-4 h-4" />
                {t("signUp")}
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

/* ---------- Animated Counter ---------- */
function Counter({
  to,
  suffix = "",
  duration = 1800,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    let frameId: number;

    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * to));
            if (p < 1) frameId = requestAnimationFrame(tick);
          };
          frameId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(ref.current);
    return () => {
      obs.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [to, duration]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------- Reveal on scroll ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current || shown) return;

    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [shown]);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Landing ---------- */
function Landing() {
  const { t, setView, properties, openProperty } = useApp();
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <StatsStrip />
      <CategoriesSection />
      <FeaturedProperties properties={properties} openProperty={openProperty} setView={setView} />
      <CitiesSection setView={setView} />
      <HowItWorks />
      <WhyChooseUs />
      <AgentsSection />
      <TestimonialsSection />
      <CTASection setView={setView} />
    </div>
  );
}

function HeroSection() {
  const { t, setView, currentUser } = useApp();
  const houses = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1920&q=80",
  ];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % houses.length), 5000);
    return () => clearInterval(id);
  }, [houses.length]);
  return (
    <section
      className="relative overflow-hidden text-white min-h-[92vh] flex items-center"
      style={{ backgroundColor: "#0F172A" }}
    >
      {houses.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            animation: i === active ? "kenburns 8s ease-out forwards" : undefined,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-primary-deep/70 to-[#0F172A]/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent-gold/20 blur-3xl animate-pulse" />
      <div
        className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] rounded-full bg-secondary-sky/30 blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="hidden lg:block absolute top-28 right-12 animate-[float_6s_ease-in-out_infinite] z-10">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 w-64 shadow-2xl">
          <div className="flex items-center gap-2 text-xs text-emerald-300">
            <BadgeCheck className="w-4 h-4" /> Smart Verified
          </div>
          <div className="mt-2 text-sm font-semibold">Modern 2BR · Masaki</div>
          <div className="mt-1 text-xs text-white/70">850,000 Tsh / month</div>
        </div>
      </div>
      <div
        className="hidden lg:block absolute bottom-40 right-44 animate-[float_7s_ease-in-out_infinite] z-10"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 flex items-center gap-2 shadow-2xl">
          <MapPin className="w-4 h-4 text-rose-300" />
          <span className="text-xs">3 new pins in Dar es Salaam</span>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-28 md:pt-32 md:pb-36 w-full">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-accent-gold" /> Tanzania's #1 broker-free
            marketplace
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] max-w-4xl tracking-tight">
            Find Your{" "}
            <span className="bg-gradient-to-r from-accent-gold via-orange-300 to-rose-300 bg-clip-text text-transparent">
              Smart Home
            </span>{" "}
            in Tanzania
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-5 text-base md:text-xl text-white/80 max-w-2xl">
            Buy, rent, or sell modern smart properties — verified listings, trusted landlords &
            agents, and instant mobile money payments.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setView("properties")}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-gold text-[#1E3A8A] font-semibold shadow-xl shadow-black/20 hover:shadow-2xl hover:-translate-y-0.5 transition-all"
            >
              <Search className="w-4 h-4" /> Browse Properties
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
            {!currentUser && (
              <button
                onClick={() => setView("register")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/30 text-white font-semibold hover:bg-white/20 transition"
              >
                <UserPlus className="w-4 h-4" /> Get Started
              </button>
            )}
          </div>
        </Reveal>
        <div className="mt-10 flex items-center gap-2">
          {houses.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-10 bg-accent-gold" : "w-5 bg-white/30 hover:bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      <style>{`@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}@keyframes kenburns{0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.12) translate(-1.5%,-1.5%)}}`}</style>
    </section>
  );
}

function SearchBar({ onSearch }: { onSearch: () => void }) {
  const { t } = useApp();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="grid md:grid-cols-12 gap-3 items-end p-4 sm:p-6"
    >
      <div className="md:col-span-5">
        <label className="text-xs font-bold text-white/90 flex items-center gap-1 mb-1.5">
          <MapPin className="w-3 h-3 text-primary" />
          {t("searchLocation")}
        </label>
        <Input placeholder="Sinza, Masaki, Dodoma..." />
      </div>
      <div className="md:col-span-3">
        <label className="text-xs font-bold text-white/90 mb-1.5 block">{t("propertyType")}</label>
        <Select>
          <option value="">{t("allTypes")}</option>
          <option value="apartment">{t("apartment")}</option>
          <option value="room">{t("room")}</option>
          <option value="commercial">{t("commercial")}</option>
        </Select>
      </div>
      <div className="md:col-span-2">
        <label className="text-xs font-bold text-white/90 mb-1.5 block">Max Price</label>
        <Select>
          <option value="">Any</option>
          <option>500,000 Tsh</option>
          <option>1,000,000 Tsh</option>
          <option>2,000,000 Tsh</option>
        </Select>
      </div>
      <div className="md:col-span-2">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent-gold hover:bg-amber-500 text-teal-950 font-bold shadow-lg shadow-black/20 transition-all hover:shadow-xl hover:-translate-y-0.5"
        >
          <Search className="w-4 h-4" />
          {t("search")}
        </button>
      </div>
    </form>
  );
}

function StatsStrip() {
  const stats = [
    { value: 15000, suffix: "+", label: "Properties", icon: Building2 },
    { value: 3000, suffix: "+", label: "Agents", icon: Users },
    { value: 50000, suffix: "+", label: "Happy Users", icon: HeartHandshake },
    { value: 100, suffix: "+", label: "Cities", icon: Globe },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 pt-16 pb-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 80}>
            <Card className="p-5 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="mx-auto w-11 h-11 rounded-xl bg-gradient-to-br from-secondary-sky to-accent flex items-center justify-center text-white mb-3">
                <s.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-text-primary">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs md:text-sm text-text-muted mt-1">{s.label}</div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CategoriesSection() {
  const { browseCategory } = useApp();
  const cats = [
    {
      icon: Home,
      label: "Houses",
      id: "houses",
      color: "from-secondary-sky to-primary",
      img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600",
    },
    {
      icon: Building,
      label: "Apartments",
      id: "apartments",
      color: "from-amber-500 to-amber-500",
      img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600",
    },
    {
      icon: Award,
      label: "Villas",
      id: "villas",
      color: "from-amber-500 to-orange-600",
      img: "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=600",
    },
    {
      icon: Trees,
      label: "Land",
      id: "land",
      color: "from-emerald-500 to-green-600",
      img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600",
    },
    {
      icon: Warehouse,
      label: "Commercial",
      id: "commercial",
      color: "from-amber-500 to-pink-600",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600",
    },
    {
      icon: Briefcase,
      label: "Offices",
      id: "offices",
      color: "from-secondary-sky to-primary",
      img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600",
    },
    {
      icon: Store,
      label: "Shops",
      id: "shops",
      color: "from-yellow-500 to-amber-600",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
    },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHeading
        eyebrow="Categories"
        title="Browse by Property Type"
        subtitle="From cozy rooms to luxury villas — find what fits you."
      />
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {cats.map((c, i) => (
          <Reveal key={c.label} delay={i * 50}>
            <button onClick={() => browseCategory(c.id)} className="w-full group">
              <Card className="relative p-0 overflow-hidden flex flex-col items-center text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border-transparent hover:border-secondary-sky dark:hover:border-primary">
                <div className="w-full h-24 overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform mb-1`}
                  >
                    <c.icon className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold text-white drop-shadow-lg">{c.label}</div>
                </div>
              </Card>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <Reveal>
      <div className={center ? "text-center max-w-2xl mx-auto" : ""}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-section dark:bg-primary-deep/10 text-primary-deep dark:text-secondary-sky text-xs font-semibold uppercase tracking-wider`}
          >
            <Sparkles className="w-3 h-3" /> {eyebrow}
          </div>
        )}
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary">
          {title}
        </h2>
        {subtitle && <p className="mt-3 text-text-muted">{subtitle}</p>}
      </div>
    </Reveal>
  );
}

function FeaturedProperties({
  properties,
  openProperty,
  setView,
}: {
  properties: Property[];
  openProperty: (id: string) => void;
  setView: (v: View) => void;
}) {
  const { t } = useApp();
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const featured = properties.slice(0, 6);
  return (
    <section className="bg-gradient-to-b from-transparent via-bg-section/50 dark:via-card/50 to-transparent py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHeading
            eyebrow="Featured"
            title="Hand-picked Properties"
            subtitle="Verified homes our team loves right now."
            center={false}
          />
          <button
            onClick={() => setView("properties")}
            className="text-sm font-semibold text-primary dark:text-secondary-sky inline-flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <Card className="overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-bg-section dark:bg-card"
                  onClick={() => openProperty(p.id)}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {p.verified && (
                    <div className="absolute top-3 left-3">
                      <Badge color="green">
                        <BadgeCheck className="w-3 h-3" />
                        {t("verified")}
                      </Badge>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLiked((l) => ({ ...l, [p.id]: !l[p.id] }));
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur hover:scale-110 transition-transform shadow-lg"
                  >
                    <Heart
                      className={`w-4 h-4 ${liked[p.id] ? "fill-amber-500 text-amber-500" : "text-text-secondary dark:text-text-muted"}`}
                    />
                  </button>
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-card/95 backdrop-blur text-xs font-semibold text-primary-deep dark:text-secondary-sky">
                    {t(p.type)}
                  </div>
                </div>
                <div className="p-5" onClick={() => openProperty(p.id)}>
                  <h3 className="font-bold text-text-primary">{p.title}</h3>
                  <p className="mt-1 text-sm text-text-muted flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {p.location}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5" /> 2 beds
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5" /> 1 bath
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5" /> 85 m&sup2;
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between border-t border-border dark:border-border pt-4">
                    <div>
                      <span className="text-xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {formatTsh(p.price)}
                      </span>
                      <span className="text-xs text-text-muted ml-1">{t("perMonth")}</span>
                    </div>
                    <span className="text-xs font-semibold text-primary dark:text-secondary-sky group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CitiesSection({ setView }: { setView: (v: View) => void }) {
  const cities = [
    { name: "Dar es Salaam", count: 5240, x: 78, y: 62 },
    { name: "Arusha", count: 1180, x: 62, y: 28 },
    { name: "Mwanza", count: 980, x: 32, y: 22 },
    { name: "Dodoma", count: 720, x: 52, y: 50 },
    { name: "Mbeya", count: 540, x: 28, y: 78 },
    { name: "Zanzibar", count: 690, x: 82, y: 55 },
    { name: "Morogoro", count: 460, x: 66, y: 58 },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHeading
        eyebrow="Coverage"
        title="Explore Properties Across Tanzania"
        subtitle="Click a city to filter listings near you."
      />
      <div className="mt-10 grid lg:grid-cols-2 gap-8 items-center">
        <Reveal>
          <div className="relative aspect-[5/4] rounded-3xl bg-gradient-to-br from-bg-section via-accent-gold/10 to-accent-gold/10 dark:from-primary-deep/20 dark:via-accent-gold/10 dark:to-accent-gold/10 border border-border overflow-hidden">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
                backgroundSize: "24px 24px",
                color: "#0F766E",
              }}
            />
            {/* simplified TZ shape */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-8">
              <path
                d="M20,25 L40,15 L65,18 L82,28 L88,45 L85,65 L78,82 L60,88 L40,85 L22,78 L15,60 L18,42 Z"
                fill="rgba(15,118,110,0.12)"
                stroke="rgba(15,118,110,0.5)"
                strokeWidth="0.5"
              />
            </svg>
            {cities.map((c, i) => (
              <button
                type="button"
                key={c.name}
                onClick={() => setView("properties")}
                className="absolute group"
                style={{
                  left: `${c.x}%`,
                  top: `${c.y}%`,
                  transform: "translate(-50%,-50%)",
                  animation: `pulse 2s ease-in-out ${i * 0.2}s infinite`,
                }}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-amber-500/40 animate-ping" />
                  <div className="relative w-3 h-3 rounded-full bg-amber-500 border-2 border-white shadow-lg" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap px-2 py-1 rounded-lg bg-slate-900 text-white text-xs font-medium shadow-xl">
                  {c.name} · {c.count}
                </div>
              </button>
            ))}
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3">
          {cities.map((c, i) => (
            <Reveal key={c.name} delay={i * 60}>
              <button
                type="button"
                onClick={() => setView("properties")}
                className="w-full text-left"
              >
                <Card className="p-4 flex items-center justify-between hover:-translate-y-1 hover:shadow-lg transition-all hover:border-teal-300 dark:hover:border-teal-800">
                  <div>
                    <div className="font-semibold text-text-primary flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      {c.name}
                    </div>
                    <div className="text-xs text-text-muted mt-0.5">
                      {c.count.toLocaleString()} listings
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-teal-500" />
                </Card>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Search Properties",
      desc: "Filter by location, type, and price across Tanzania.",
    },
    {
      icon: MessageCircle,
      title: "Connect Directly",
      desc: "Chat with verified landlords and agents — no middlemen.",
    },
    {
      icon: DoorOpen,
      title: "Visit & Inspect",
      desc: "Book viewings instantly and tour with confidence.",
    },
    {
      icon: CheckCircle2,
      title: "Close the Deal",
      desc: "Pay securely via mobile money. Move in stress-free.",
    },
  ];
  return (
    <section className="bg-slate-100/60 dark:bg-slate-900/40 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          eyebrow="How it works"
          title="From Search to Move-in"
          subtitle="A simple, transparent 4-step journey."
        />
        <div className="mt-12 grid md:grid-cols-4 gap-6 relative">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 120}>
              <div className="relative">
                <Card className="p-6 h-full hover:-translate-y-1 hover:shadow-xl transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary-sky to-accent flex items-center justify-center text-white shadow-lg shadow-primary/30">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div className="mt-4 text-xs font-bold text-primary dark:text-secondary-sky">
                    STEP {i + 1}
                  </div>
                  <h3 className="mt-1 font-bold text-text-primary">{s.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">{s.desc}</p>
                </Card>
                {i < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute -right-3 top-12 w-5 h-5 text-teal-400" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    {
      icon: BadgeCheck,
      t: "Verified Listings",
      d: "Every property reviewed and approved by our team.",
    },
    {
      icon: Shield,
      t: "Secure Communication",
      d: "Direct, private chats with landlords and agents.",
    },
    { icon: Zap, t: "Fast Search Engine", d: "Instant filters across thousands of properties." },
    { icon: Wallet, t: "Affordable Pricing", d: "Zero broker commissions, transparent prices." },
    { icon: Globe, t: "Nationwide Coverage", d: "From Dar to Mwanza — listings in every region." },
    { icon: Smartphone, t: "Mobile-First", d: "Beautiful experience on any device, anywhere." },
    { icon: TrendingUp, t: "Real-Time Updates", d: "New listings and replies in real time." },
    { icon: Headphones, t: "Friendly Support", d: "Dedicated team ready when you need help." },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHeading
        eyebrow="Why DalaliMkononi"
        title="Built for Trust & Speed"
        subtitle="Everything you need to rent, buy, or sell with confidence."
      />
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((f, i) => (
          <Reveal key={i} delay={i * 60}>
            <Card className="p-6 h-full hover:-translate-y-1 hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-800 transition-all">
              <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-primary dark:text-secondary-sky">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-bold text-text-primary">{f.t}</h3>
              <p className="mt-1.5 text-sm text-text-muted">{f.d}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AgentsSection() {
  const experts: { name: string; role: string; city: string; rating: number }[] = [
    { name: "Levina", role: "Senior Agent", city: "Dar es Salaam", rating: 4.9 },
    { name: "George", role: "Property Advisor", city: "Arusha", rating: 4.8 },
    { name: "Fetty", role: "Rentals Specialist", city: "Mwanza", rating: 4.9 },
    { name: "Winnie", role: "Luxury Homes", city: "Zanzibar", rating: 5.0 },
    { name: "Stellah", role: "Verified Agent", city: "Dodoma", rating: 4.7 },
    { name: "Elbarick", role: "Commercial Lead", city: "Mbeya", rating: 4.8 },
    { name: "John", role: "Top Broker", city: "Morogoro", rating: 4.9 },
  ];
  const gradients = [
    "from-teal-500 to-emerald-500",
    "from-amber-500 to-orange-500",
    "from-sky-500 to-indigo-500",
    "from-rose-500 to-pink-500",
    "from-violet-500 to-fuchsia-500",
    "from-cyan-500 to-teal-500",
    "from-orange-500 to-red-500",
  ];
  return (
    <section className="bg-slate-100/60 dark:bg-slate-900/40 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          eyebrow="Our Agents"
          title="Trusted Real Estate Experts"
          subtitle="Work with handpicked agents across Tanzania."
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {experts.map((e, i) => (
            <Reveal key={e.name} delay={i * 60}>
              <Card className="p-4 flex items-center gap-3 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                <div
                  className={`w-12 h-12 shrink-0 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} text-white font-bold text-lg flex items-center justify-center shadow-md ring-2 ring-white dark:ring-slate-800`}
                  aria-hidden
                >
                  {e.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm text-text-primary truncate">{e.name}</h3>
                    <BadgeCheck className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                  </div>
                  <p className="text-[11px] text-text-muted truncate">{e.role}</p>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-text-secondary">
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" /> {e.city}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                      <Star className="w-3 h-3 fill-current" /> {e.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const reviews = [
    {
      name: "Fatma A.",
      role: "Tenant · Dar",
      text: "Found my apartment in Masaki in 3 days. No broker fees, paid rent on M-Pesa. Incredible.",
      rating: 5,
      img: "https://i.pravatar.cc/100?img=5",
    },
    {
      name: "David K.",
      role: "Landlord · Arusha",
      text: "I list, tenants pay, ledger is automatic. Best property tool I've used in Tanzania.",
      rating: 5,
      img: "https://i.pravatar.cc/100?img=14",
    },
    {
      name: "Grace M.",
      role: "Tenant · Mwanza",
      text: "Verified listings made me feel safe. The agent was professional and quick to reply.",
      rating: 5,
      img: "https://i.pravatar.cc/100?img=22",
    },
    {
      name: "Ibrahim S.",
      role: "Landlord · Zanzibar",
      text: "From inquiry to signed lease in one week. The dashboard is beautiful and useful.",
      rating: 5,
      img: "https://i.pravatar.cc/100?img=8",
    },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, [reviews.length]);
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <SectionHeading
        eyebrow="Testimonials"
        title="Loved by Tanzanians"
        subtitle="Real stories from people who found home through DalaliMkononi."
      />
      <div className="mt-10 relative max-w-3xl mx-auto">
        <Card className="p-8 md:p-10 relative overflow-hidden">
          <Quote className="absolute top-6 right-6 w-16 h-16 text-teal-100 dark:text-teal-950/40" />
          <div className="relative">
            <div className="flex items-center gap-1 text-amber-500 mb-4">
              {Array.from({ length: reviews[idx].rating }).map((_, k) => (
                <Star key={k} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-lg md:text-xl text-text-primary leading-relaxed">
              "{reviews[idx].text}"
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img
                src={reviews[idx].img}
                alt={reviews[idx].name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-teal-500/30"
              />
              <div>
                <div className="font-bold text-text-primary">{reviews[idx].name}</div>
                <div className="text-xs text-text-muted">{reviews[idx].role}</div>
              </div>
            </div>
          </div>
        </Card>
        <div className="mt-6 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-teal-700" : "w-2 bg-slate-300 dark:bg-slate-700"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ setView }: { setView: (v: View) => void }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-700 to-amber-600 p-10 md:p-16 text-white shadow-2xl shadow-primary/30">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
              <Sparkles className="w-3 h-3 text-amber-300" /> Join 50,000+ Tanzanians
            </div>
            <h2 className="mt-5 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Ready to find your next property?
            </h2>
            <p className="mt-3 text-teal-100 text-lg">
              Browse verified listings or create a free account to list your property today.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => setView("properties")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-teal-800 font-semibold shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <Search className="w-4 h-4" /> Browse Properties
              </button>
              <button
                onClick={() => setView("register")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/30 font-semibold hover:bg-white/20 transition"
              >
                <UserPlus className="w-4 h-4" /> Create Account
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Properties Grid ---------- */
function PropertiesPage() {
  const { properties, t, openProperty } = useApp();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000000);

  const filtered = useMemo(
    () =>
      properties.filter(
        (p) =>
          (!q ||
            p.location.toLowerCase().includes(q.toLowerCase()) ||
            p.title.toLowerCase().includes(q.toLowerCase())) &&
          (!type || p.type === type) &&
          p.price <= maxPrice,
      ),
    [properties, q, type, maxPrice],
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-text-primary">{t("browseProperties")}</h1>
      <Card className="mt-6 p-4 grid md:grid-cols-4 gap-3">
        <div className="md:col-span-2">
          <label className="text-xs font-medium text-text-muted mb-1 block">
            {t("searchLocation")}
          </label>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Masaki, Sinza..." />
        </div>
        <div>
          <label className="text-xs font-medium text-text-muted mb-1 block">
            {t("propertyType")}
          </label>
          <Select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t("allTypes")}</option>
            <option value="apartment">{t("apartment")}</option>
            <option value="room">{t("room")}</option>
            <option value="commercial">{t("commercial")}</option>
          </Select>
        </div>
        <div>
          <label className="text-xs font-medium text-text-muted mb-1 block">
            {t("budget")}: {formatTsh(maxPrice)}
          </label>
          <input
            type="range"
            min={100000}
            max={2000000}
            step={50000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(+e.target.value)}
            className="w-full accent-teal-700"
          />
        </div>
      </Card>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <PropertyCard key={p.id} property={p} onClick={() => openProperty(p.id)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-text-muted">
            No properties match your filters.
          </div>
        )}
      </div>
    </div>
  );
}

function PropertyCard({ property, onClick }: { property: Property; onClick: () => void }) {
  const { t } = useApp();
  return (
    <Card className="overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer group">
      <div
        onClick={onClick}
        className="relative aspect-[4/3] overflow-hidden bg-bg-section dark:bg-card"
      >
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {property.verified && (
          <div className="absolute top-3 left-3">
            <Badge color="green">
              <BadgeCheck className="w-3 h-3" />
              {t("verified")}
            </Badge>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge color="indigo">{t(property.type)}</Badge>
        </div>
      </div>
      <div className="p-4" onClick={onClick}>
        <h3 className="font-semibold text-text-primary">{property.title}</h3>
        <p className="mt-1 text-sm text-text-muted flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {property.location}
        </p>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-xl font-bold text-primary dark:text-secondary-sky">
            {formatTsh(property.price)}
          </span>
          <span className="text-xs text-text-muted">{t("perMonth")}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {property.amenities.slice(0, 3).map((a) => (
            <Badge key={a} color="indigo">
              {t(a as TKey)}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}

/* ---------- Property Details ---------- */
function PropertyDetails() {
  const { properties, selectedPropertyId, setView, goBack, t } = useApp();
  const property = properties.find((p) => p.id === selectedPropertyId);
  const [imgIdx, setImgIdx] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello, I'm interested in your property: ${property?.title} listed on DalaliMkononi.`,
    );
    let cleanPhone = property?.landlordPhone?.replace(/\D/g, "") || "";

    // Convert local TZ format 07... to international 2557...
    if (cleanPhone.startsWith("0")) {
      cleanPhone = "255" + cleanPhone.substring(1);
    }
    const url = `https://wa.me/${cleanPhone}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!property) return null;
  const images = property.images?.length ? property.images : [property.image];
  const amenityIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    waterAvailable: Droplet,
    subMeter: Zap,
    parking: Car,
    security: Shield,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        type="button"
        onClick={goBack}
        className="text-sm text-primary hover:underline flex items-center gap-1 mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        Back
      </button>
      <Card className="overflow-hidden">
        <div className="relative aspect-[16/9] bg-bg-section dark:bg-card">
          <img src={images[imgIdx]} alt={property.title} className="w-full h-full object-cover" />
          {images.length > 1 && (
            <>
              <button
                onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow"
                type="button"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow"
                type="button"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    type="button"
                    className={`w-2 h-2 rounded-full ${i === imgIdx ? "bg-white" : "bg-white/50"}`}
                  />
                ))}
              </div>
            </>
          )}
          {property.verified && (
            <div className="absolute top-4 left-4">
              <Badge color="green">
                <BadgeCheck className="w-3 h-3" />
                {t("verified")}
              </Badge>
            </div>
          )}
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary">{property.title}</h1>
              <p className="mt-1 text-text-muted flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {property.location}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary dark:text-secondary-sky">
                {formatTsh(property.price)}
              </div>
              <div className="text-xs text-text-muted">{t("perMonth")}</div>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="font-semibold text-text-primary">{t("description")}</h3>
            <p className="mt-2 text-text-secondary">{property.description}</p>
          </div>
          <div className="mt-6">
            <h3 className="font-semibold text-text-primary">{t("amenities")}</h3>
            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
              {property.amenities.map((a) => {
                const Icon = amenityIcons[a] ?? CheckCircle2;
                return (
                  <div
                    key={a}
                    className="flex items-center gap-2 p-3 rounded-lg bg-bg-section dark:bg-card"
                  >
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="text-sm text-text-secondary">{t(a as TKey)}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setBookOpen(true)}>
              <Calendar className="w-4 h-4" />
              {t("bookViewing")}
            </Button>
            <Button variant="success" onClick={handleWhatsApp}>
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
            <Button variant="outline" onClick={() => setContactOpen(true)}>
              <Phone className="w-4 h-4" />
              {t("contactLandlord")}
            </Button>
          </div>
        </div>
      </Card>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} property={property} />
      <BookViewingModal open={bookOpen} onClose={() => setBookOpen(false)} />
    </div>
  );
}

function ContactModal({
  open,
  onClose,
  property,
}: {
  open: boolean;
  onClose: () => void;
  property: Property;
}) {
  const { t } = useApp();
  const [sent, setSent] = useState(false);
  return (
    <Modal
      open={open}
      onClose={() => {
        setSent(false);
        onClose();
      }}
      title={t("contactLandlord")}
    >
      {sent ? (
        <div className="text-center py-6">
          <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
          <p className="mt-3 font-medium text-text-primary">{t("sendMessage")} ✓</p>
          <p className="mt-1 text-sm text-text-muted">
            {property.landlordName} · {property.landlordPhone}
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-3"
        >
          <div>
            <label className="text-xs text-text-muted">{t("yourName")}</label>
            <Input required />
          </div>
          <div>
            <label className="text-xs text-text-muted">{t("yourPhone")}</label>
            <Input required type="tel" />
          </div>
          <div>
            <label className="text-xs text-text-muted">{t("yourMessage")}</label>
            <textarea
              required
              rows={3}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={onClose}>
              {t("cancel")}
            </Button>
            <Button type="submit">{t("sendMessage")}</Button>
          </div>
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
    <Modal
      open={open}
      onClose={() => {
        setDone(false);
        onClose();
      }}
      title={t("bookViewing")}
    >
      {done ? (
        <div className="text-center py-6">
          <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
          <p className="mt-3 font-medium text-text-primary">Booked for {date}</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="space-y-3"
        >
          <Input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().slice(0, 10)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={onClose}>
              {t("cancel")}
            </Button>
            <Button type="submit">{t("save")}</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

/* ---------- Dashboards ---------- */
function Dashboard() {
  const { role, currentUser } = useApp();
  if (!currentUser)
    return <div className="p-20 text-center">Please log in to view the dashboard.</div>;
  if (role === "landlord") return <LandlordDashboard />;
  if (role === "admin") return <AdminDashboard />;
  return <TenantDashboard />;
}

function MetricCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Card className="p-5 hover:-translate-y-0.5 transition-transform">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-text-muted">{label}</p>
          <p className="mt-2 text-2xl font-bold text-text-primary">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}

function LandlordDashboard() {
  const { t, properties, invoices, addProperty, addInvoice, deleteProperty, currentUser } =
    useApp();
  const [addOpen, setAddOpen] = useState(false);

  const myProps = useMemo(
    () => properties.filter((p) => p.landlordId === currentUser?.id),
    [properties, currentUser],
  );
  const myInvoices = useMemo(
    () => invoices.filter((i) => myProps.some((p) => p.id === i.propertyId)),
    [invoices, myProps],
  );

  const revenue = myInvoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const overdue = myInvoices.filter((i) => i.status === "overdue").length;
  const vacant = myProps.filter((p) => p.vacant).length;
  const active = myProps.filter((p) => !p.vacant).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">
          {t("landlord")} {t("dashboard")}
        </h1>
        <p className="text-text-muted text-sm">Karibu Juma Hassan</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={TrendingUp}
          label={t("totalRevenue")}
          value={formatTsh(revenue)}
          color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30"
        />
        <MetricCard
          icon={Users}
          label={t("activeTenants")}
          value={String(active)}
          color="bg-teal-100 text-primary dark:bg-teal-950/30"
        />
        <MetricCard
          icon={DoorOpen}
          label={t("vacantUnits")}
          value={String(vacant)}
          color="bg-amber-100 text-amber-600 dark:bg-amber-900/30"
        />
        <MetricCard
          icon={AlertCircle}
          label={t("overduePayments")}
          value={String(overdue)}
          color="bg-red-100 text-red-600 dark:bg-red-900/30"
        />
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-text-primary">{t("myProperties")}</h2>
          <Button onClick={() => setAddOpen(true)}>
            <Plus className="w-4 h-4" />
            {t("addProperty")}
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myProps.map((p) => (
            <div
              key={p.id}
              className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <img src={p.image} className="w-full h-32 object-cover" alt={p.title} />
              <div className="p-3">
                <p className="font-medium text-sm text-text-primary truncate">{p.title}</p>
                <p className="text-xs text-text-muted">{p.location}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">{formatTsh(p.price)}</span>
                  {p.vacant ? (
                    <Badge color="amber">Vacant</Badge>
                  ) : (
                    <Badge color="green">Occupied</Badge>
                  )}
                </div>
                <div className="mt-3 flex gap-2 border-t border-border pt-3">
                  <button
                    onClick={() => toast.info("Edit feature coming soon")}
                    type="button"
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-md bg-bg-section hover:bg-bg-hover text-text-secondary transition"
                  >
                    <Edit3 className="w-3 h-3" /> Edit
                  </button>
                  <button
                    onClick={async () => {
                      if (confirm("Are you sure you want to delete this listing?")) {
                        await deleteProperty?.(p.id);
                        toast.error("Property deleted");
                      }
                    }}
                    type="button"
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-md bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 transition"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-semibold text-text-primary mb-4">{t("tenantLedger")}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-text-muted border-b border-slate-200 dark:border-slate-700">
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
              {myInvoices.map((i) => (
                <tr key={i.id} className="border-b border-border dark:border-border">
                  <td className="py-3 pr-3 text-text-primary">{i.tenantName}</td>
                  <td className="py-3 pr-3 text-text-secondary">{i.unit}</td>
                  <td className="py-3 pr-3 text-text-secondary">{i.cycle}</td>
                  <td className="py-3 pr-3 text-text-secondary">{i.dueDate}</td>
                  <td className="py-3 pr-3 text-text-secondary">{formatTsh(i.amount)}</td>
                  <td className="py-3 pr-3">
                    <StatusBadge status={i.status} />
                  </td>
                  <td className="py-3">
                    <Button
                      variant="outline"
                      className="!py-1 !text-xs"
                      onClick={async () => await addInvoice(i.tenantName, i.unit, i.amount)}
                    >
                      {t("generateInvoice")}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <AddPropertyModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={async (p) => {
          await addProperty(p);
          setAddOpen(false);
        }}
      />
    </div>
  );
}

function StatusBadge({ status }: { status: Invoice["status"] }) {
  const { t } = useApp();
  if (status === "paid")
    return (
      <Badge color="green">
        <CheckCircle2 className="w-3 h-3" />
        {t("paid")}
      </Badge>
    );
  if (status === "overdue")
    return (
      <Badge color="red">
        <AlertCircle className="w-3 h-3" />
        {t("overdue")}
      </Badge>
    );
  return (
    <Badge color="amber">
      <Clock className="w-3 h-3" />
      {t("pending")}
    </Badge>
  );
}

function AddPropertyModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (
    p: Omit<
      Property,
      "id" | "landlordId" | "landlordName" | "landlordPhone" | "verified" | "vacant"
    >,
  ) => void;
}) {
  const { t } = useApp();
  const [form, setForm] = useState({
    title: "",
    price: 300000,
    location: "",
    type: "apartment" as "apartment" | "room" | "commercial",
    category: "apartments" as Property["category"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
  });
  return (
    <Modal open={open} onClose={onClose} title={t("addProperty")}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onAdd({
            ...form,
            amenities: ["waterAvailable", "subMeter"],
            description: form.title,
            category: form.category,
          });
        }}
        className="space-y-3"
      >
        <div>
          <label className="text-xs text-text-muted">{t("title")}</label>
          <Input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-text-muted">{t("price")}</label>
            <Input
              required
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: +e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs text-text-muted">{t("propertyType")}</label>
            <Select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value as "apartment" | "room" | "commercial" })
              }
            >
              <option value="apartment">{t("apartment")}</option>
              <option value="room">{t("room")}</option>
              <option value="commercial">{t("commercial")}</option>
            </Select>
          </div>
        </div>
        <div>
          <label className="text-xs text-text-muted">{t("location")}</label>
          <Input
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs text-text-muted">Category</label>
          <Select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as Property["category"] })}
          >
            <option value="houses">Houses</option>
            <option value="apartments">Apartments</option>
            <option value="villas">Villas</option>
            <option value="land">Land</option>
            <option value="commercial">Commercial</option>
            <option value="offices">Offices</option>
            <option value="shops">Shops</option>
          </Select>
        </div>
        <div>
          <label className="text-xs text-text-muted">{t("imageUrl")}</label>
          <Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" type="button" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit">{t("save")}</Button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------- Tenant Dashboard ---------- */
function TenantDashboard() {
  const { t, invoices, properties, currentUser } = useApp();
  const myInvoices = useMemo(
    () => invoices.filter((i) => i.tenantId === currentUser?.id),
    [invoices, currentUser],
  );

  const activeProps = useMemo(() => {
    const propertyIds = new Set(myInvoices.map((i) => i.propertyId));
    return properties.filter((p) => propertyIds.has(p.id));
  }, [properties, myInvoices]);

  const [payInvoice, setPayInvoice] = useState<Invoice | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">
          {t("tenant")} {t("dashboard")}
        </h1>
        <p className="text-text-muted text-sm">Karibu Asha Mwinyi</p>
      </div>

      <div className="space-y-4">
        {activeProps.map((prop) => (
          <Card key={prop.id} className="overflow-hidden">
            <div className="md:flex">
              <img
                src={prop.image}
                alt={prop.title}
                className="md:w-64 h-48 md:h-auto w-full object-cover"
              />
              <div className="p-5 flex-1">
                <p className="text-xs uppercase tracking-wide text-primary font-semibold">
                  {t("activeTenancy")}
                </p>
                <h2 className="mt-1 text-xl font-bold text-text-primary">{prop.title}</h2>
                <p className="text-sm text-text-muted flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" />
                  {prop.location}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-text-muted">{t("landlordContact")}</p>
                    <p className="font-medium text-text-primary">{prop.landlordName}</p>
                    <p className="text-text-secondary">{prop.landlordPhone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">{t("contractDuration")}</p>
                    <p className="font-medium text-text-primary">12 months</p>
                    <p className="text-text-secondary">Jan 2026 – Dec 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-text-primary mb-4">{t("invoices")}</h2>
        <div className="space-y-3">
          {myInvoices.map((i) => (
            <div
              key={i.id}
              className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
            >
              <div>
                <p className="font-medium text-text-primary">
                  {i.propertyTitle} — {i.unit}
                </p>
                <p className="text-xs text-text-muted">
                  Due {i.dueDate} · {formatTsh(i.amount)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={i.status} />
                {i.status !== "paid" && (
                  <Button onClick={() => setPayInvoice(i)}>
                    <Smartphone className="w-5 h-5" />
                    {t("payWithPhone")}
                  </Button>
                )}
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

  const reset = () => {
    setProvider("");
    setPhone("");
    setError("");
    setLoading(false);
    setSuccess(false);
  };
  const close = () => {
    reset();
    onClose();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!provider) return setError(t("requiredField"));
    if (!/^0[67]\d{8}$/.test(phone)) return setError(t("invalidPhone"));
    setError("");
    setLoading(true);
    setTimeout(async () => {
      if (invoice) await payInvoice(invoice.id);
      setLoading(false);
      setSuccess(true);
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
          <p className="mt-4 text-lg font-semibold text-text-primary">{t("paymentSuccess")}</p>
          <p className="mt-1 text-sm text-text-muted">{invoice && formatTsh(invoice.amount)}</p>
        </div>
      ) : loading ? (
        <div className="text-center py-10">
          <Loader2 className="w-12 h-12 text-primary mx-auto animate-spin" />
          <p className="mt-4 text-text-secondary">{t("waitingPin")}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div>
            <p className="text-sm font-medium text-text-secondary dark:text-text-muted mb-2">
              {t("selectProvider")}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {providers.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setProvider(p.id)}
                  className={`p-3 rounded-lg border-2 transition flex items-center gap-2 ${provider === p.id ? "border-teal-700 bg-teal-50 dark:bg-teal-950/20" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full ${p.color} flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {p.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-text-primary">{p.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1 block">
              {t("enterPhone")}
            </label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0712345678"
              inputMode="numeric"
              maxLength={10}
            />
          </div>
          {error && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
          {invoice && (
            <div className="p-3 rounded-lg bg-bg-section dark:bg-card flex justify-between text-sm">
              <span className="text-text-muted">Amount</span>
              <span className="font-semibold text-text-primary">{formatTsh(invoice.amount)}</span>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={close}>
              {t("cancel")}
            </Button>
            <Button type="submit">{t("pay")}</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

/* ---------- Admin ---------- */
function AdminDashboard() {
  const { t, properties, invoices, updateProperty, deleteProperty } = useApp();
  const [activeTab, setActiveTab] = useState<"stats" | "properties">("stats");
  const totalPayments = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">{t("systemOverview")}</h1>
        <p className="text-text-muted text-sm">{t("admin")}</p>
      </div>

      <div className="flex gap-1 p-1 rounded-xl bg-bg-section w-fit">
        <button
          onClick={() => setActiveTab("stats")}
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "stats" ? "bg-card shadow-sm text-primary" : "text-text-muted hover:text-text-secondary"}`}
        >
          General Stats
        </button>
        <button
          onClick={() => setActiveTab("properties")}
          type="button"
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "properties" ? "bg-card shadow-sm text-primary" : "text-text-muted hover:text-text-secondary"}`}
        >
          Manage Properties
        </button>
      </div>

      {activeTab === "stats" ? (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              icon={Users}
              label={t("totalUsers")}
              value="248"
              color="bg-teal-100 text-primary dark:bg-teal-950/30"
            />
            <MetricCard
              icon={Building2}
              label={t("totalProperties")}
              value={String(properties.length)}
              color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30"
            />
            <MetricCard
              icon={Wallet}
              label={t("totalPayments")}
              value={formatTsh(totalPayments)}
              color="bg-amber-100 text-amber-600 dark:bg-amber-900/30"
            />
            <MetricCard
              icon={BadgeCheck}
              label={t("verified")}
              value={String(properties.filter((p) => p.verified).length)}
              color="bg-amber-100 text-amber-600 dark:bg-amber-900/30"
            />
          </div>
          <Card className="p-5">
            <h2 className="font-semibold text-text-primary mb-4">{t("recentActivity")}</h2>
            <ul className="divide-y divide-slate-200 dark:divide-slate-700">
              {invoices.map((i) => (
                <li key={i.id} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-text-primary">{i.tenantName}</p>
                    <p className="text-xs text-text-muted">
                      {i.propertyTitle} · {i.unit}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-text-secondary">{formatTsh(i.amount)}</span>
                    <StatusBadge status={i.status} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </>
      ) : (
        <Card className="p-5">
          <h2 className="font-semibold text-text-primary mb-4">Verification Queue</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-text-muted border-b border-border">
                  <th className="py-2 pr-3">Property</th>
                  <th className="py-2 pr-3">Landlord</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {properties.map((p) => (
                  <tr key={p.id}>
                    <td className="py-4 pr-3">
                      <p className="font-medium text-text-primary">{p.title}</p>
                      <p className="text-xs text-text-muted">{p.location}</p>
                    </td>
                    <td className="py-4 pr-3 text-text-secondary">{p.landlordName}</td>
                    <td className="py-4 pr-3">
                      {p.verified ? (
                        <Badge color="green">Verified</Badge>
                      ) : (
                        <Badge color="amber">Pending</Badge>
                      )}
                    </td>
                    <td className="py-4 text-right flex justify-end gap-2">
                      <button
                        onClick={async () =>
                          await updateProperty?.(p.id, { verified: !p.verified })
                        }
                        type="button"
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${p.verified ? "border-amber-200 text-amber-700 bg-amber-50" : "border-emerald-200 text-emerald-700 bg-emerald-50"}`}
                      >
                        {p.verified ? "Revoke" : "Verify"}
                      </button>
                      <button
                        onClick={async () => await deleteProperty?.(p.id)}
                        type="button"
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const { t, setView } = useApp();
  const [email, setEmail] = useState("");
  const sections: { title: string; links: { label: string; view: View }[] }[] = [
    {
      title: "Company",
      links: [
        { label: "About Us", view: "resources" },
        { label: "Agents", view: "agents" },
        { label: "Resources", view: "resources" },
      ],
    },
    {
      title: "Properties",
      links: [
        { label: "Browse All", view: "properties" },
        { label: "For Rent", view: "properties" },
        { label: "Commercial", view: "properties" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Contact", view: "contact" },
        { label: "Resources", view: "resources" },
        { label: "Help Center", view: "contact" },
      ],
    },
  ];
  return (
    <footer className="relative mt-20 bg-slate-900 text-slate-300 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-teal-700/20 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl text-white">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-secondary-sky to-accent flex items-center justify-center">
                <Home className="w-4 h-4" />
              </div>
              DalaliMkononi
            </div>
            <p className="mt-4 text-sm max-w-xs">
              {t("footerTagline")} Tanzania's modern digital property marketplace.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) {
                  toast.success("Subscribed!");
                  setEmail("");
                }
              }}
              className="mt-6 max-w-sm"
            >
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Newsletter
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="submit"
                  className="px-4 rounded-lg bg-gradient-to-r from-secondary-sky to-accent text-white font-semibold text-sm hover:from-teal-700 hover:to-teal-800 transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: Phone, label: "WhatsApp" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  title={label}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-teal-700 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">{s.title}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {s.links.map((l) => (
                  <li key={l.label}>
                    <button
                      type="button"
                      onClick={() => setView(l.view)}
                      className="text-left hover:text-white transition-colors"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Account</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setView("login")}
                  className="hover:text-white transition-colors"
                >
                  Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setView("register")}
                  className="hover:text-white transition-colors"
                >
                  Register
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setView("dashboard")}
                  className="hover:text-white transition-colors"
                >
                  My Account
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <p>© 2026 DalaliMkononi. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Agents Page ---------- */
function AgentsPage() {
  const { setView } = useApp();
  const experts: {
    name: string;
    role: string;
    city: string;
    rating: number;
    deals: number;
    phone: string;
  }[] = [
    {
      name: "Levina",
      role: "Senior Agent",
      city: "Dar es Salaam",
      rating: 4.9,
      deals: 124,
      phone: "+255712000001",
    },
    {
      name: "George",
      role: "Property Advisor",
      city: "Arusha",
      rating: 4.8,
      deals: 98,
      phone: "+255712000002",
    },
    {
      name: "Fetty",
      role: "Rentals Specialist",
      city: "Mwanza",
      rating: 4.9,
      deals: 110,
      phone: "+255712000003",
    },
    {
      name: "Winnie",
      role: "Luxury Homes",
      city: "Zanzibar",
      rating: 5.0,
      deals: 87,
      phone: "+255712000004",
    },
    {
      name: "Stellah",
      role: "Verified Agent",
      city: "Dodoma",
      rating: 4.7,
      deals: 76,
      phone: "+255712000005",
    },
    {
      name: "Elbarick",
      role: "Commercial Lead",
      city: "Mbeya",
      rating: 4.8,
      deals: 64,
      phone: "+255712000006",
    },
    {
      name: "John",
      role: "Top Broker",
      city: "Morogoro",
      rating: 4.9,
      deals: 132,
      phone: "+255712000007",
    },
    {
      name: "Neema",
      role: "Residential Expert",
      city: "Tanga",
      rating: 4.8,
      deals: 71,
      phone: "+255712000008",
    },
  ];
  const gradients = [
    "from-teal-500 to-emerald-500",
    "from-amber-500 to-orange-500",
    "from-sky-500 to-indigo-500",
    "from-rose-500 to-pink-500",
    "from-cyan-500 to-teal-500",
    "from-orange-500 to-red-500",
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <SectionHeading
        eyebrow="Our Agents"
        title="Meet Tanzania's Trusted Real Estate Experts"
        subtitle="Every agent is verified, vetted and rated by real clients. Connect directly — no broker fees."
      />
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {experts.map((e, i) => (
          <Reveal key={e.name} delay={i * 50}>
            <Card className="p-5 flex flex-col items-center text-center group hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
              <div
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} text-white font-bold text-2xl flex items-center justify-center shadow-md ring-2 ring-white dark:ring-slate-800`}
                aria-hidden
              >
                {e.name.charAt(0)}
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                <h3 className="font-bold text-text-primary">{e.name}</h3>
                <BadgeCheck className="w-4 h-4 text-teal-500" />
              </div>
              <p className="text-xs text-text-muted">{e.role}</p>
              <div className="mt-2 flex items-center gap-3 text-xs text-text-secondary">
                <span className="inline-flex items-center gap-0.5">
                  <MapPin className="w-3 h-3" /> {e.city}
                </span>
                <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                  <Star className="w-3 h-3 fill-current" /> {e.rating.toFixed(1)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-text-muted">{e.deals} deals closed</p>
              <div className="mt-4 flex w-full gap-2">
                <a
                  href={`tel:${e.phone}`}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-text-secondary hover:bg-bg-hover transition"
                >
                  <Phone className="w-3.5 h-3.5" /> Call
                </a>
                <button
                  onClick={() => setView("contact")}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Message
                </button>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <div className="mt-14 rounded-2xl bg-gradient-to-br from-primary-deep to-secondary-sky p-8 sm:p-10 text-center text-white">
        <h3 className="text-2xl font-bold">Are you a real estate agent?</h3>
        <p className="mt-2 text-white/80 max-w-lg mx-auto">
          Join DalaliMkononi and reach thousands of verified buyers and tenants across Tanzania.
        </p>
        <button
          type="button"
          onClick={() => setView("register")}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary-deep shadow-soft transition hover:bg-white/90 active:scale-95"
        >
          <UserPlus className="w-4 h-4" /> Become an Agent
        </button>
      </div>
    </div>
  );
}

/* ---------- Contact Page ---------- */
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const channels = [
    { icon: Phone, label: "Call us", value: "+255 712 000 000", href: "tel:+255712000000" },
    { icon: Mail, label: "Email", value: "hello@dalali.tz", href: "mailto:hello@dalali.tz" },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+255 712 000 000",
      href: "https://wa.me/255712000000",
    },
    { icon: MapPin, label: "Office", value: "Masaki, Dar es Salaam", href: "#" },
  ];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Message sent! Our team will get back to you shortly.");
    }, 900);
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <SectionHeading
        eyebrow="Contact"
        title="Get in touch with our team"
        subtitle="Questions, feedback or partnership ideas? We'd love to hear from you."
      />
      <div className="mt-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 60}>
              <a
                href={c.href}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-300 flex items-center justify-center">
                  <c.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {c.label}
                  </p>
                  <p className="font-semibold text-text-primary">{c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <Card className="lg:col-span-3 p-6">
          <form onSubmit={submit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-text-secondary">Full name</label>
                <Input
                  className="mt-1.5"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-text-secondary">Email</label>
                <Input
                  className="mt-1.5"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary">Subject</label>
              <Input
                className="mt-1.5"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message..."
                rows={5}
                className="mt-1.5 w-full px-3 py-2 rounded-lg bg-bg-section border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
              />
            </div>
            <Button type="submit" disabled={sending} className="w-full">
              {sending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {sending ? "Sending..." : "Send message"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

/* ---------- Shell + Protected Routes ---------- */
function Shell() {
  return <ShellInner />;
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: React.HTMLInputAutoCompleteAttribute;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
      >
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

function IconInput({
  icon: Icon,
  ...rest
}: {
  icon: React.ComponentType<{ className?: string }>;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        {...rest}
        className={`w-full pl-10 pr-3 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${rest.className ?? ""}`}
      />
    </div>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]">
      <AlertCircle className="w-3 h-3" />
      {msg}
    </p>
  );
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
    if (!identifier.trim() || !password) {
      setErr(t("requiredField"));
      return;
    }
    setLoading(true);
    setTimeout(async () => {
      const res = await login(identifier, password, remember);
      setLoading(false);
      if (!res.ok) {
        setErr(t(res.error as TKey));
        toast.error(t(res.error as TKey));
        return;
      }
      toast.success(`${t("welcome")}, ${t(res.role)}!`);
    }, 700);
  };

  return (
    <AuthLayout title={t("welcomeBack")} subtitle={t("signInSubtitle")}>
      <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{t("signIn")}</h1>
          <p className="mt-1 text-sm text-text-muted">{t("signInSubtitle")}</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("emailOrPhone")}
            </label>
            <IconInput
              icon={Mail}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@email.com or 07XXXXXXXX"
              autoComplete="username"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("password")}
            </label>
            <PasswordInput
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-text-secondary dark:text-text-muted">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded accent-teal-700"
              />
              {t("rememberMe")}
            </label>
            <button type="button" className="text-primary hover:underline">
              {t("forgotPassword")}
            </button>
          </div>
          {err && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]">
              <AlertCircle className="w-4 h-4" />
              {err}
            </div>
          )}
          <Button type="submit" disabled={loading} className="w-full !py-2.5">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
            {loading ? "..." : t("signIn")}
          </Button>
        </form>
        <div className="text-center text-sm text-text-muted">
          {t("noAccount")}{" "}
          <button onClick={onSwitch} className="text-primary hover:underline font-medium">
            {t("signUp")}
          </button>
        </div>
        <div className="text-xs text-text-muted p-3 rounded-lg bg-bg-section dark:bg-card/50 border border-slate-200 dark:border-slate-700">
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
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    role: "tenant" as Role,
  });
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
    setErr("");
    setLoading(true);
    setTimeout(async () => {
      const res = await register({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
      });
      setLoading(false);
      if (!res.ok) {
        setErr(t(res.error as TKey));
        toast.error(t(res.error as TKey));
        return;
      }
      toast.success(`${t("welcome")}, ${form.fullName}!`);
    }, 700);
  };

  const show = (k: string) => touched[k] && errors[k];

  return (
    <AuthLayout title={t("createAccount")} subtitle={t("signUpSubtitle")}>
      <div className="space-y-5 animate-[fadeIn_0.3s_ease-out]">
        <h1 className="text-2xl font-bold text-text-primary">{t("createAccount")}</h1>
        <p className="text-sm text-text-muted">{t("signUpSubtitle")}</p>
        {err && (
          <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]">
            <AlertCircle className="w-4 h-4" />
            {err}
          </div>
        )}
        <form onSubmit={submit} className="space-y-3" noValidate>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("fullName")}
            </label>
            <IconInput
              icon={UserIcon}
              value={form.fullName}
              onChange={(e) => {
                setForm({ ...form, fullName: e.target.value });
                setTouched({ ...touched, fullName: true });
              }}
              placeholder="Juma Hassan"
              autoComplete="name"
            />
            <FieldError msg={show("fullName") ? errors.fullName : undefined} />
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("email")}
            </label>
            <IconInput
              icon={Mail}
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setTouched({ ...touched, email: true });
              }}
              placeholder="you@email.com"
              autoComplete="email"
            />
            <FieldError msg={show("email") ? errors.email : undefined} />
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("phoneNumber")}
            </label>
            <IconInput
              icon={Phone}
              type="tel"
              value={form.phone}
              onChange={(e) => {
                setForm({ ...form, phone: e.target.value });
                setTouched({ ...touched, phone: true });
              }}
              placeholder="0712345678"
              autoComplete="tel"
            />
            <FieldError msg={show("phone") ? errors.phone : undefined} />
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("password")}
            </label>
            <PasswordInput
              value={form.password}
              onChange={(v) => {
                setForm({ ...form, password: v });
                setTouched({ ...touched, password: true });
              }}
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <FieldError msg={show("password") ? errors.password : undefined} />
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("confirmPassword")}
            </label>
            <PasswordInput
              value={form.confirm}
              onChange={(v) => {
                setForm({ ...form, confirm: v });
                setTouched({ ...touched, confirm: true });
              }}
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <FieldError msg={show("confirm") ? errors.confirm : undefined} />
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block">
              {t("role")}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["tenant", "landlord"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setForm({ ...form, role: r })}
                  className={`p-3 rounded-lg border-2 text-sm font-semibold transition ${form.role === r ? "border-primary bg-bg-section text-primary" : "border-border text-text-muted hover:border-slate-400"}`}
                >
                  {r === "tenant" ? (
                    <>
                      <UserIcon className="w-4 h-4 inline mr-1" />
                      {t("tenant")}
                    </>
                  ) : (
                    <>
                      <Building2 className="w-4 h-4 inline mr-1" />
                      {t("landlord")}
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full !py-2.5">
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UserPlus className="w-4 h-4" />
            )}
            {loading ? "..." : t("signUp")}
          </Button>
        </form>
        <div className="text-center text-sm text-text-muted">
          {t("haveAccount")}{" "}
          <button onClick={onSwitch} className="text-primary hover:underline font-medium">
            {t("signIn")}
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}

/* ---------- Auth Layout ---------- */
function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
}) {
  const { setView } = useApp();
  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-bg-section via-background to-bg-section dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => setView("home")}
          className="flex items-center gap-2 mx-auto mb-8 text-text-primary font-bold text-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-deep to-secondary-sky flex items-center justify-center text-white">
            <Home className="w-4 h-4" />
          </div>
          DalaliMkononi
        </button>
        <Card className="p-6 sm:p-8 shadow-xl">{children}</Card>
      </div>
    </div>
  );
}

/* ---------- Resources Page ---------- */
function ResourcesPage() {
  const articles = [
    {
      title: "How to Rent Your First Apartment in Tanzania",
      desc: "A step-by-step guide for first-time renters.",
      icon: BookOpen,
    },
    {
      title: "Understanding Property Taxes in Tanzania",
      desc: "What every landlord and tenant should know.",
      icon: FileText,
    },
    {
      title: "Top 10 Neighborhoods in Dar es Salaam",
      desc: "Find the best area for your lifestyle and budget.",
      icon: MapPin,
    },
    {
      title: "Smart Home Technology for Tanzanian Homes",
      desc: "Upgrade your property with modern tech.",
      icon: Zap,
    },
    {
      title: "Guide to Mobile Money Rent Payments",
      desc: "How to pay rent safely via M-Pesa and Tigo Pesa.",
      icon: Smartphone,
    },
    {
      title: "Tips for First-Time Home Buyers",
      desc: "Everything you need to know before purchasing.",
      icon: Home,
    },
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <SectionHeading
        eyebrow="Resources"
        title="Helpful Guides & Tips"
        subtitle="Expert advice for renters, buyers, landlords and agents in Tanzania."
      />
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.map((a, i) => (
          <Reveal key={i} delay={i * 70}>
            <Card className="p-6 h-full hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group cursor-pointer">
              <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-primary dark:text-secondary-sky flex items-center justify-center">
                <a.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-semibold text-text-primary group-hover:text-primary transition-colors">
                {a.title}
              </h3>
              <p className="mt-2 text-sm text-text-muted">{a.desc}</p>
              <div className="mt-4 text-xs font-semibold text-primary dark:text-secondary-sky inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Read more <ArrowRight className="w-3 h-3" />
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ---------- Category Page ---------- */
function CategoryPage() {
  const { categoryFilter, properties, t, setView, goBack, openProperty } = useApp();
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const categoryConfig: Record<
    string,
    {
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      desc: string;
      color: string;
      heroImg: string;
    }
  > = {
    houses: {
      label: "Houses",
      icon: Home,
      desc: "Beautiful standalone homes for families and individuals.",
      color: "from-secondary-sky to-primary",
      heroImg: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
    },
    apartments: {
      label: "Apartments",
      icon: Building,
      desc: "Modern flats and apartments in prime locations.",
      color: "from-amber-500 to-amber-600",
      heroImg: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
    },
    villas: {
      label: "Villas",
      icon: Award,
      desc: "Luxury villas with premium amenities and stunning views.",
      color: "from-amber-500 to-orange-600",
      heroImg: "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200",
    },
    land: {
      label: "Land",
      icon: Trees,
      desc: "Plots and acreage for building your dream property.",
      color: "from-emerald-500 to-green-600",
      heroImg: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
    },
    commercial: {
      label: "Commercial",
      icon: Warehouse,
      desc: "Commercial spaces for retail, warehousing and more.",
      color: "from-purple-500 to-pink-600",
      heroImg: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
    },
    offices: {
      label: "Offices",
      icon: Briefcase,
      desc: "Professional office spaces in business districts.",
      color: "from-sky-500 to-indigo-600",
      heroImg: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
    },
    shops: {
      label: "Shops",
      icon: Store,
      desc: "Retail shop spaces in high-traffic areas.",
      color: "from-yellow-500 to-amber-600",
      heroImg: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    },
  };

  const config = categoryFilter ? categoryConfig[categoryFilter] : null;
  const filtered = categoryFilter ? properties.filter((p) => p.category === categoryFilter) : [];

  if (!config) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-text-primary">Category not found</h1>
        <button
          onClick={goBack}
          className="mt-4 text-primary hover:underline inline-flex items-center gap-1"
          type="button"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Back button */}
      <button
        type="button"
        onClick={goBack}
        className="text-sm text-primary hover:underline flex items-center gap-1 mb-4"
      >
        <ChevronLeft className="w-4 h-4" />
        Back
      </button>

      {/* Hero banner */}
      <div className="relative rounded-2xl overflow-hidden h-56 md:h-72 mb-10">
        <img src={config.heroImg} alt={config.label} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center text-white shadow-lg`}
            >
              <config.icon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl md:text-4xl font-extrabold text-white">{config.label}</h1>
              <p className="mt-1 text-white/80 text-sm md:text-base">{config.desc}</p>
            </div>
          </div>
          <p className="mt-3 text-white/60 text-sm">
            {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
          </p>
        </div>
      </div>

      {/* Property grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <Card className="overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
                {/* Image gallery */}
                <div
                  className="relative aspect-[4/3] overflow-hidden bg-bg-section dark:bg-card"
                  onClick={() => openProperty(p.id)}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {p.verified && (
                    <div className="absolute top-3 left-3">
                      <Badge color="green">
                        <BadgeCheck className="w-3 h-3" />
                        {t("verified")}
                      </Badge>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLiked((l) => ({ ...l, [p.id]: !l[p.id] }));
                    }}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur hover:scale-110 transition-transform shadow-lg"
                  >
                    <Heart
                      className={`w-4 h-4 ${liked[p.id] ? "fill-amber-500 text-amber-500" : "text-text-secondary dark:text-text-muted"}`}
                    />
                  </button>
                  {p.images && p.images.length > 1 && (
                    <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur text-white text-[10px] font-medium flex items-center gap-1">
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" strokeWidth="2" />
                      </svg>
                      {p.images.length} photos
                    </div>
                  )}
                </div>
                {/* Details */}
                <div className="p-5" onClick={() => openProperty(p.id)}>
                  <h3 className="font-bold text-text-primary group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {p.location}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5" /> 2-4 beds
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5" /> 1-3 baths
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5" /> Varies
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.amenities.slice(0, 3).map((a) => (
                      <Badge key={a} color="indigo">
                        {t(a as TKey)}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 flex items-end justify-between border-t border-border dark:border-border pt-4">
                    <div>
                      <span className="text-xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {formatTsh(p.price)}
                      </span>
                      <span className="text-xs text-text-muted ml-1">{t("perMonth")}</span>
                    </div>
                    <span className="text-xs font-semibold text-primary dark:text-secondary-sky group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto rounded-full bg-bg-section dark:bg-card flex items-center justify-center">
            <Search className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-text-primary">
            No {config.label.toLowerCase()} available
          </h3>
          <p className="mt-1 text-text-muted text-sm max-w-md mx-auto">
            We don't have any {config.label.toLowerCase()} listings at the moment. Check back soon
            or browse other categories.
          </p>
          <button
            onClick={goBack}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition"
            type="button"
          >
            <ChevronLeft className="w-4 h-4" /> Browse All Properties
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Main App Shell ---------- */
function ShellInner() {
  const { view, setView } = useApp();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        {view === "home" && <Landing />}
        {view === "properties" && <PropertiesPage />}
        {view === "property" && <PropertyDetails />}
        {view === "agents" && <AgentsPage />}
        {view === "resources" && <ResourcesPage />}
        {view === "contact" && <ContactPage />}
        {view === "category" && <CategoryPage />}
        {view === "dashboard" && <Dashboard />}
        {view === "login" && <LoginPage onSwitch={() => setView("register")} />}
        {view === "register" && <RegisterPage onSwitch={() => setView("login")} />}
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default function DalaliApp() {
  return (
    <AppProvider>
      <ShellInner />
    </AppProvider>
  );
}
