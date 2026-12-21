import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { T as Toaster, t as toast } from "../_libs/sonner.mjs";
import { A as AppProvider, u as useApp } from "./app-context-HK7w-5uM.mjs";
import {
  H as House,
  h as BadgeCheck,
  p as Smartphone,
  j as Shield,
  Y as Wallet,
  q as Mail,
  a4 as Lock,
  a5 as EyeOff,
  a6 as Eye,
  J as CircleAlert,
  r as LoaderCircle,
  c as LogIn,
} from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
function LoginRoute() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppProvider, {
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPage, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-right", richColors: true }),
    ],
  });
}
function LoginPage() {
  const { t, login } = useApp();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [remember, setRemember] = reactExports.useState(true);
  const [loading, setLoading] = reactExports.useState(false);
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState("");
  const submit = (e) => {
    e.preventDefault();
    setErr("");
    if (!identifier.trim() || !password) {
      setErr(t("requiredField"));
      toast.error(t("requiredField"));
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
      void navigate({
        to: "/",
      });
    }, 700);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: "min-h-[calc(100vh-4rem)] grid lg:grid-cols-2",
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className:
          "hidden lg:flex relative bg-gradient-to-br from-primary-deep via-teal-900 to-teal-900 text-white p-12 flex-col justify-between overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            },
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
            className: "relative",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, {
              to: "/",
              className:
                "flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                  className:
                    "w-9 h-9 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-5 h-5" }),
                }),
                "DalaliMkononi",
              ],
            }),
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "relative space-y-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", {
                className: "text-4xl font-bold leading-tight",
                children: t("welcomeBack"),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                className: "text-teal-100 text-lg",
                children: t("signInSubtitle"),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                className: "grid grid-cols-2 gap-3 mt-8 max-w-md",
                children: [
                  {
                    icon: BadgeCheck,
                    label: t("verified"),
                  },
                  {
                    icon: Smartphone,
                    label: t("directPayments"),
                  },
                  {
                    icon: Shield,
                    label: "Secure",
                  },
                  {
                    icon: Wallet,
                    label: t("noHiddenFees"),
                  },
                ].map((f, i) =>
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 p-3 rounded-lg bg-white/10 backdrop-blur",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, {
                          className: "w-5 h-5 flex-shrink-0",
                        }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                          className: "text-sm",
                          children: f.label,
                        }),
                      ],
                    },
                    i,
                  ),
                ),
              }),
            ],
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
            className: "relative text-xs text-teal-200",
            children: "© 2026 DalaliMkononi",
          }),
        ],
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "flex items-center justify-center p-6 sm:p-12 bg-bg-main",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
          className: "w-full max-w-md",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
            className: "space-y-6 animate-[fadeIn_0.3s_ease-out]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
                    className: "text-2xl font-bold text-text-primary dark:text-text-primary",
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
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("emailOrPhone"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: identifier,
                            onChange: (e) => setIdentifier(e.target.value),
                            placeholder: "you@email.com or 0712345678",
                            autoComplete: "username",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("password"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: showPassword ? "text" : "password",
                            value: password,
                            onChange: (e) => setPassword(e.target.value),
                            placeholder: "••••••••",
                            autoComplete: "current-password",
                            className:
                              "w-full pl-10 pr-10 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "button",
                            onClick: () => setShowPassword((s) => !s),
                            "aria-label": showPassword ? "Hide password" : "Show password",
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-text-muted",
                            children: showPassword
                              ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, {
                                  className: "w-4 h-4",
                                })
                              : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, {
                                  className: "w-4 h-4",
                                }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    className: "flex items-center justify-between text-sm",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", {
                        className:
                          "flex items-center gap-2 cursor-pointer text-text-secondary dark:text-text-secondary",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: "checkbox",
                            checked: remember,
                            onChange: (e) => setRemember(e.target.checked),
                            className: "rounded accent-primary-deep",
                          }),
                          t("rememberMe"),
                        ],
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "text-primary-deep hover:underline",
                        children: t("forgotPassword"),
                      }),
                    ],
                  }),
                  err
                    ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className:
                          "p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, {
                            className: "w-4 h-4",
                          }),
                          err,
                        ],
                      })
                    : null,
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("button", {
                    type: "submit",
                    disabled: loading,
                    className:
                      "w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-primary-deep hover:bg-primary-deep/80 text-white shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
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
                className: "text-center text-sm text-text-secondary dark:text-text-muted",
                children: [
                  t("noAccount"),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
                    to: "/auth/register",
                    className: "text-primary-deep hover:underline font-medium",
                    children: t("signUp"),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className:
                  "text-xs text-text-muted p-3 rounded-lg bg-bg-section dark:bg-card/50 border border-border dark:border-border",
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
        }),
      }),
    ],
  });
}
export { LoginRoute as component };
