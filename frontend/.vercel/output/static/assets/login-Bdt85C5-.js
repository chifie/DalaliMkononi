import { j as e, u as N, r, L as p } from "./index-ahIA1Ftg.js";
import {
  A as w,
  T as k,
  u as S,
  H as C,
  B as L,
  a as I,
  S as P,
  W as A,
  M as E,
  b as M,
  E as z,
  d as D,
  C as H,
  L as T,
  t as c,
} from "./app-context-D7ovSbVz.js";
import { L as _ } from "./log-in-U-5MCCJP.js";
function O() {
  return e.jsxs(w, {
    children: [e.jsx(B, {}), e.jsx(k, { position: "top-right", richColors: !0 })],
  });
}
function B() {
  const { t, login: h } = S(),
    b = N(),
    [l, g] = r.useState(""),
    [i, j] = r.useState(""),
    [x, f] = r.useState(!0),
    [d, m] = r.useState(!1),
    [n, y] = r.useState(!1),
    [u, o] = r.useState(""),
    v = (s) => {
      if ((s.preventDefault(), o(""), !l.trim() || !i)) {
        (o(t("requiredField")), c.error(t("requiredField")));
        return;
      }
      (m(!0),
        setTimeout(() => {
          const a = h(l, i, x);
          if ((m(!1), !a.ok)) {
            (o(t(a.error)), c.error(t(a.error)));
            return;
          }
          (c.success(`${t("welcome")}, ${t(a.role)}!`), b({ to: "/" }));
        }, 700));
    };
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
            children: e.jsxs(p, {
              to: "/",
              className:
                "flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity",
              children: [
                e.jsx("div", {
                  className:
                    "w-9 h-9 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center",
                  children: e.jsx(C, { className: "w-5 h-5" }),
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
                children: t("welcomeBack"),
              }),
              e.jsx("p", { className: "text-teal-100 text-lg", children: t("signInSubtitle") }),
              e.jsx("div", {
                className: "grid grid-cols-2 gap-3 mt-8 max-w-md",
                children: [
                  { icon: L, label: t("verified") },
                  { icon: I, label: t("directPayments") },
                  { icon: P, label: "Secure" },
                  { icon: A, label: t("noHiddenFees") },
                ].map((s, a) =>
                  e.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 p-3 rounded-lg bg-white/10 backdrop-blur",
                      children: [
                        e.jsx(s.icon, { className: "w-5 h-5 flex-shrink-0" }),
                        e.jsx("span", { className: "text-sm", children: s.label }),
                      ],
                    },
                    a,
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
            className: "space-y-6 animate-[fadeIn_0.3s_ease-out]",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("h1", {
                    className: "text-2xl font-bold text-text-primary dark:text-text-primary",
                    children: t("signIn"),
                  }),
                  e.jsx("p", {
                    className: "mt-1 text-sm text-text-muted",
                    children: t("signInSubtitle"),
                  }),
                ],
              }),
              e.jsxs("form", {
                onSubmit: v,
                className: "space-y-4",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("emailOrPhone"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(E, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: "text",
                            value: l,
                            onChange: (s) => g(s.target.value),
                            placeholder: "you@email.com or 0712345678",
                            autoComplete: "username",
                            className:
                              "w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block",
                        children: t("password"),
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(M, {
                            className:
                              "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted",
                          }),
                          e.jsx("input", {
                            type: n ? "text" : "password",
                            value: i,
                            onChange: (s) => j(s.target.value),
                            placeholder: "••••••••",
                            autoComplete: "current-password",
                            className:
                              "w-full pl-10 pr-10 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition",
                          }),
                          e.jsx("button", {
                            type: "button",
                            onClick: () => y((s) => !s),
                            "aria-label": n ? "Hide password" : "Show password",
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-text-muted",
                            children: n
                              ? e.jsx(z, { className: "w-4 h-4" })
                              : e.jsx(D, { className: "w-4 h-4" }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center justify-between text-sm",
                    children: [
                      e.jsxs("label", {
                        className:
                          "flex items-center gap-2 cursor-pointer text-text-secondary dark:text-text-secondary",
                        children: [
                          e.jsx("input", {
                            type: "checkbox",
                            checked: x,
                            onChange: (s) => f(s.target.checked),
                            className: "rounded accent-primary-deep",
                          }),
                          t("rememberMe"),
                        ],
                      }),
                      e.jsx("button", {
                        type: "button",
                        className: "text-primary-deep hover:underline",
                        children: t("forgotPassword"),
                      }),
                    ],
                  }),
                  u
                    ? e.jsxs("div", {
                        className:
                          "p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]",
                        children: [e.jsx(H, { className: "w-4 h-4" }), u],
                      })
                    : null,
                  e.jsxs("button", {
                    type: "submit",
                    disabled: d,
                    className:
                      "w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-primary-deep hover:bg-primary-deep/80 text-white shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                    children: [
                      d
                        ? e.jsx(T, { className: "w-4 h-4 animate-spin" })
                        : e.jsx(_, { className: "w-4 h-4" }),
                      d ? "..." : t("signIn"),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "text-center text-sm text-text-secondary dark:text-text-muted",
                children: [
                  t("noAccount"),
                  " ",
                  e.jsx(p, {
                    to: "/auth/register",
                    className: "text-primary-deep hover:underline font-medium",
                    children: t("signUp"),
                  }),
                ],
              }),
              e.jsxs("div", {
                className:
                  "text-xs text-text-muted p-3 rounded-lg bg-bg-section dark:bg-card/50 border border-border dark:border-border",
                children: [
                  e.jsx("p", { className: "font-semibold mb-1", children: "Demo accounts:" }),
                  e.jsx("p", { children: "Tenant: asha@dalali.tz / tenant123" }),
                  e.jsx("p", { children: "Landlord: juma@dalali.tz / landlord123" }),
                  e.jsx("p", { children: "Admin: admin@dalali.tz / admin123" }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
export { O as component };
