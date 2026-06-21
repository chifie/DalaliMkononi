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
  K as User,
  B as Building2,
  J as CircleAlert,
  q as Mail,
  P as Phone,
  a4 as Lock,
  a5 as EyeOff,
  a6 as Eye,
  r as LoaderCircle,
  d as UserPlus,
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
function RegisterRoute() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppProvider, {
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(RegisterPage, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-right", richColors: true }),
    ],
  });
}
function RegisterPage() {
  const { t, register } = useApp();
  const navigate = useNavigate();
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
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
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
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirm: true,
    });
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
      void navigate({
        to: "/",
      });
    }, 700);
  };
  const show = (k) => touched[k] && errors[k];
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
                children: t("createAccount"),
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                className: "text-teal-100 text-lg",
                children: t("signUpSubtitle"),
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
            className: "space-y-5 animate-[fadeIn_0.3s_ease-out]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", {
                    className: "text-2xl font-bold text-text-primary dark:text-text-primary",
                    children: t("createAccount"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className: "mt-1 text-sm text-text-muted",
                    children: t("signUpSubtitle"),
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                    className:
                      "text-sm font-medium text-text-secondary dark:text-text-secondary mb-2",
                    children: t("chooseRole"),
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
                    className: "grid grid-cols-2 gap-3",
                    children: [
                      {
                        role: "tenant",
                        icon: User,
                        desc: t("tenantRoleDesc"),
                      },
                      {
                        role: "landlord",
                        icon: Building2,
                        desc: t("landlordRoleDesc"),
                      },
                    ].map((r) =>
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () =>
                            setForm({
                              ...form,
                              role: r.role,
                            }),
                          className: `p-4 rounded-xl border-2 text-left transition-all ${form.role === r.role ? "border-primary-deep bg-bg-section dark:bg-primary-deep/10 shadow-sm" : "border-border dark:border-border hover:border-secondary-sky"}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(r.icon, {
                              className: `w-6 h-6 ${form.role === r.role ? "text-primary-deep" : "text-text-muted"}`,
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                              className:
                                "mt-2 font-semibold text-sm text-text-primary dark:text-text-primary",
                              children: t(r.role),
                            }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", {
                              className: "text-xs text-text-muted mt-0.5",
                              children: r.desc,
                            }),
                          ],
                        },
                        r.role,
                      ),
                    ),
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
                        children: t("fullName"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(User, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: form.fullName,
                            onChange: (e) =>
                              setForm({
                                ...form,
                                fullName: e.target.value,
                              }),
                            onBlur: () =>
                              setTouched({
                                ...touched,
                                fullName: true,
                              }),
                            placeholder: "Juma Hassan",
                            autoComplete: "name",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                      show("fullName")
                        ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, {
                                className: "w-3 h-3",
                              }),
                              errors.fullName,
                            ],
                          })
                        : null,
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("email"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: "email",
                            value: form.email,
                            onChange: (e) =>
                              setForm({
                                ...form,
                                email: e.target.value,
                              }),
                            onBlur: () =>
                              setTouched({
                                ...touched,
                                email: true,
                              }),
                            placeholder: "you@email.com",
                            autoComplete: "email",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                      show("email")
                        ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, {
                                className: "w-3 h-3",
                              }),
                              errors.email,
                            ],
                          })
                        : null,
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("yourPhone"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: "tel",
                            inputMode: "numeric",
                            maxLength: 10,
                            value: form.phone,
                            onChange: (e) =>
                              setForm({
                                ...form,
                                phone: e.target.value,
                              }),
                            onBlur: () =>
                              setTouched({
                                ...touched,
                                phone: true,
                              }),
                            placeholder: "0712345678",
                            autoComplete: "tel",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                      show("phone")
                        ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, {
                                className: "w-3 h-3",
                              }),
                              errors.phone,
                            ],
                          })
                        : null,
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
                            value: form.password,
                            onChange: (e) =>
                              setForm({
                                ...form,
                                password: e.target.value,
                              }),
                            onBlur: () =>
                              setTouched({
                                ...touched,
                                password: true,
                              }),
                            placeholder: "••••••••",
                            autoComplete: "new-password",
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
                      show("password")
                        ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, {
                                className: "w-3 h-3",
                              }),
                              errors.password,
                            ],
                          })
                        : null,
                    ],
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("confirmPassword"),
                      }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                        className: "relative",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
                            type: showConfirm ? "text" : "password",
                            value: form.confirm,
                            onChange: (e) =>
                              setForm({
                                ...form,
                                confirm: e.target.value,
                              }),
                            onBlur: () =>
                              setTouched({
                                ...touched,
                                confirm: true,
                              }),
                            placeholder: "••••••••",
                            autoComplete: "new-password",
                            className:
                              "w-full pl-10 pr-10 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("button", {
                            type: "button",
                            onClick: () => setShowConfirm((s) => !s),
                            "aria-label": showConfirm
                              ? "Hide password confirmation"
                              : "Show password confirmation",
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-text-muted",
                            children: showConfirm
                              ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, {
                                  className: "w-4 h-4",
                                })
                              : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, {
                                  className: "w-4 h-4",
                                }),
                          }),
                        ],
                      }),
                      show("confirm")
                        ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, {
                                className: "w-3 h-3",
                              }),
                              errors.confirm,
                            ],
                          })
                        : null,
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
                        : /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4" }),
                      loading ? "..." : t("signUp"),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
                className: "text-center text-sm text-text-secondary dark:text-text-muted",
                children: [
                  t("haveAccount"),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
                    to: "/auth/login",
                    className: "text-primary-deep hover:underline font-medium",
                    children: t("signIn"),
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
export { RegisterRoute as component };
