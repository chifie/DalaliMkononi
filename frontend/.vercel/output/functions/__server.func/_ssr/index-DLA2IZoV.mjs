import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { T as Toaster, t as toast } from "../_libs/sonner.mjs";
import { A as AppProvider, u as useApp, f as formatTsh } from "./app-context-HK7w-5uM.mjs";
import {
  H as House,
  B as Building2,
  U as Users,
  a as BookOpen,
  C as Contact,
  L as LayoutDashboard,
  G as Globe,
  M as Moon,
  S as Sun,
  b as LogOut,
  c as LogIn,
  d as UserPlus,
  X,
  e as Menu,
  f as ChevronLeft,
  g as ChevronRight,
  h as BadgeCheck,
  i as MapPin,
  j as Shield,
  k as Car,
  Z as Zap,
  D as Droplet,
  l as CircleCheck,
  m as Calendar,
  n as MessageCircle,
  P as Phone,
  o as Star,
  F as FileText,
  p as Smartphone,
  A as ArrowRight,
  q as Mail,
  r as LoaderCircle,
  s as Send,
  t as Store,
  u as Briefcase,
  W as Warehouse,
  T as Trees,
  v as Award,
  w as Building,
  x as Heart,
  y as Bed,
  z as Bath,
  E as Maximize2,
  I as Search,
  J as CircleAlert,
  K as User,
  N as Instagram,
  O as Linkedin,
  Q as Sparkles,
  R as HeartHandshake,
  V as DoorOpen,
  Y as Wallet,
  _ as TrendingUp,
  $ as Headphones,
  a0 as Quote,
  a1 as Plus,
  a2 as PenLine,
  a3 as Trash2,
  a4 as Lock,
  a5 as EyeOff,
  a6 as Eye,
  a7 as Clock,
} from "../_libs/lucide-react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
function Button({ children, variant = "primary", className = "", type = "button", ...rest }) {
  const base =
    "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-primary-deep hover:opacity-90 text-white shadow-soft hover:shadow-strong",
    ghost: "bg-bg-hover text-text-secondary",
    outline: "border border-border bg-transparent hover:bg-bg-hover text-text-secondary",
    danger: "bg-destructive text-destructive-foreground hover:opacity-90",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white",
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
    type,
    className: `${base} ${variants[variant]} ${className}`,
    ...rest,
    children,
  });
}
function Card({ children, className = "", ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
    className: `bg-card rounded-xl border border-border shadow-soft ${className}`,
    ...rest,
    children,
  });
}
function Input(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
    ...props,
    className: `w-full px-3 py-2 rounded-lg bg-input-bg border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-deep ${props.className ?? ""}`,
  });
}
function Select({ children, ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("select", {
    ...rest,
    className: `w-full px-3 py-2 rounded-lg bg-input-bg border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary-deep ${rest.className ?? ""}`,
    children,
  });
}
function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]",
    onClick: onClose,
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className:
          "bg-card rounded-2xl shadow-strong max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-[scaleIn_0.2s_ease-out]",
        onClick: (e) => e.stopPropagation(),
        children: [
          title &&
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className: "flex items-center justify-between px-6 py-4 border-b border-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                  className: "text-lg font-semibold text-text-primary",
                  children: title,
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                  type: "button",
                  onClick: onClose,
                  className: "p-1 rounded-lg hover:bg-bg-hover",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {
                    className: "w-5 h-5 text-text-muted",
                  }),
                }),
              ],
            }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("style", {
        children: `@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes scaleIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}`,
      }),
    ],
  });
}
function Badge({ children, color }) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    indigo: "bg-bg-section text-primary-deep",
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
    className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colors[color]}`,
    children,
  });
}
function Navbar() {
  const { t, lang, setLang, theme, toggleTheme, view, setView, currentUser, logout } = useApp();
  const [open, setOpen] = reactExports.useState(false);
  const navItems = [
    { key: "home", label: t("home"), icon: House },
    { key: "properties", label: t("properties"), icon: Building2 },
    { key: "agents", label: "Agents", icon: Users },
    { key: "resources", label: "Resources", icon: BookOpen },
    { key: "contact", label: "Contact", icon: Contact },
    ...(currentUser ? [{ key: "dashboard", label: t("dashboard"), icon: LayoutDashboard }] : []),
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", {
    className: "sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-border",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 h-16 flex items-center justify-between",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
            onClick: () => setView("home"),
            className: "flex items-center gap-2 font-bold text-lg text-text-primary",
            type: "button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                className:
                  "w-8 h-8 rounded-lg bg-gradient-to-br from-primary-deep to-secondary-sky flex items-center justify-center text-white",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
              }),
              "DalaliMkononi",
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", {
            className: "hidden lg:flex items-center gap-1 xl:gap-2",
            children: navItems.map((n) =>
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => setView(n.key),
                  type: "button",
                  className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition whitespace-nowrap ${view === n.key ? "bg-bg-section text-primary-deep" : "text-text-secondary hover:bg-bg-hover"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(n.icon, { className: "w-4 h-4" }),
                    n.label,
                  ],
                },
                n.key,
              ),
            ),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                onClick: () => setLang(lang === "en" ? "sw" : "en"),
                type: "button",
                className:
                  "p-2 rounded-lg hover:bg-bg-hover text-text-secondary flex items-center gap-1 text-xs font-semibold",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4" }),
                  lang.toUpperCase(),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                type: "button",
                onClick: toggleTheme,
                className: "p-2 rounded-lg hover:bg-bg-hover text-text-secondary",
                children:
                  theme === "light"
                    ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-4 h-4" })
                    : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "w-4 h-4" }),
              }),
              currentUser
                ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "hidden sm:flex items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "text-right leading-tight",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                            className: "text-xs font-semibold text-text-primary",
                            children: currentUser.fullName.split(" ")[0],
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                            className: "text-[10px] uppercase tracking-wide text-accent-gold",
                            children: t(currentUser.role),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                        onClick: () => {
                          logout();
                          toast.success(t("loggedOut"));
                        },
                        type: "button",
                        className:
                          "p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600",
                        title: t("logout"),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, {
                          className: "w-4 h-4",
                        }),
                      }),
                    ],
                  })
                : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "hidden sm:flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                        variant: "ghost",
                        onClick: () => setView("login"),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
                          t("signIn"),
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                        onClick: () => setView("register"),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                          t("signUp"),
                        ],
                      }),
                    ],
                  }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                className: "lg:hidden p-2 rounded-lg hover:bg-bg-hover",
                type: "button",
                onClick: () => setOpen(!open),
                children: open
                  ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
                  : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5" }),
              }),
            ],
          }),
        ],
      }),
      open &&
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "lg:hidden border-t border-border px-4 py-3 space-y-2 bg-card",
          children: [
            navItems.map((n) =>
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setView(n.key);
                    setOpen(false);
                  },
                  type: "button",
                  className:
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-hover",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(n.icon, { className: "w-4 h-4" }),
                    n.label,
                  ],
                },
                n.key,
              ),
            ),
            currentUser
              ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                  onClick: () => {
                    logout();
                    setOpen(false);
                    toast.success(t("loggedOut"));
                  },
                  type: "button",
                  className:
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
                    t("logout"),
                    " (",
                    currentUser.fullName,
                    ")",
                  ],
                })
              : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  className: "grid grid-cols-2 gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                      variant: "outline",
                      onClick: () => {
                        setView("login");
                        setOpen(false);
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
                        t("signIn"),
                      ],
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                      onClick: () => {
                        setView("register");
                        setOpen(false);
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                        t("signUp"),
                      ],
                    }),
                  ],
                }),
          ],
        }),
    ],
  });
}
function Counter({ to, suffix = "", duration = 1800 }) {
  const [val, setVal] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const started = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!ref.current) return;
    let frameId;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
    ref,
    children: [val.toLocaleString(), suffix],
  });
}
function Reveal({ children, delay = 0, className = "" }) {
  const ref = reactExports.useRef(null);
  const [shown, setShown] = reactExports.useState(false);
  reactExports.useEffect(() => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
    ref,
    style: { transitionDelay: `${delay}ms` },
    className: `transition-all duration-700 ease-out ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`,
    children,
  });
}
function Landing() {
  const { t, setView, properties, openProperty } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "overflow-x-clip",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatsStrip, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CategoriesSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedProperties, {
        properties,
        openProperty,
        setView,
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CitiesSection, { setView }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorks, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WhyChooseUs, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AgentsSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CTASection, { setView }),
    ],
  });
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
  const [active, setActive] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % houses.length), 5e3);
    return () => clearInterval(id);
  }, [houses.length]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", {
    className: "relative overflow-hidden text-white min-h-[92vh] flex items-center",
    style: { backgroundColor: "#0F172A" },
    children: [
      houses.map((src, i) =>
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`,
            style: {
              backgroundImage: `url(${src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              animation: i === active ? "kenburns 8s ease-out forwards" : void 0,
            },
          },
          i,
        ),
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className:
          "absolute inset-0 bg-gradient-to-br from-[#0F172A]/85 via-primary-deep/70 to-[#0F172A]/85",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className:
          "absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className:
          "absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent-gold/20 blur-3xl animate-pulse",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className:
          "absolute top-1/3 -right-20 w-[28rem] h-[28rem] rounded-full bg-secondary-sky/30 blur-3xl animate-pulse",
        style: { animationDelay: "1s" },
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "absolute inset-0 opacity-[0.08]",
        style: {
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        },
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className:
          "hidden lg:block absolute top-28 right-12 animate-[float_6s_ease-in-out_infinite] z-10",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className:
            "bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 w-64 shadow-2xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className: "flex items-center gap-2 text-xs text-emerald-300",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-4 h-4" }),
                " Smart Verified",
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
              className: "mt-2 text-sm font-semibold",
              children: "Modern 2BR · Masaki",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
              className: "mt-1 text-xs text-white/70",
              children: "850,000 Tsh / month",
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className:
          "hidden lg:block absolute bottom-40 right-44 animate-[float_7s_ease-in-out_infinite] z-10",
        style: { animationDelay: "1.2s" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className:
            "bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 flex items-center gap-2 shadow-2xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-rose-300" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
              className: "text-xs",
              children: "3 new pins in Dar es Salaam",
            }),
          ],
        }),
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-28 md:pt-32 md:pb-36 w-full",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className:
                "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-medium",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, {
                  className: "w-3.5 h-3.5 text-accent-gold",
                }),
                " Tanzania's #1 broker-free marketplace",
              ],
            }),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
            delay: 100,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", {
              className:
                "mt-6 text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] max-w-4xl tracking-tight",
              children: [
                "Find Your",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                  className:
                    "bg-gradient-to-r from-accent-gold via-orange-300 to-rose-300 bg-clip-text text-transparent",
                  children: "Smart Home",
                }),
                " ",
                "in Tanzania",
              ],
            }),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
            delay: 200,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "mt-5 text-base md:text-xl text-white/80 max-w-2xl",
              children:
                "Buy, rent, or sell modern smart properties — verified listings, trusted landlords & agents, and instant mobile money payments.",
            }),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
            delay: 300,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className: "mt-8 flex flex-wrap gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                  onClick: () => setView("properties"),
                  className:
                    "group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-gold text-[#1E3A8A] font-semibold shadow-xl shadow-black/20 hover:shadow-2xl hover:-translate-y-0.5 transition-all",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
                    " Browse Properties",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, {
                      className: "w-4 h-4 group-hover:translate-x-1 transition",
                    }),
                  ],
                }),
                !currentUser &&
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                    onClick: () => setView("register"),
                    className:
                      "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/30 text-white font-semibold hover:bg-white/20 transition",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                      " Get Started",
                    ],
                  }),
              ],
            }),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "mt-10 flex items-center gap-2",
            children: houses.map((_, i) =>
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActive(i),
                  "aria-label": `Slide ${i + 1}`,
                  className: `h-1.5 rounded-full transition-all ${i === active ? "w-10 bg-accent-gold" : "w-5 bg-white/30 hover:bg-white/50"}`,
                },
                i,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("style", {
        children: `@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}@keyframes kenburns{0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.12) translate(-1.5%,-1.5%)}}`,
      }),
    ],
  });
}
function StatsStrip() {
  const stats = [
    { value: 15e3, suffix: "+", label: "Properties", icon: Building2 },
    { value: 3e3, suffix: "+", label: "Agents", icon: Users },
    { value: 5e4, suffix: "+", label: "Happy Users", icon: HeartHandshake },
    { value: 100, suffix: "+", label: "Cities", icon: Globe },
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
    className: "max-w-7xl mx-auto px-4 pt-16 pb-4",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      className: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6",
      children: stats.map((s, i) =>
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Reveal,
          {
            delay: i * 80,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
              className: "p-5 text-center hover:-translate-y-1 hover:shadow-xl transition-all",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className:
                    "mx-auto w-11 h-11 rounded-xl bg-gradient-to-br from-secondary-sky to-accent flex items-center justify-center text-white mb-3",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "w-5 h-5" }),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className: "text-2xl md:text-3xl font-extrabold text-text-primary",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, {
                    to: s.value,
                    suffix: s.suffix,
                  }),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className: "text-xs md:text-sm text-text-muted mt-1",
                  children: s.label,
                }),
              ],
            }),
          },
          i,
        ),
      ),
    }),
  });
}
function CategoriesSection() {
  const { browseCategory } = useApp();
  const cats = [
    {
      icon: House,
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", {
    className: "max-w-7xl mx-auto px-4 py-16",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Categories",
        title: "Browse by Property Type",
        subtitle: "From cozy rooms to luxury villas — find what fits you.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4",
        children: cats.map((c, i) =>
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Reveal,
            {
              delay: i * 50,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                onClick: () => browseCategory(c.id),
                className: "w-full group",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                  className:
                    "relative p-0 overflow-hidden flex flex-col items-center text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border-transparent hover:border-secondary-sky dark:hover:border-primary",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "w-full h-24 overflow-hidden",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                          src: c.img,
                          alt: c.label,
                          className:
                            "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700",
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "absolute bottom-0 left-0 right-0 p-3 flex flex-col items-center",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                          className: `w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform mb-1`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, {
                            className: "w-5 h-5",
                          }),
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                          className: "text-sm font-bold text-white drop-shadow-lg",
                          children: c.label,
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            },
            c.label,
          ),
        ),
      }),
    ],
  });
}
function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: center ? "text-center max-w-2xl mx-auto" : "",
      children: [
        eyebrow &&
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-section dark:bg-primary-deep/10 text-primary-deep dark:text-secondary-sky text-xs font-semibold uppercase tracking-wider`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
              " ",
              eyebrow,
            ],
          }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
          className: "mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary",
          children: title,
        }),
        subtitle &&
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
            className: "mt-3 text-text-muted",
            children: subtitle,
          }),
      ],
    }),
  });
}
function FeaturedProperties({ properties, openProperty, setView }) {
  const { t } = useApp();
  const [liked, setLiked] = reactExports.useState({});
  const featured = properties.slice(0, 6);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
    className:
      "bg-gradient-to-b from-transparent via-bg-section/50 dark:via-card/50 to-transparent py-16",
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "max-w-7xl mx-auto px-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "flex items-end justify-between flex-wrap gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
              eyebrow: "Featured",
              title: "Hand-picked Properties",
              subtitle: "Verified homes our team loves right now.",
              center: false,
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
              onClick: () => setView("properties"),
              className:
                "text-sm font-semibold text-primary dark:text-secondary-sky inline-flex items-center gap-1 hover:gap-2 transition-all",
              children: [
                "View all ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
          className: "mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
          children: featured.map((p, i) =>
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Reveal,
              {
                delay: i * 80,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                  className:
                    "overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-2xl transition-all duration-500",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "relative aspect-[4/3] overflow-hidden bg-bg-section dark:bg-card",
                      onClick: () => openProperty(p.id),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                          src: p.image,
                          alt: p.title,
                          className:
                            "w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]",
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
                        }),
                        p.verified &&
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                            className: "absolute top-3 left-3",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
                              color: "green",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, {
                                  className: "w-3 h-3",
                                }),
                                t("verified"),
                              ],
                            }),
                          }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: (e) => {
                            e.stopPropagation();
                            setLiked((l) => ({ ...l, [p.id]: !l[p.id] }));
                          },
                          className:
                            "absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur hover:scale-110 transition-transform shadow-lg",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, {
                            className: `w-4 h-4 ${liked[p.id] ? "fill-amber-500 text-amber-500" : "text-text-secondary dark:text-text-muted"}`,
                          }),
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                          className:
                            "absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 dark:bg-card/95 backdrop-blur text-xs font-semibold text-primary-deep dark:text-secondary-sky",
                          children: t(p.type),
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "p-5",
                      onClick: () => openProperty(p.id),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                          className: "font-bold text-text-primary",
                          children: p.title,
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                          className: "mt-1 text-sm text-text-muted flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                            p.location,
                          ],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "mt-4 flex items-center gap-4 text-xs text-text-muted",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                              className: "flex items-center gap-1",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Bed, {
                                  className: "w-3.5 h-3.5",
                                }),
                                " 2 beds",
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                              className: "flex items-center gap-1",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Bath, {
                                  className: "w-3.5 h-3.5",
                                }),
                                " 1 bath",
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                              className: "flex items-center gap-1",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, {
                                  className: "w-3.5 h-3.5",
                                }),
                                " 85 m²",
                              ],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className:
                            "mt-4 flex items-end justify-between border-t border-border dark:border-border pt-4",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                  className:
                                    "text-xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent",
                                  children: formatTsh(p.price),
                                }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                  className: "text-xs text-text-muted ml-1",
                                  children: t("perMonth"),
                                }),
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                              className:
                                "text-xs font-semibold text-primary dark:text-secondary-sky group-hover:translate-x-1 transition-transform inline-flex items-center gap-1",
                              children: [
                                "View ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, {
                                  className: "w-3 h-3",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              },
              p.id,
            ),
          ),
        }),
      ],
    }),
  });
}
function CitiesSection({ setView }) {
  const cities = [
    { name: "Dar es Salaam", count: 5240, x: 78, y: 62 },
    { name: "Arusha", count: 1180, x: 62, y: 28 },
    { name: "Mwanza", count: 980, x: 32, y: 22 },
    { name: "Dodoma", count: 720, x: 52, y: 50 },
    { name: "Mbeya", count: 540, x: 28, y: 78 },
    { name: "Zanzibar", count: 690, x: 82, y: 55 },
    { name: "Morogoro", count: 460, x: 66, y: 58 },
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", {
    className: "max-w-7xl mx-auto px-4 py-16",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Coverage",
        title: "Explore Properties Across Tanzania",
        subtitle: "Click a city to filter listings near you.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "mt-10 grid lg:grid-cols-2 gap-8 items-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className:
                "relative aspect-[5/4] rounded-3xl bg-gradient-to-br from-bg-section via-accent-gold/10 to-accent-gold/10 dark:from-primary-deep/20 dark:via-accent-gold/10 dark:to-accent-gold/10 border border-border overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className: "absolute inset-0 opacity-30",
                  style: {
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
                    backgroundSize: "24px 24px",
                    color: "#0F766E",
                  },
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("svg", {
                  viewBox: "0 0 100 100",
                  className: "absolute inset-0 w-full h-full p-8",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", {
                    d: "M20,25 L40,15 L65,18 L82,28 L88,45 L85,65 L78,82 L60,88 L40,85 L22,78 L15,60 L18,42 Z",
                    fill: "rgba(15,118,110,0.12)",
                    stroke: "rgba(15,118,110,0.5)",
                    strokeWidth: "0.5",
                  }),
                }),
                cities.map((c, i) =>
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setView("properties"),
                      className: "absolute group",
                      style: {
                        left: `${c.x}%`,
                        top: `${c.y}%`,
                        transform: "translate(-50%,-50%)",
                        animation: `pulse 2s ease-in-out ${i * 0.2}s infinite`,
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "relative",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                              className:
                                "absolute inset-0 rounded-full bg-amber-500/40 animate-ping",
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                              className:
                                "relative w-3 h-3 rounded-full bg-amber-500 border-2 border-white shadow-lg",
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className:
                            "absolute left-1/2 -translate-x-1/2 top-5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap px-2 py-1 rounded-lg bg-slate-900 text-white text-xs font-medium shadow-xl",
                          children: [c.name, " · ", c.count],
                        }),
                      ],
                    },
                    c.name,
                  ),
                ),
              ],
            }),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "grid grid-cols-2 gap-3",
            children: cities.map((c, i) =>
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Reveal,
                {
                  delay: i * 60,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: () => setView("properties"),
                    className: "w-full text-left",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                      className:
                        "p-4 flex items-center justify-between hover:-translate-y-1 hover:shadow-lg transition-all hover:border-teal-300 dark:hover:border-teal-800",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                              className:
                                "font-semibold text-text-primary flex items-center gap-1.5",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, {
                                  className: "w-3.5 h-3.5 text-amber-500",
                                }),
                                c.name,
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                              className: "text-xs text-text-muted mt-0.5",
                              children: [c.count.toLocaleString(), " listings"],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, {
                          className: "w-4 h-4 text-teal-500",
                        }),
                      ],
                    }),
                  }),
                },
                c.name,
              ),
            ),
          }),
        ],
      }),
    ],
  });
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
      icon: CircleCheck,
      title: "Close the Deal",
      desc: "Pay securely via mobile money. Move in stress-free.",
    },
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
    className: "bg-slate-100/60 dark:bg-slate-900/40 py-16",
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "max-w-7xl mx-auto px-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
          eyebrow: "How it works",
          title: "From Search to Move-in",
          subtitle: "A simple, transparent 4-step journey.",
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
          className: "mt-12 grid md:grid-cols-4 gap-6 relative",
          children: steps.map((s, i) =>
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Reveal,
              {
                delay: i * 120,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  className: "relative",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                      className: "p-6 h-full hover:-translate-y-1 hover:shadow-xl transition-all",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                          className:
                            "w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary-sky to-accent flex items-center justify-center text-white shadow-lg shadow-primary/30",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, {
                            className: "w-5 h-5",
                          }),
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "mt-4 text-xs font-bold text-primary dark:text-secondary-sky",
                          children: ["STEP ", i + 1],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                          className: "mt-1 font-bold text-text-primary",
                          children: s.title,
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                          className: "mt-2 text-sm text-text-muted",
                          children: s.desc,
                        }),
                      ],
                    }),
                    i < steps.length - 1 &&
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, {
                        className: "hidden md:block absolute -right-3 top-12 w-5 h-5 text-teal-400",
                      }),
                  ],
                }),
              },
              i,
            ),
          ),
        }),
      ],
    }),
  });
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", {
    className: "max-w-7xl mx-auto px-4 py-16",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Why DalaliMkononi",
        title: "Built for Trust & Speed",
        subtitle: "Everything you need to rent, buy, or sell with confidence.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5",
        children: items.map((f, i) =>
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Reveal,
            {
              delay: i * 60,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                className:
                  "p-6 h-full hover:-translate-y-1 hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-800 transition-all",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className:
                      "w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-primary dark:text-secondary-sky",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, {
                      className: "w-5 h-5",
                    }),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                    className: "mt-4 font-bold text-text-primary",
                    children: f.t,
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className: "mt-1.5 text-sm text-text-muted",
                    children: f.d,
                  }),
                ],
              }),
            },
            i,
          ),
        ),
      }),
    ],
  });
}
function AgentsSection() {
  const experts = [
    { name: "Levina", role: "Senior Agent", city: "Dar es Salaam", rating: 4.9 },
    { name: "George", role: "Property Advisor", city: "Arusha", rating: 4.8 },
    { name: "Fetty", role: "Rentals Specialist", city: "Mwanza", rating: 4.9 },
    { name: "Winnie", role: "Luxury Homes", city: "Zanzibar", rating: 5 },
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
    className: "bg-slate-100/60 dark:bg-slate-900/40 py-16",
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "max-w-7xl mx-auto px-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
          eyebrow: "Our Agents",
          title: "Trusted Real Estate Experts",
          subtitle: "Work with handpicked agents across Tanzania.",
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
          className: "mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
          children: experts.map((e, i) =>
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Reveal,
              {
                delay: i * 60,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                  className:
                    "p-4 flex items-center gap-3 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative overflow-hidden",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                      className: `w-12 h-12 shrink-0 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} text-white font-bold text-lg flex items-center justify-center shadow-md ring-2 ring-white dark:ring-slate-800`,
                      "aria-hidden": true,
                      children: e.name.charAt(0),
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "flex items-center gap-1.5",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                              className: "font-bold text-sm text-text-primary truncate",
                              children: e.name,
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, {
                              className: "w-3.5 h-3.5 text-teal-500 shrink-0",
                            }),
                          ],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                          className: "text-[11px] text-text-muted truncate",
                          children: e.role,
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "mt-1 flex items-center gap-2 text-[11px] text-text-secondary",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                              className: "inline-flex items-center gap-0.5",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, {
                                  className: "w-3 h-3",
                                }),
                                " ",
                                e.city,
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                              className:
                                "inline-flex items-center gap-0.5 text-amber-500 font-semibold",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, {
                                  className: "w-3 h-3 fill-current",
                                }),
                                " ",
                                e.rating.toFixed(1),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              },
              e.name,
            ),
          ),
        }),
      ],
    }),
  });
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
  const [idx, setIdx] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 5e3);
    return () => clearInterval(t);
  }, [reviews.length]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", {
    className: "max-w-7xl mx-auto px-4 py-16",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Testimonials",
        title: "Loved by Tanzanians",
        subtitle: "Real stories from people who found home through DalaliMkononi.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "mt-10 relative max-w-3xl mx-auto",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
            className: "p-8 md:p-10 relative overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, {
                className: "absolute top-6 right-6 w-16 h-16 text-teal-100 dark:text-teal-950/40",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "relative",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: "flex items-center gap-1 text-amber-500 mb-4",
                    children: Array.from({ length: reviews[idx].rating }).map((_, k) =>
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Star,
                        { className: "w-4 h-4 fill-current" },
                        k,
                      ),
                    ),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                    className: "text-lg md:text-xl text-text-primary leading-relaxed",
                    children: ['"', reviews[idx].text, '"'],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "mt-6 flex items-center gap-3",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                        src: reviews[idx].img,
                        alt: reviews[idx].name,
                        className: "w-12 h-12 rounded-full object-cover ring-2 ring-teal-500/30",
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                            className: "font-bold text-text-primary",
                            children: reviews[idx].name,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                            className: "text-xs text-text-muted",
                            children: reviews[idx].role,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "mt-6 flex justify-center gap-2",
            children: reviews.map((_, i) =>
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setIdx(i),
                  className: `h-2 rounded-full transition-all ${i === idx ? "w-8 bg-teal-700" : "w-2 bg-slate-300 dark:bg-slate-700"}`,
                },
                i,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function CTASection({ setView }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", {
    className: "max-w-7xl mx-auto px-4 py-16",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, {
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className:
          "relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-700 to-amber-600 p-10 md:p-16 text-white shadow-2xl shadow-primary/30",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className:
              "absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            },
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "relative max-w-2xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className:
                  "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, {
                    className: "w-3 h-3 text-amber-300",
                  }),
                  " Join 50,000+ Tanzanians",
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                className: "mt-5 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight",
                children: "Ready to find your next property?",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                className: "mt-3 text-teal-100 text-lg",
                children:
                  "Browse verified listings or create a free account to list your property today.",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "mt-7 flex flex-wrap gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                    onClick: () => setView("properties"),
                    className:
                      "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-teal-800 font-semibold shadow-xl hover:-translate-y-0.5 transition-all",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
                      " Browse Properties",
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                    onClick: () => setView("register"),
                    className:
                      "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/30 font-semibold hover:bg-white/20 transition",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                      " Create Account",
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
function PropertiesPage() {
  const { properties, t, openProperty } = useApp();
  const [q, setQ] = reactExports.useState("");
  const [type, setType] = reactExports.useState("");
  const [maxPrice, setMaxPrice] = reactExports.useState(2e6);
  const filtered = reactExports.useMemo(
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
        className: "text-2xl md:text-3xl font-bold text-text-primary",
        children: t("browseProperties"),
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
        className: "mt-6 p-4 grid md:grid-cols-4 gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "md:col-span-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                className: "text-xs font-medium text-text-muted mb-1 block",
                children: t("searchLocation"),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
                value: q,
                onChange: (e) => setQ(e.target.value),
                placeholder: "Masaki, Sinza...",
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                className: "text-xs font-medium text-text-muted mb-1 block",
                children: t("propertyType"),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, {
                value: type,
                onChange: (e) => setType(e.target.value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                    value: "",
                    children: t("allTypes"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                    value: "apartment",
                    children: t("apartment"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                    value: "room",
                    children: t("room"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                    value: "commercial",
                    children: t("commercial"),
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", {
                className: "text-xs font-medium text-text-muted mb-1 block",
                children: [t("budget"), ": ", formatTsh(maxPrice)],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                type: "range",
                min: 1e5,
                max: 2e6,
                step: 5e4,
                value: maxPrice,
                onChange: (e) => setMaxPrice(+e.target.value),
                className: "w-full accent-teal-700",
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
        children: [
          filtered.map((p) =>
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PropertyCard,
              { property: p, onClick: () => openProperty(p.id) },
              p.id,
            ),
          ),
          filtered.length === 0 &&
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
              className: "col-span-full text-center py-12 text-text-muted",
              children: "No properties match your filters.",
            }),
        ],
      }),
    ],
  });
}
function PropertyCard({ property, onClick }) {
  const { t } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
    className:
      "overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer group",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        onClick,
        className: "relative aspect-[4/3] overflow-hidden bg-bg-section dark:bg-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
            src: property.image,
            alt: property.title,
            className:
              "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
          }),
          property.verified &&
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
              className: "absolute top-3 left-3",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
                color: "green",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-3 h-3" }),
                  t("verified"),
                ],
              }),
            }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "absolute top-3 right-3",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, {
              color: "indigo",
              children: t(property.type),
            }),
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "p-4",
        onClick,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
            className: "font-semibold text-text-primary",
            children: property.title,
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
            className: "mt-1 text-sm text-text-muted flex items-center gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
              property.location,
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "mt-3 flex items-baseline gap-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                className: "text-xl font-bold text-primary dark:text-secondary-sky",
                children: formatTsh(property.price),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                className: "text-xs text-text-muted",
                children: t("perMonth"),
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "mt-3 flex flex-wrap gap-1",
            children: property.amenities
              .slice(0, 3)
              .map((a) =>
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  { color: "indigo", children: t(a) },
                  a,
                ),
              ),
          }),
        ],
      }),
    ],
  });
}
function PropertyDetails() {
  const { properties, selectedPropertyId, setView, goBack, t } = useApp();
  const property = properties.find((p) => p.id === selectedPropertyId);
  const [imgIdx, setImgIdx] = reactExports.useState(0);
  const [contactOpen, setContactOpen] = reactExports.useState(false);
  const [bookOpen, setBookOpen] = reactExports.useState(false);
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello, I'm interested in your property: ${property?.title} listed on DalaliMkononi.`,
    );
    let cleanPhone = property?.landlordPhone?.replace(/\D/g, "") || "";
    if (cleanPhone.startsWith("0")) {
      cleanPhone = "255" + cleanPhone.substring(1);
    }
    const url = `https://wa.me/${cleanPhone}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  if (!property) return null;
  const images = property.images?.length ? property.images : [property.image];
  const amenityIcons = {
    waterAvailable: Droplet,
    subMeter: Zap,
    parking: Car,
    security: Shield,
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-5xl mx-auto px-4 py-8",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
        type: "button",
        onClick: goBack,
        className: "text-sm text-primary hover:underline flex items-center gap-1 mb-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
          "Back",
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
        className: "overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "relative aspect-[16/9] bg-bg-section dark:bg-card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                src: images[imgIdx],
                alt: property.title,
                className: "w-full h-full object-cover",
              }),
              images.length > 1 &&
                /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                      onClick: () => setImgIdx((i) => (i - 1 + images.length) % images.length),
                      className:
                        "absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow",
                      type: "button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, {
                        className: "w-5 h-5",
                      }),
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                      onClick: () => setImgIdx((i) => (i + 1) % images.length),
                      className:
                        "absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white shadow",
                      type: "button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, {
                        className: "w-5 h-5",
                      }),
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                      className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1",
                      children: images.map((_, i) =>
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            onClick: () => setImgIdx(i),
                            type: "button",
                            className: `w-2 h-2 rounded-full ${i === imgIdx ? "bg-white" : "bg-white/50"}`,
                          },
                          i,
                        ),
                      ),
                    }),
                  ],
                }),
              property.verified &&
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className: "absolute top-4 left-4",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
                    color: "green",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-3 h-3" }),
                      t("verified"),
                    ],
                  }),
                }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "p-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "flex items-start justify-between flex-wrap gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
                        className: "text-2xl md:text-3xl font-bold text-text-primary",
                        children: property.title,
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                        className: "mt-1 text-text-muted flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }),
                          property.location,
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "text-right",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                        className: "text-3xl font-bold text-primary dark:text-secondary-sky",
                        children: formatTsh(property.price),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                        className: "text-xs text-text-muted",
                        children: t("perMonth"),
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "mt-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                    className: "font-semibold text-text-primary",
                    children: t("description"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className: "mt-2 text-text-secondary",
                    children: property.description,
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "mt-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                    className: "font-semibold text-text-primary",
                    children: t("amenities"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: "mt-3 grid grid-cols-2 md:grid-cols-4 gap-3",
                    children: property.amenities.map((a) => {
                      const Icon = amenityIcons[a] ?? CircleCheck;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className:
                            "flex items-center gap-2 p-3 rounded-lg bg-bg-section dark:bg-card",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, {
                              className: "w-5 h-5 text-primary",
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                              className: "text-sm text-text-secondary",
                              children: t(a),
                            }),
                          ],
                        },
                        a,
                      );
                    }),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "mt-8 flex flex-wrap gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                    onClick: () => setBookOpen(true),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
                      t("bookViewing"),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                    variant: "success",
                    onClick: handleWhatsApp,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, {
                        className: "w-4 h-4",
                      }),
                      "WhatsApp",
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                    variant: "outline",
                    onClick: () => setContactOpen(true),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                      t("contactLandlord"),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ContactModal, {
        open: contactOpen,
        onClose: () => setContactOpen(false),
        property,
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BookViewingModal, {
        open: bookOpen,
        onClose: () => setBookOpen(false),
      }),
    ],
  });
}
function ContactModal({ open, onClose, property }) {
  const { t } = useApp();
  const [sent, setSent] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, {
    open,
    onClose: () => {
      setSent(false);
      onClose();
    },
    title: t("contactLandlord"),
    children: sent
      ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "text-center py-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, {
              className: "w-14 h-14 text-emerald-500 mx-auto",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
              className: "mt-3 font-medium text-text-primary",
              children: [t("sendMessage"), " ✓"],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
              className: "mt-1 text-sm text-text-muted",
              children: [property.landlordName, " · ", property.landlordPhone],
            }),
          ],
        })
      : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
          onSubmit: (e) => {
            e.preventDefault();
            setSent(true);
          },
          className: "space-y-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className: "text-xs text-text-muted",
                  children: t("yourName"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { required: true }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className: "text-xs text-text-muted",
                  children: t("yourPhone"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { required: true, type: "tel" }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className: "text-xs text-text-muted",
                  children: t("yourMessage"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", {
                  required: true,
                  rows: 3,
                  className:
                    "w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500",
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className: "flex justify-end gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                  variant: "outline",
                  type: "button",
                  onClick: onClose,
                  children: t("cancel"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                  type: "submit",
                  children: t("sendMessage"),
                }),
              ],
            }),
          ],
        }),
  });
}
function BookViewingModal({ open, onClose }) {
  const { t } = useApp();
  const [date, setDate] = reactExports.useState("");
  const [done, setDone] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, {
    open,
    onClose: () => {
      setDone(false);
      onClose();
    },
    title: t("bookViewing"),
    children: done
      ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "text-center py-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, {
              className: "w-14 h-14 text-emerald-500 mx-auto",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
              className: "mt-3 font-medium text-text-primary",
              children: ["Booked for ", date],
            }),
          ],
        })
      : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
          onSubmit: (e) => {
            e.preventDefault();
            setDone(true);
          },
          className: "space-y-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
              type: "date",
              required: true,
              value: date,
              onChange: (e) => setDate(e.target.value),
              min: /* @__PURE__ */ new Date().toISOString().slice(0, 10),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className: "flex justify-end gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                  variant: "outline",
                  type: "button",
                  onClick: onClose,
                  children: t("cancel"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                  type: "submit",
                  children: t("save"),
                }),
              ],
            }),
          ],
        }),
  });
}
function Dashboard() {
  const { role, currentUser } = useApp();
  if (!currentUser)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      className: "p-20 text-center",
      children: "Please log in to view the dashboard.",
    });
  if (role === "landlord") return /* @__PURE__ */ jsxRuntimeExports.jsx(LandlordDashboard, {});
  if (role === "admin") return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDashboard, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TenantDashboard, {});
}
function MetricCard({ icon: Icon, label, value, color }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, {
    className: "p-5 hover:-translate-y-0.5 transition-transform",
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "flex items-center justify-between",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "text-xs uppercase tracking-wide text-text-muted",
              children: label,
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "mt-2 text-2xl font-bold text-text-primary",
              children: value,
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
          className: `w-12 h-12 rounded-xl flex items-center justify-center ${color}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6" }),
        }),
      ],
    }),
  });
}
function LandlordDashboard() {
  const { t, properties, invoices, addProperty, addInvoice, deleteProperty, currentUser } =
    useApp();
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const myProps = reactExports.useMemo(
    () => properties.filter((p) => p.landlordId === currentUser?.id),
    [properties, currentUser],
  );
  const myInvoices = reactExports.useMemo(
    () => invoices.filter((i) => myProps.some((p) => p.id === i.propertyId)),
    [invoices, myProps],
  );
  const revenue = myInvoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const overdue = myInvoices.filter((i) => i.status === "overdue").length;
  const vacant = myProps.filter((p) => p.vacant).length;
  const active = myProps.filter((p) => !p.vacant).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8 space-y-8",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", {
            className: "text-2xl md:text-3xl font-bold text-text-primary",
            children: [t("landlord"), " ", t("dashboard")],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
            className: "text-text-muted text-sm",
            children: "Karibu Juma Hassan",
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
            icon: TrendingUp,
            label: t("totalRevenue"),
            value: formatTsh(revenue),
            color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
            icon: Users,
            label: t("activeTenants"),
            value: String(active),
            color: "bg-teal-100 text-primary dark:bg-teal-950/30",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
            icon: DoorOpen,
            label: t("vacantUnits"),
            value: String(vacant),
            color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
            icon: CircleAlert,
            label: t("overduePayments"),
            value: String(overdue),
            color: "bg-red-100 text-red-600 dark:bg-red-900/30",
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
        className: "p-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "flex items-center justify-between mb-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                className: "font-semibold text-text-primary",
                children: t("myProperties"),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                onClick: () => setAddOpen(true),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  t("addProperty"),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
            children: myProps.map((p) =>
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className:
                    "rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                      src: p.image,
                      className: "w-full h-32 object-cover",
                      alt: p.title,
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "p-3",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                          className: "font-medium text-sm text-text-primary truncate",
                          children: p.title,
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                          className: "text-xs text-text-muted",
                          children: p.location,
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "mt-2 flex items-center justify-between",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                              className: "text-sm font-semibold text-primary",
                              children: formatTsh(p.price),
                            }),
                            p.vacant
                              ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, {
                                  color: "amber",
                                  children: "Vacant",
                                })
                              : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, {
                                  color: "green",
                                  children: "Occupied",
                                }),
                          ],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                          className: "mt-3 flex gap-2 border-t border-border pt-3",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                              onClick: () => toast.info("Edit feature coming soon"),
                              type: "button",
                              className:
                                "flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-md bg-bg-section hover:bg-bg-hover text-text-secondary transition",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, {
                                  className: "w-3 h-3",
                                }),
                                " Edit",
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                              onClick: () => {
                                if (confirm("Are you sure you want to delete this listing?")) {
                                  deleteProperty?.(p.id);
                                  toast.error("Property deleted");
                                }
                              },
                              type: "button",
                              className:
                                "flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-md bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 transition",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, {
                                  className: "w-3 h-3",
                                }),
                                " Delete",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                p.id,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
        className: "p-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
            className: "font-semibold text-text-primary mb-4",
            children: t("tenantLedger"),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "overflow-x-auto",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", {
              className: "w-full text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", {
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", {
                    className:
                      "text-left text-xs uppercase text-text-muted border-b border-slate-200 dark:border-slate-700",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                        className: "py-2 pr-3",
                        children: t("tenantName"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                        className: "py-2 pr-3",
                        children: t("unit"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                        className: "py-2 pr-3",
                        children: t("rentCycle"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                        className: "py-2 pr-3",
                        children: t("dueDate"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                        className: "py-2 pr-3",
                        children: t("price"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                        className: "py-2 pr-3",
                        children: t("status"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2" }),
                    ],
                  }),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", {
                  children: myInvoices.map((i) =>
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "tr",
                      {
                        className: "border-b border-border dark:border-border",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3 pr-3 text-text-primary",
                            children: i.tenantName,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3 pr-3 text-text-secondary",
                            children: i.unit,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3 pr-3 text-text-secondary",
                            children: i.cycle,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3 pr-3 text-text-secondary",
                            children: i.dueDate,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3 pr-3 text-text-secondary",
                            children: formatTsh(i.amount),
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3 pr-3",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, {
                              status: i.status,
                            }),
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                            className: "py-3",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                              variant: "outline",
                              className: "!py-1 !text-xs",
                              onClick: () => addInvoice(i.tenantName, i.unit, i.amount),
                              children: t("generateInvoice"),
                            }),
                          }),
                        ],
                      },
                      i.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AddPropertyModal, {
        open: addOpen,
        onClose: () => setAddOpen(false),
        onAdd: (p) => {
          addProperty(p);
          setAddOpen(false);
        },
      }),
    ],
  });
}
function StatusBadge({ status }) {
  const { t } = useApp();
  if (status === "paid")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
      color: "green",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
        t("paid"),
      ],
    });
  if (status === "overdue")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
      color: "red",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
        t("overdue"),
      ],
    });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
    color: "amber",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
      t("pending"),
    ],
  });
}
function AddPropertyModal({ open, onClose, onAdd }) {
  const { t } = useApp();
  const [form, setForm] = reactExports.useState({
    title: "",
    price: 3e5,
    location: "",
    type: "apartment",
    category: "apartments",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, {
    open,
    onClose,
    title: t("addProperty"),
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
      onSubmit: (e) => {
        e.preventDefault();
        onAdd({
          ...form,
          amenities: ["waterAvailable", "subMeter"],
          description: form.title,
          category: form.category,
        });
      },
      className: "space-y-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
              className: "text-xs text-text-muted",
              children: t("title"),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
              required: true,
              value: form.title,
              onChange: (e) => setForm({ ...form, title: e.target.value }),
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "grid grid-cols-2 gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className: "text-xs text-text-muted",
                  children: t("price"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
                  required: true,
                  type: "number",
                  value: form.price,
                  onChange: (e) => setForm({ ...form, price: +e.target.value }),
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className: "text-xs text-text-muted",
                  children: t("propertyType"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, {
                  value: form.type,
                  onChange: (e) => setForm({ ...form, type: e.target.value }),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                      value: "apartment",
                      children: t("apartment"),
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                      value: "room",
                      children: t("room"),
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                      value: "commercial",
                      children: t("commercial"),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
              className: "text-xs text-text-muted",
              children: t("location"),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
              required: true,
              value: form.location,
              onChange: (e) => setForm({ ...form, location: e.target.value }),
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
              className: "text-xs text-text-muted",
              children: "Category",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, {
              value: form.category,
              onChange: (e) => setForm({ ...form, category: e.target.value }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "houses",
                  children: "Houses",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "apartments",
                  children: "Apartments",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "villas",
                  children: "Villas",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "land",
                  children: "Land",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "commercial",
                  children: "Commercial",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "offices",
                  children: "Offices",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", {
                  value: "shops",
                  children: "Shops",
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
              className: "text-xs text-text-muted",
              children: t("imageUrl"),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
              value: form.image,
              onChange: (e) => setForm({ ...form, image: e.target.value }),
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "flex justify-end gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
              variant: "outline",
              type: "button",
              onClick: onClose,
              children: t("cancel"),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", children: t("save") }),
          ],
        }),
      ],
    }),
  });
}
function TenantDashboard() {
  const { t, invoices, properties, currentUser } = useApp();
  const myInvoices = reactExports.useMemo(
    () => invoices.filter((i) => i.tenantId === currentUser?.id),
    [invoices, currentUser],
  );
  const activeProps = reactExports.useMemo(() => {
    const propertyIds = new Set(myInvoices.map((i) => i.propertyId));
    return properties.filter((p) => propertyIds.has(p.id));
  }, [properties, myInvoices]);
  const [payInvoice, setPayInvoice] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-5xl mx-auto px-4 py-8 space-y-8",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", {
            className: "text-2xl md:text-3xl font-bold text-text-primary",
            children: [t("tenant"), " ", t("dashboard")],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
            className: "text-text-muted text-sm",
            children: "Karibu Asha Mwinyi",
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "space-y-4",
        children: activeProps.map((prop) =>
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "overflow-hidden",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "md:flex",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                    src: prop.image,
                    alt: prop.title,
                    className: "md:w-64 h-48 md:h-auto w-full object-cover",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "p-5 flex-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                        className: "text-xs uppercase tracking-wide text-primary font-semibold",
                        children: t("activeTenancy"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                        className: "mt-1 text-xl font-bold text-text-primary",
                        children: prop.title,
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                        className: "text-sm text-text-muted flex items-center gap-1 mt-1",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                          prop.location,
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "mt-4 grid grid-cols-2 gap-4 text-sm",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                className: "text-xs text-text-muted",
                                children: t("landlordContact"),
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                className: "font-medium text-text-primary",
                                children: prop.landlordName,
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                className: "text-text-secondary",
                                children: prop.landlordPhone,
                              }),
                            ],
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                className: "text-xs text-text-muted",
                                children: t("contractDuration"),
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                className: "font-medium text-text-primary",
                                children: "12 months",
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                className: "text-text-secondary",
                                children: "Jan 2026 – Dec 2026",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            },
            prop.id,
          ),
        ),
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
        className: "p-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
            className: "font-semibold text-text-primary mb-4",
            children: t("invoices"),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "space-y-3",
            children: myInvoices.map((i) =>
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className:
                    "flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                          className: "font-medium text-text-primary",
                          children: [i.propertyTitle, " — ", i.unit],
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                          className: "text-xs text-text-muted",
                          children: ["Due ", i.dueDate, " · ", formatTsh(i.amount)],
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: i.status }),
                        i.status !== "paid" &&
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                            onClick: () => setPayInvoice(i),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, {
                                className: "w-5 h-5",
                              }),
                              t("payWithPhone"),
                            ],
                          }),
                      ],
                    }),
                  ],
                },
                i.id,
              ),
            ),
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentModal, {
        invoice: payInvoice,
        onClose: () => setPayInvoice(null),
      }),
    ],
  });
}
function PaymentModal({ invoice, onClose }) {
  const { t, payInvoice } = useApp();
  const [provider, setProvider] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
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
  const submit = (e) => {
    e.preventDefault();
    if (!provider) return setError(t("requiredField"));
    if (!/^0[67]\d{8}$/.test(phone)) return setError(t("invalidPhone"));
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (invoice) payInvoice(invoice.id);
      setLoading(false);
      setSuccess(true);
      setTimeout(close, 1800);
    }, 3e3);
  };
  const providers = [
    { id: "mpesa", name: "M-Pesa", color: "bg-red-500" },
    { id: "airtel", name: "Airtel Money", color: "bg-red-600" },
    { id: "tigo", name: "Tigo Pesa", color: "bg-blue-500" },
    { id: "halopesa", name: "HaloPesa", color: "bg-orange-500" },
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, {
    open: !!invoice,
    onClose: close,
    title: t("payWithPhone"),
    children: success
      ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "text-center py-8 animate-[scaleIn_0.3s_ease-out]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
              className:
                "mx-auto w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, {
                className: "w-12 h-12 text-emerald-600",
              }),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "mt-4 text-lg font-semibold text-text-primary",
              children: t("paymentSuccess"),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "mt-1 text-sm text-text-muted",
              children: invoice && formatTsh(invoice.amount),
            }),
          ],
        })
      : loading
        ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "text-center py-10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, {
                className: "w-12 h-12 text-primary mx-auto animate-spin",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                className: "mt-4 text-text-secondary",
                children: t("waitingPin"),
              }),
            ],
          })
        : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
            onSubmit: submit,
            className: "space-y-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className: "text-sm font-medium text-text-secondary dark:text-text-muted mb-2",
                    children: t("selectProvider"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: providers.map((p) =>
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setProvider(p.id),
                          className: `p-3 rounded-lg border-2 transition flex items-center gap-2 ${provider === p.id ? "border-teal-700 bg-teal-50 dark:bg-teal-950/20" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                              className: `w-8 h-8 rounded-full ${p.color} flex items-center justify-center text-white text-xs font-bold`,
                              children: p.name.charAt(0),
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                              className: "text-sm font-medium text-text-primary",
                              children: p.name,
                            }),
                          ],
                        },
                        p.id,
                      ),
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                    className:
                      "text-sm font-medium text-text-secondary dark:text-text-muted mb-1 block",
                    children: t("enterPhone"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
                    value: phone,
                    onChange: (e) => setPhone(e.target.value),
                    placeholder: "0712345678",
                    inputMode: "numeric",
                    maxLength: 10,
                  }),
                ],
              }),
              error &&
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  className:
                    "p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4" }),
                    error,
                  ],
                }),
              invoice &&
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  className:
                    "p-3 rounded-lg bg-bg-section dark:bg-card flex justify-between text-sm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                      className: "text-text-muted",
                      children: "Amount",
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                      className: "font-semibold text-text-primary",
                      children: formatTsh(invoice.amount),
                    }),
                  ],
                }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "flex justify-end gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                    variant: "outline",
                    type: "button",
                    onClick: close,
                    children: t("cancel"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Button, {
                    type: "submit",
                    children: t("pay"),
                  }),
                ],
              }),
            ],
          }),
  });
}
function AdminDashboard() {
  const { t, properties, invoices, updateProperty, deleteProperty } = useApp();
  const [activeTab, setActiveTab] = reactExports.useState("stats");
  const totalPayments = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-8 space-y-8",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
            className: "text-2xl md:text-3xl font-bold text-text-primary",
            children: t("systemOverview"),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
            className: "text-text-muted text-sm",
            children: t("admin"),
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "flex gap-1 p-1 rounded-xl bg-bg-section w-fit",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
            onClick: () => setActiveTab("stats"),
            type: "button",
            className: `px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "stats" ? "bg-card shadow-sm text-primary" : "text-text-muted hover:text-text-secondary"}`,
            children: "General Stats",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
            onClick: () => setActiveTab("properties"),
            type: "button",
            className: `px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "properties" ? "bg-card shadow-sm text-primary" : "text-text-muted hover:text-text-secondary"}`,
            children: "Manage Properties",
          }),
        ],
      }),
      activeTab === "stats"
        ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
                    icon: Users,
                    label: t("totalUsers"),
                    value: "248",
                    color: "bg-teal-100 text-primary dark:bg-teal-950/30",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
                    icon: Building2,
                    label: t("totalProperties"),
                    value: String(properties.length),
                    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
                    icon: Wallet,
                    label: t("totalPayments"),
                    value: formatTsh(totalPayments),
                    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, {
                    icon: BadgeCheck,
                    label: t("verified"),
                    value: String(properties.filter((p) => p.verified).length),
                    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30",
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                className: "p-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                    className: "font-semibold text-text-primary mb-4",
                    children: t("recentActivity"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", {
                    className: "divide-y divide-slate-200 dark:divide-slate-700",
                    children: invoices.map((i) =>
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "li",
                        {
                          className: "py-3 flex items-center justify-between text-sm",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                  className: "font-medium text-text-primary",
                                  children: i.tenantName,
                                }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                                  className: "text-xs text-text-muted",
                                  children: [i.propertyTitle, " · ", i.unit],
                                }),
                              ],
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                  className: "text-text-secondary",
                                  children: formatTsh(i.amount),
                                }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, {
                                  status: i.status,
                                }),
                              ],
                            }),
                          ],
                        },
                        i.id,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          })
        : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
            className: "p-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                className: "font-semibold text-text-primary mb-4",
                children: "Verification Queue",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                className: "overflow-x-auto",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", {
                  className: "w-full text-sm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", {
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", {
                        className:
                          "text-left text-xs uppercase text-text-muted border-b border-border",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                            className: "py-2 pr-3",
                            children: "Property",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                            className: "py-2 pr-3",
                            children: "Landlord",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                            className: "py-2 pr-3",
                            children: "Status",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("th", {
                            className: "py-2 text-right",
                            children: "Actions",
                          }),
                        ],
                      }),
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", {
                      className: "divide-y divide-border",
                      children: properties.map((p) =>
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "tr",
                          {
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", {
                                className: "py-4 pr-3",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                    className: "font-medium text-text-primary",
                                    children: p.title,
                                  }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                                    className: "text-xs text-text-muted",
                                    children: p.location,
                                  }),
                                ],
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                                className: "py-4 pr-3 text-text-secondary",
                                children: p.landlordName,
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("td", {
                                className: "py-4 pr-3",
                                children: p.verified
                                  ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, {
                                      color: "green",
                                      children: "Verified",
                                    })
                                  : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, {
                                      color: "amber",
                                      children: "Pending",
                                    }),
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", {
                                className: "py-4 text-right flex justify-end gap-2",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                                    onClick: () =>
                                      updateProperty?.(p.id, { verified: !p.verified }),
                                    type: "button",
                                    className: `px-3 py-1.5 rounded-lg text-xs font-semibold border ${p.verified ? "border-amber-200 text-amber-700 bg-amber-50" : "border-emerald-200 text-emerald-700 bg-emerald-50"}`,
                                    children: p.verified ? "Revoke" : "Verify",
                                  }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                                    onClick: () => deleteProperty?.(p.id),
                                    type: "button",
                                    className: "p-1.5 rounded-lg text-red-600 hover:bg-red-50",
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, {
                                      className: "w-4 h-4",
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          },
                          p.id,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
            ],
          }),
    ],
  });
}
function Footer() {
  const { t, setView } = useApp();
  const [email, setEmail] = reactExports.useState("");
  const sections = [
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", {
    className: "relative mt-20 bg-slate-900 text-slate-300 overflow-hidden",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "absolute inset-0 opacity-[0.04]",
        style: {
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        },
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "absolute -top-40 left-1/4 w-96 h-96 rounded-full bg-teal-700/20 blur-3xl",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "relative max-w-7xl mx-auto px-4 py-14",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "grid md:grid-cols-2 lg:grid-cols-5 gap-10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "lg:col-span-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "flex items-center gap-2 font-bold text-xl text-white",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                        className:
                          "w-9 h-9 rounded-xl bg-gradient-to-br from-secondary-sky to-accent flex items-center justify-center",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, {
                          className: "w-4 h-4",
                        }),
                      }),
                      "DalaliMkononi",
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                    className: "mt-4 text-sm max-w-xs",
                    children: [
                      t("footerTagline"),
                      " Tanzania's modern digital property marketplace.",
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
                    onSubmit: (e) => {
                      e.preventDefault();
                      if (email) {
                        toast.success("Subscribed!");
                        setEmail("");
                      }
                    },
                    className: "mt-6 max-w-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                        className: "text-xs font-semibold uppercase tracking-wider text-slate-400",
                        children: "Newsletter",
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "mt-2 flex gap-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            value: email,
                            onChange: (e) => setEmail(e.target.value),
                            type: "email",
                            placeholder: "you@example.com",
                            className:
                              "flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-teal-500",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "submit",
                            className:
                              "px-4 rounded-lg bg-gradient-to-r from-secondary-sky to-accent text-white font-semibold text-sm hover:from-teal-700 hover:to-teal-800 transition",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, {
                              className: "w-4 h-4",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: "mt-5 flex gap-2",
                    children: [
                      { Icon: Phone, label: "WhatsApp" },
                      { Icon: Instagram, label: "Instagram" },
                      { Icon: Linkedin, label: "LinkedIn" },
                    ].map(({ Icon, label }) =>
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: "#",
                          title: label,
                          className:
                            "w-9 h-9 rounded-lg bg-slate-800 hover:bg-teal-700 flex items-center justify-center transition-colors",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, {
                            className: "w-4 h-4",
                          }),
                        },
                        label,
                      ),
                    ),
                  }),
                ],
              }),
              sections.map((s) =>
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", {
                        className: "text-sm font-bold text-white uppercase tracking-wider",
                        children: s.title,
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", {
                        className: "mt-4 space-y-2 text-sm",
                        children: s.links.map((l) =>
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "li",
                            {
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                                type: "button",
                                onClick: () => setView(l.view),
                                className: "text-left hover:text-white transition-colors",
                                children: l.label,
                              }),
                            },
                            l.label,
                          ),
                        ),
                      }),
                    ],
                  },
                  s.title,
                ),
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", {
                    className: "text-sm font-bold text-white uppercase tracking-wider",
                    children: "Account",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", {
                    className: "mt-4 space-y-2 text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("li", {
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => setView("login"),
                          className: "hover:text-white transition-colors",
                          children: "Login",
                        }),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("li", {
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => setView("register"),
                          className: "hover:text-white transition-colors",
                          children: "Register",
                        }),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("li", {
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                          type: "button",
                          onClick: () => setView("dashboard"),
                          className: "hover:text-white transition-colors",
                          children: "My Account",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className:
              "mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-text-muted",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                children: "© 2026 DalaliMkononi. All rights reserved.",
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "flex gap-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "#",
                    className: "hover:text-white",
                    children: "Privacy",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "#",
                    className: "hover:text-white",
                    children: "Terms",
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                    href: "#",
                    className: "hover:text-white",
                    children: "Cookies",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function AgentsPage() {
  const { setView } = useApp();
  const experts = [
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
      rating: 5,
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-12",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Our Agents",
        title: "Meet Tanzania's Trusted Real Estate Experts",
        subtitle:
          "Every agent is verified, vetted and rated by real clients. Connect directly — no broker fees.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
        children: experts.map((e, i) =>
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Reveal,
            {
              delay: i * 50,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                className:
                  "p-5 flex flex-col items-center text-center group hover:-translate-y-1 hover:shadow-xl transition-all duration-300",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: `w-16 h-16 rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} text-white font-bold text-2xl flex items-center justify-center shadow-md ring-2 ring-white dark:ring-slate-800`,
                    "aria-hidden": true,
                    children: e.name.charAt(0),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "mt-3 flex items-center gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                        className: "font-bold text-text-primary",
                        children: e.name,
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, {
                        className: "w-4 h-4 text-teal-500",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className: "text-xs text-text-muted",
                    children: e.role,
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "mt-2 flex items-center gap-3 text-xs text-text-secondary",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                        className: "inline-flex items-center gap-0.5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                          " ",
                          e.city,
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                        className: "inline-flex items-center gap-0.5 text-amber-500 font-semibold",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, {
                            className: "w-3 h-3 fill-current",
                          }),
                          " ",
                          e.rating.toFixed(1),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                    className: "mt-1 text-[11px] text-text-muted",
                    children: [e.deals, " deals closed"],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "mt-4 flex w-full gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", {
                        href: `tel:${e.phone}`,
                        className:
                          "flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-text-secondary hover:bg-bg-hover transition",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, {
                            className: "w-3.5 h-3.5",
                          }),
                          " Call",
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                        onClick: () => setView("contact"),
                        className:
                          "flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90 transition",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, {
                            className: "w-3.5 h-3.5",
                          }),
                          " Message",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            },
            e.name,
          ),
        ),
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className:
          "mt-14 rounded-2xl bg-gradient-to-br from-primary-deep to-secondary-sky p-8 sm:p-10 text-center text-white",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
            className: "text-2xl font-bold",
            children: "Are you a real estate agent?",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
            className: "mt-2 text-white/80 max-w-lg mx-auto",
            children:
              "Join DalaliMkononi and reach thousands of verified buyers and tenants across Tanzania.",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
            type: "button",
            onClick: () => setView("register"),
            className:
              "mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary-deep shadow-soft transition hover:bg-white/90 active:scale-95",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
              " Become an Agent",
            ],
          }),
        ],
      }),
    ],
  });
}
function ContactPage() {
  const [form, setForm] = reactExports.useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = reactExports.useState(false);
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
  const submit = (e) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-12",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Contact",
        title: "Get in touch with our team",
        subtitle: "Questions, feedback or partnership ideas? We'd love to hear from you.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "mt-10 grid lg:grid-cols-5 gap-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "lg:col-span-2 space-y-4",
            children: channels.map((c, i) =>
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Reveal,
                {
                  delay: i * 60,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", {
                    href: c.href,
                    className:
                      "flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:-translate-y-0.5 hover:shadow-md transition-all",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                        className:
                          "w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-300 flex items-center justify-center",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, {
                          className: "w-5 h-5",
                        }),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                            className:
                              "text-xs font-semibold uppercase tracking-wider text-text-muted",
                            children: c.label,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                            className: "font-semibold text-text-primary",
                            children: c.value,
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                c.label,
              ),
            ),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, {
            className: "lg:col-span-3 p-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
              onSubmit: submit,
              className: "space-y-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  className: "grid sm:grid-cols-2 gap-4",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                          className: "text-sm font-medium text-text-secondary",
                          children: "Full name",
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
                          className: "mt-1.5",
                          value: form.name,
                          onChange: (e) => setForm({ ...form, name: e.target.value }),
                          placeholder: "Your name",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                          className: "text-sm font-medium text-text-secondary",
                          children: "Email",
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
                          className: "mt-1.5",
                          type: "email",
                          value: form.email,
                          onChange: (e) => setForm({ ...form, email: e.target.value }),
                          placeholder: "you@example.com",
                        }),
                      ],
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                      className: "text-sm font-medium text-text-secondary",
                      children: "Subject",
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Input, {
                      className: "mt-1.5",
                      value: form.subject,
                      onChange: (e) => setForm({ ...form, subject: e.target.value }),
                      placeholder: "How can we help?",
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                      className: "text-sm font-medium text-text-secondary",
                      children: "Message",
                    }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", {
                      value: form.message,
                      onChange: (e) => setForm({ ...form, message: e.target.value }),
                      placeholder: "Write your message...",
                      rows: 5,
                      className:
                        "mt-1.5 w-full px-3 py-2 rounded-lg bg-bg-section border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none",
                    }),
                  ],
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
                  type: "submit",
                  disabled: sending,
                  className: "w-full",
                  children: [
                    sending
                      ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, {
                          className: "w-4 h-4 animate-spin",
                        })
                      : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                    sending ? "Sending..." : "Send message",
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function PasswordInput({ value, onChange, placeholder, autoComplete }) {
  const [show, setShow] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "relative",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, {
        className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
        type: show ? "text" : "password",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder,
        autoComplete,
        className:
          "w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
        type: "button",
        onClick: () => setShow((s) => !s),
        className:
          "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",
        children: show
          ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" })
          : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" }),
      }),
    ],
  });
}
function IconInput({ icon: Icon, ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "relative",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, {
        className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
        ...rest,
        className: `w-full pl-10 pr-3 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition ${rest.className ?? ""}`,
      }),
    ],
  });
}
function FieldError({ msg }) {
  if (!msg) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
    className:
      "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]",
    children: [/* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }), msg],
  });
}
function LoginPage({ onSwitch }) {
  const { t, login } = useApp();
  const [identifier, setIdentifier] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [remember, setRemember] = reactExports.useState(true);
  const [loading, setLoading] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState("");
  const submit = (e) => {
    e.preventDefault();
    setErr("");
    if (!identifier.trim() || !password) {
      setErr(t("requiredField"));
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = login(identifier, password, remember);
      setLoading(false);
      if (!res.ok) {
        setErr(t(res.error));
        toast.error(t(res.error));
        return;
      }
      toast.success(`${t("welcome")}, ${t(res.role)}!`);
    }, 700);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthLayout, {
    title: t("welcomeBack"),
    subtitle: t("signInSubtitle"),
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "space-y-6 animate-[fadeIn_0.3s_ease-out]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
              className: "text-2xl font-bold text-text-primary",
              children: t("signIn"),
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "mt-1 text-sm text-text-muted",
              children: t("signInSubtitle"),
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
          onSubmit: submit,
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("emailOrPhone"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconInput, {
                  icon: Mail,
                  value: identifier,
                  onChange: (e) => setIdentifier(e.target.value),
                  placeholder: "you@email.com or 07XXXXXXXX",
                  autoComplete: "username",
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("password"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PasswordInput, {
                  value: password,
                  onChange: setPassword,
                  placeholder: "••••••••",
                  autoComplete: "current-password",
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              className: "flex items-center justify-between text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", {
                  className:
                    "flex items-center gap-2 cursor-pointer text-text-secondary dark:text-text-muted",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                      type: "checkbox",
                      checked: remember,
                      onChange: (e) => setRemember(e.target.checked),
                      className: "rounded accent-teal-700",
                    }),
                    t("rememberMe"),
                  ],
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                  type: "button",
                  className: "text-primary hover:underline",
                  children: t("forgotPassword"),
                }),
              ],
            }),
            err &&
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className:
                  "p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4" }),
                  err,
                ],
              }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
              type: "submit",
              disabled: loading,
              className: "w-full !py-2.5",
              children: [
                loading
                  ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, {
                      className: "w-4 h-4 animate-spin",
                    })
                  : /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4" }),
                loading ? "..." : t("signIn"),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "text-center text-sm text-text-muted",
          children: [
            t("noAccount"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
              onClick: onSwitch,
              className: "text-primary hover:underline font-medium",
              children: t("signUp"),
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className:
            "text-xs text-text-muted p-3 rounded-lg bg-bg-section dark:bg-card/50 border border-slate-200 dark:border-slate-700",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              className: "font-semibold mb-1",
              children: "Demo accounts:",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              children: "Tenant: asha@dalali.tz / tenant123",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              children: "Landlord: juma@dalali.tz / landlord123",
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
              children: "Admin: admin@dalali.tz / admin123",
            }),
          ],
        }),
      ],
    }),
  });
}
function RegisterPage({ onSwitch }) {
  const { t, register } = useApp();
  const [form, setForm] = reactExports.useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    role: "tenant",
  });
  const [touched, setTouched] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState("");
  const errors = reactExports.useMemo(() => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = t("requiredField");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t("invalidEmail");
    if (!/^0[67]\d{8}$/.test(form.phone)) e.phone = t("invalidPhone");
    if (form.password.length < 6) e.password = t("passwordTooShort");
    if (form.confirm !== form.password) e.confirm = t("passwordsDontMatch");
    return e;
  }, [form, t]);
  const submit = (e) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, phone: true, password: true, confirm: true });
    if (Object.keys(errors).length) return;
    setErr("");
    setLoading(true);
    setTimeout(() => {
      const res = register({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
      });
      setLoading(false);
      if (!res.ok) {
        setErr(t(res.error));
        toast.error(t(res.error));
        return;
      }
      toast.success(`${t("welcome")}, ${form.fullName}!`);
    }, 700);
  };
  const show = (k) => touched[k] && errors[k];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthLayout, {
    title: t("createAccount"),
    subtitle: t("signUpSubtitle"),
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "space-y-5 animate-[fadeIn_0.3s_ease-out]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
          className: "text-2xl font-bold text-text-primary",
          children: t("createAccount"),
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
          className: "text-sm text-text-muted",
          children: t("signUpSubtitle"),
        }),
        err &&
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className:
              "p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4" }),
              err,
            ],
          }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", {
          onSubmit: submit,
          className: "space-y-3",
          noValidate: true,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("fullName"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconInput, {
                  icon: User,
                  value: form.fullName,
                  onChange: (e) => {
                    setForm({ ...form, fullName: e.target.value });
                    setTouched({ ...touched, fullName: true });
                  },
                  placeholder: "Juma Hassan",
                  autoComplete: "name",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, {
                  msg: show("fullName") ? errors.fullName : void 0,
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("email"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconInput, {
                  icon: Mail,
                  type: "email",
                  value: form.email,
                  onChange: (e) => {
                    setForm({ ...form, email: e.target.value });
                    setTouched({ ...touched, email: true });
                  },
                  placeholder: "you@email.com",
                  autoComplete: "email",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, {
                  msg: show("email") ? errors.email : void 0,
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("phoneNumber"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconInput, {
                  icon: Phone,
                  type: "tel",
                  value: form.phone,
                  onChange: (e) => {
                    setForm({ ...form, phone: e.target.value });
                    setTouched({ ...touched, phone: true });
                  },
                  placeholder: "0712345678",
                  autoComplete: "tel",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, {
                  msg: show("phone") ? errors.phone : void 0,
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("password"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PasswordInput, {
                  value: form.password,
                  onChange: (v) => {
                    setForm({ ...form, password: v });
                    setTouched({ ...touched, password: true });
                  },
                  placeholder: "••••••••",
                  autoComplete: "new-password",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, {
                  msg: show("password") ? errors.password : void 0,
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("confirmPassword"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PasswordInput, {
                  value: form.confirm,
                  onChange: (v) => {
                    setForm({ ...form, confirm: v });
                    setTouched({ ...touched, confirm: true });
                  },
                  placeholder: "••••••••",
                  autoComplete: "new-password",
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, {
                  msg: show("confirm") ? errors.confirm : void 0,
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                  className:
                    "text-sm font-medium text-text-secondary dark:text-text-muted mb-1.5 block",
                  children: t("role"),
                }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className: "grid grid-cols-2 gap-2",
                  children: ["tenant", "landlord"].map((r) =>
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setForm({ ...form, role: r }),
                        className: `p-3 rounded-lg border-2 text-sm font-semibold transition ${form.role === r ? "border-primary bg-bg-section text-primary" : "border-border text-text-muted hover:border-slate-400"}`,
                        children:
                          r === "tenant"
                            ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, {
                                    className: "w-4 h-4 inline mr-1",
                                  }),
                                  t("tenant"),
                                ],
                              })
                            : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, {
                                    className: "w-4 h-4 inline mr-1",
                                  }),
                                  t("landlord"),
                                ],
                              }),
                      },
                      r,
                    ),
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, {
              type: "submit",
              disabled: loading,
              className: "w-full !py-2.5",
              children: [
                loading
                  ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, {
                      className: "w-4 h-4 animate-spin",
                    })
                  : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                loading ? "..." : t("signUp"),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          className: "text-center text-sm text-text-muted",
          children: [
            t("haveAccount"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
              onClick: onSwitch,
              className: "text-primary hover:underline font-medium",
              children: t("signIn"),
            }),
          ],
        }),
      ],
    }),
  });
}
function AuthLayout({ children, title, subtitle }) {
  const { setView } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
    className:
      "min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-bg-section via-background to-bg-section dark:from-slate-950 dark:via-slate-900 dark:to-slate-950",
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "w-full max-w-md",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
          type: "button",
          onClick: () => setView("home"),
          className: "flex items-center gap-2 mx-auto mb-8 text-text-primary font-bold text-lg",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
              className:
                "w-8 h-8 rounded-lg bg-gradient-to-br from-primary-deep to-secondary-sky flex items-center justify-center text-white",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4" }),
            }),
            "DalaliMkononi",
          ],
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, {
          className: "p-6 sm:p-8 shadow-xl",
          children,
        }),
      ],
    }),
  });
}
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
      icon: House,
    },
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-12",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, {
        eyebrow: "Resources",
        title: "Helpful Guides & Tips",
        subtitle: "Expert advice for renters, buyers, landlords and agents in Tanzania.",
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
        children: articles.map((a, i) =>
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Reveal,
            {
              delay: i * 70,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                className:
                  "p-6 h-full hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className:
                      "w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-primary dark:text-secondary-sky flex items-center justify-center",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(a.icon, {
                      className: "w-5 h-5",
                    }),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                    className:
                      "mt-4 font-semibold text-text-primary group-hover:text-primary transition-colors",
                    children: a.title,
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className: "mt-2 text-sm text-text-muted",
                    children: a.desc,
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className:
                      "mt-4 text-xs font-semibold text-primary dark:text-secondary-sky inline-flex items-center gap-1 group-hover:gap-2 transition-all",
                    children: [
                      "Read more ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" }),
                    ],
                  }),
                ],
              }),
            },
            i,
          ),
        ),
      }),
    ],
  });
}
function CategoryPage() {
  const { categoryFilter, properties, t, setView, goBack, openProperty } = useApp();
  const [liked, setLiked] = reactExports.useState({});
  const categoryConfig = {
    houses: {
      label: "Houses",
      icon: House,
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
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "max-w-7xl mx-auto px-4 py-20 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
          className: "text-2xl font-bold text-text-primary",
          children: "Category not found",
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
          onClick: goBack,
          className: "mt-4 text-primary hover:underline inline-flex items-center gap-1",
          type: "button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
            " Back",
          ],
        }),
      ],
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 py-6",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
        type: "button",
        onClick: goBack,
        className: "text-sm text-primary hover:underline flex items-center gap-1 mb-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
          "Back",
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "relative rounded-2xl overflow-hidden h-56 md:h-72 mb-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
            src: config.heroImg,
            alt: config.label,
            className: "w-full h-full object-cover",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className:
              "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent",
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "absolute bottom-0 left-0 right-0 p-6 md:p-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: `w-12 h-12 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center text-white shadow-lg`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(config.icon, {
                      className: "w-6 h-6",
                    }),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
                        className: "text-2xl md:text-4xl font-extrabold text-white",
                        children: config.label,
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                        className: "mt-1 text-white/80 text-sm md:text-base",
                        children: config.desc,
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                className: "mt-3 text-white/60 text-sm",
                children: [
                  filtered.length,
                  " ",
                  filtered.length === 1 ? "property" : "properties",
                  " found",
                ],
              }),
            ],
          }),
        ],
      }),
      filtered.length > 0
        ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
            children: filtered.map((p, i) =>
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Reveal,
                {
                  delay: i * 80,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, {
                    className:
                      "overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-2xl transition-all duration-500",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className:
                          "relative aspect-[4/3] overflow-hidden bg-bg-section dark:bg-card",
                        onClick: () => openProperty(p.id),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
                            src: p.image,
                            alt: p.title,
                            className:
                              "w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                            className:
                              "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
                          }),
                          p.verified &&
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                              className: "absolute top-3 left-3",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, {
                                color: "green",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, {
                                    className: "w-3 h-3",
                                  }),
                                  t("verified"),
                                ],
                              }),
                            }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "button",
                            onClick: (e) => {
                              e.stopPropagation();
                              setLiked((l) => ({ ...l, [p.id]: !l[p.id] }));
                            },
                            className:
                              "absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur hover:scale-110 transition-transform shadow-lg",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, {
                              className: `w-4 h-4 ${liked[p.id] ? "fill-amber-500 text-amber-500" : "text-text-secondary dark:text-text-muted"}`,
                            }),
                          }),
                          p.images &&
                            p.images.length > 1 &&
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                              className:
                                "absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur text-white text-[10px] font-medium flex items-center gap-1",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", {
                                  className: "w-3 h-3",
                                  fill: "none",
                                  viewBox: "0 0 24 24",
                                  stroke: "currentColor",
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("rect", {
                                      x: "3",
                                      y: "3",
                                      width: "18",
                                      height: "18",
                                      rx: "2",
                                      strokeWidth: "2",
                                    }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", {
                                      cx: "8.5",
                                      cy: "8.5",
                                      r: "1.5",
                                    }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", {
                                      d: "m21 15-5-5L5 21",
                                      strokeWidth: "2",
                                    }),
                                  ],
                                }),
                                p.images.length,
                                " photos",
                              ],
                            }),
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "p-5",
                        onClick: () => openProperty(p.id),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", {
                            className:
                              "font-bold text-text-primary group-hover:text-primary transition-colors",
                            children: p.title,
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                            className: "mt-1 text-sm text-text-muted flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, {
                                className: "w-3 h-3",
                              }),
                              p.location,
                            ],
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                            className: "mt-3 flex items-center gap-3 text-xs text-text-muted",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                                className: "flex items-center gap-1",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bed, {
                                    className: "w-3.5 h-3.5",
                                  }),
                                  " 2-4 beds",
                                ],
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                                className: "flex items-center gap-1",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bath, {
                                    className: "w-3.5 h-3.5",
                                  }),
                                  " 1-3 baths",
                                ],
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                                className: "flex items-center gap-1",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, {
                                    className: "w-3.5 h-3.5",
                                  }),
                                  " Varies",
                                ],
                              }),
                            ],
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                            className: "mt-3 flex flex-wrap gap-1",
                            children: p.amenities
                              .slice(0, 3)
                              .map((a) =>
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Badge,
                                  { color: "indigo", children: t(a) },
                                  a,
                                ),
                              ),
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                            className:
                              "mt-4 flex items-end justify-between border-t border-border dark:border-border pt-4",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                    className:
                                      "text-xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent",
                                    children: formatTsh(p.price),
                                  }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                                    className: "text-xs text-text-muted ml-1",
                                    children: t("perMonth"),
                                  }),
                                ],
                              }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", {
                                className:
                                  "text-xs font-semibold text-primary dark:text-secondary-sky group-hover:translate-x-1 transition-transform inline-flex items-center gap-1",
                                children: [
                                  "View ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, {
                                    className: "w-3 h-3",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                p.id,
              ),
            ),
          })
        : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "text-center py-16",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                className:
                  "w-20 h-20 mx-auto rounded-full bg-bg-section dark:bg-card flex items-center justify-center",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, {
                  className: "w-8 h-8 text-text-muted",
                }),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", {
                className: "mt-4 text-lg font-semibold text-text-primary",
                children: ["No ", config.label.toLowerCase(), " available"],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                className: "mt-1 text-text-muted text-sm max-w-md mx-auto",
                children: [
                  "We don't have any ",
                  config.label.toLowerCase(),
                  " listings at the moment. Check back soon or browse other categories.",
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                onClick: goBack,
                className:
                  "mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 transition",
                type: "button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                  " Browse All Properties",
                ],
              }),
            ],
          }),
    ],
  });
}
function ShellInner() {
  const { view, setView } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "min-h-screen bg-background flex flex-col",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", {
        className: "flex-1",
        children: [
          view === "home" && /* @__PURE__ */ jsxRuntimeExports.jsx(Landing, {}),
          view === "properties" && /* @__PURE__ */ jsxRuntimeExports.jsx(PropertiesPage, {}),
          view === "property" && /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyDetails, {}),
          view === "agents" && /* @__PURE__ */ jsxRuntimeExports.jsx(AgentsPage, {}),
          view === "resources" && /* @__PURE__ */ jsxRuntimeExports.jsx(ResourcesPage, {}),
          view === "contact" && /* @__PURE__ */ jsxRuntimeExports.jsx(ContactPage, {}),
          view === "category" && /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryPage, {}),
          view === "dashboard" && /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, {}),
          view === "login" &&
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPage, {
              onSwitch: () => setView("register"),
            }),
          view === "register" &&
            /* @__PURE__ */ jsxRuntimeExports.jsx(RegisterPage, {
              onSwitch: () => setView("login"),
            }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-center", richColors: true }),
    ],
  });
}
function DalaliApp() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppProvider, {
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShellInner, {}),
  });
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DalaliApp, {});
}
export { Index as component };
