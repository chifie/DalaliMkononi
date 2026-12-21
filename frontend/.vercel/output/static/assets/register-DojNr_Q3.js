import { j as e, u as A, r as l, L as g } from "./index-ahIA1Ftg.js";
import {
  A as E,
  T as L,
  u as M,
  H as R,
  B as D,
  a as H,
  S as U,
  W as $,
  C as n,
  M as T,
  b as j,
  E as N,
  d as y,
  L as I,
  t as w,
} from "./app-context-D7ovSbVz.js";
import { a as v, B as _, P as F, U as O } from "./user-CIS4XoLb.js";
function G() {
  return e.jsxs(E, {
    children: [e.jsx(W, {}), e.jsx(L, { position: "top-right", richColors: !0 })],
  });
}
function W() {
  const { t: s, register: k } = M(),
    C = A(),
    [a, o] = l.useState({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirm: "",
      role: "tenant",
    }),
    [d, i] = l.useState({}),
    [x, h] = l.useState(!1),
    [u, S] = l.useState(!1),
    [p, P] = l.useState(!1),
    [b, f] = l.useState(""),
    r = l.useMemo(() => {
      const t = {};
      return (
        a.fullName.trim() || (t.fullName = s("requiredField")),
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email) || (t.email = s("invalidEmail")),
        /^0[67]\d{8}$/.test(a.phone) || (t.phone = s("invalidPhone")),
        a.password.length < 6 && (t.password = s("passwordTooShort")),
        a.confirm !== a.password && (t.confirm = s("passwordsDontMatch")),
        t
      );
    }, [a, s]),
    B = (t) => {
      (t.preventDefault(),
        i({ fullName: !0, email: !0, phone: !0, password: !0, confirm: !0 }),
        !Object.keys(r).length &&
          (f(""),
          h(!0),
          setTimeout(() => {
            const m = k({
              fullName: a.fullName,
              email: a.email,
              phone: a.phone,
              password: a.password,
              role: a.role,
            });
            if ((h(!1), !m.ok)) {
              (f(s(m.error)), w.error(s(m.error)));
              return;
            }
            (w.success(`${s("welcome")}, ${a.fullName}!`), C({ to: "/" }));
          }, 700)));
    },
    c = (t) => d[t] && r[t];
  return e.jsxs("div", {
    className: "min-h-[calc(100vh-4rem)] grid lg:grid-cols-2",
    children: [
      e.jsxs("div", {
        className:
          "hidden lg:flex relative bg-gradient-to-br from-primary-deep via-teal-900 to-teal-900 text-white p-12 flex-col justify-between overflow-hidden",
        children: [
          e.jsx("div", {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            },
          }),
          e.jsx("div", {
            className: "relative",
            children: e.jsxs(g, {
              to: "/",
              className:
                "flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity",
              children: [
                e.jsx("div", {
                  className:
                    "w-9 h-9 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center",
                  children: e.jsx(R, { className: "w-5 h-5" }),
                }),
                "DalaliMkononi",
              ],
            }),
          }),
          e.jsxs("div", {
            className: "relative space-y-4",
            children: [
              e.jsx("h2", {
                className: "text-4xl font-bold leading-tight",
                children: s("createAccount"),
              }),
              e.jsx("p", { className: "text-teal-100 text-lg", children: s("signUpSubtitle") }),
              e.jsx("div", {
                className: "grid grid-cols-2 gap-3 mt-8 max-w-md",
                children: [
                  { icon: D, label: s("verified") },
                  { icon: H, label: s("directPayments") },
                  { icon: U, label: "Secure" },
                  { icon: $, label: s("noHiddenFees") },
                ].map((t, m) =>
                  e.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 p-3 rounded-lg bg-white/10 backdrop-blur",
                      children: [
                        e.jsx(t.icon, { className: "w-5 h-5 flex-shrink-0" }),
                        e.jsx("span", { className: "text-sm", children: t.label }),
                      ],
                    },
                    m,
                  ),
                ),
              }),
            ],
          }),
          e.jsx("p", {
            className: "relative text-xs text-teal-200",
            children: "© 2026 DalaliMkononi",
          }),
        ],
      }),
      e.jsx("div", {
        className: "flex items-center justify-center p-6 sm:p-12 bg-bg-main",
        children: e.jsx("div", {
          className: "w-full max-w-md",
          children: e.jsxs("div", {
            className: "space-y-5 animate-[fadeIn_0.3s_ease-out]",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("h1", {
                    className: "text-2xl font-bold text-text-primary dark:text-text-primary",
                    children: s("createAccount"),
                  }),
                  e.jsx("p", {
                    className: "mt-1 text-sm text-text-muted",
                    children: s("signUpSubtitle"),
                  }),
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("p", {
                    className:
                      "text-sm font-medium text-text-secondary dark:text-text-secondary mb-2",
                    children: s("chooseRole"),
                  }),
                  e.jsx("div", {
                    className: "grid grid-cols-2 gap-3",
                    children: [
                      { role: "tenant", icon: v, desc: s("tenantRoleDesc") },
                      { role: "landlord", icon: _, desc: s("landlordRoleDesc") },
                    ].map((t) =>
                      e.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => o({ ...a, role: t.role }),
                          className: `p-4 rounded-xl border-2 text-left transition-all ${a.role === t.role ? "border-primary-deep bg-bg-section dark:bg-primary-deep/10 shadow-sm" : "border-border dark:border-border hover:border-secondary-sky"}`,
                          children: [
                            e.jsx(t.icon, {
                              className: `w-6 h-6 ${a.role === t.role ? "text-primary-deep" : "text-text-muted"}`,
                            }),
                            e.jsx("p", {
                              className:
                                "mt-2 font-semibold text-sm text-text-primary dark:text-text-primary",
                              children: s(t.role),
                            }),
                            e.jsx("p", {
                              className: "text-xs text-text-muted mt-0.5",
                              children: t.desc,
                            }),
                          ],
                        },
                        t.role,
                      ),
                    ),
                  }),
                ],
              }),
              e.jsxs("form", {
                onSubmit: B,
                className: "space-y-4",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: s("fullName"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(v, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: "text",
                            value: a.fullName,
                            onChange: (t) => o({ ...a, fullName: t.target.value }),
                            onBlur: () => i({ ...d, fullName: !0 }),
                            placeholder: "Juma Hassan",
                            autoComplete: "name",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                      c("fullName")
                        ? e.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [e.jsx(n, { className: "w-3 h-3" }), r.fullName],
                          })
                        : null,
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: s("email"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(T, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: "email",
                            value: a.email,
                            onChange: (t) => o({ ...a, email: t.target.value }),
                            onBlur: () => i({ ...d, email: !0 }),
                            placeholder: "you@email.com",
                            autoComplete: "email",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                      c("email")
                        ? e.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [e.jsx(n, { className: "w-3 h-3" }), r.email],
                          })
                        : null,
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: s("yourPhone"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(F, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: "tel",
                            inputMode: "numeric",
                            maxLength: 10,
                            value: a.phone,
                            onChange: (t) => o({ ...a, phone: t.target.value }),
                            onBlur: () => i({ ...d, phone: !0 }),
                            placeholder: "0712345678",
                            autoComplete: "tel",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                      c("phone")
                        ? e.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [e.jsx(n, { className: "w-3 h-3" }), r.phone],
                          })
                        : null,
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: s("password"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(j, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: u ? "text" : "password",
                            value: a.password,
                            onChange: (t) => o({ ...a, password: t.target.value }),
                            onBlur: () => i({ ...d, password: !0 }),
                            placeholder: "••••••••",
                            autoComplete: "new-password",
                            className:
                              "w-full pl-10 pr-10 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                          e.jsx("button", {
                            type: "button",
                            onClick: () => S((t) => !t),
                            "aria-label": u ? "Hide password" : "Show password",
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-text-muted",
                            children: u
                              ? e.jsx(N, { className: "w-4 h-4" })
                              : e.jsx(y, { className: "w-4 h-4" }),
                          }),
                        ],
                      }),
                      c("password")
                        ? e.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [e.jsx(n, { className: "w-3 h-3" }), r.password],
                          })
                        : null,
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: s("confirmPassword"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(j, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: p ? "text" : "password",
                            value: a.confirm,
                            onChange: (t) => o({ ...a, confirm: t.target.value }),
                            onBlur: () => i({ ...d, confirm: !0 }),
                            placeholder: "••••••••",
                            autoComplete: "new-password",
                            className:
                              "w-full pl-10 pr-10 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                          e.jsx("button", {
                            type: "button",
                            onClick: () => P((t) => !t),
                            "aria-label": p
                              ? "Hide password confirmation"
                              : "Show password confirmation",
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-text-muted",
                            children: p
                              ? e.jsx(N, { className: "w-4 h-4" })
                              : e.jsx(y, { className: "w-4 h-4" }),
                          }),
                        ],
                      }),
                      c("confirm")
                        ? e.jsxs("p", {
                            className:
                              "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1",
                            children: [e.jsx(n, { className: "w-3 h-3" }), r.confirm],
                          })
                        : null,
                    ],
                  }),
                  b
                    ? e.jsxs("div", {
                        className:
                          "p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]",
                        children: [e.jsx(n, { className: "w-4 h-4" }), b],
                      })
                    : null,
                  e.jsxs("button", {
                    type: "submit",
                    disabled: x,
                    className:
                      "w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-primary-deep hover:bg-primary-deep/80 text-white shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                    children: [
                      x
                        ? e.jsx(I, { className: "w-4 h-4 animate-spin" })
                        : e.jsx(O, { className: "w-4 h-4" }),
                      x ? "..." : s("signUp"),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "text-center text-sm text-text-secondary dark:text-text-muted",
                children: [
                  s("haveAccount"),
                  " ",
                  e.jsx(g, {
                    to: "/auth/login",
                    className: "text-primary-deep hover:underline font-medium",
                    children: s("signIn"),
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
export { G as component };
