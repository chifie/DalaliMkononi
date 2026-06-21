import { R as o, a as Ze, r as b, j as Ge } from "./index-ahIA1Ftg.js";
function Qe(n) {
  if (typeof document > "u") return;
  let a = document.head || document.getElementsByTagName("head")[0],
    t = document.createElement("style");
  ((t.type = "text/css"),
    a.appendChild(t),
    t.styleSheet ? (t.styleSheet.cssText = n) : t.appendChild(document.createTextNode(n)));
}
const et = (n) => {
    switch (n) {
      case "success":
        return ot;
      case "info":
        return nt;
      case "warning":
        return st;
      case "error":
        return it;
      default:
        return null;
    }
  },
  tt = Array(12).fill(0),
  at = ({ visible: n, className: a }) =>
    o.createElement(
      "div",
      { className: ["sonner-loading-wrapper", a].filter(Boolean).join(" "), "data-visible": n },
      o.createElement(
        "div",
        { className: "sonner-spinner" },
        tt.map((t, s) =>
          o.createElement("div", { className: "sonner-loading-bar", key: `spinner-bar-${s}` }),
        ),
      ),
    ),
  ot = o.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    o.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    }),
  ),
  st = o.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    o.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    }),
  ),
  nt = o.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    o.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    }),
  ),
  it = o.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    o.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    }),
  ),
  rt = o.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    o.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    o.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  ),
  lt = () => {
    const [n, a] = o.useState(document.hidden);
    return (
      o.useEffect(() => {
        const t = () => {
          a(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", t),
          () => window.removeEventListener("visibilitychange", t)
        );
      }, []),
      n
    );
  };
let Se = 1;
class dt {
  constructor() {
    ((this.subscribe = (a) => (
      this.subscribers.push(a),
      () => {
        const t = this.subscribers.indexOf(a);
        this.subscribers.splice(t, 1);
      }
    )),
      (this.publish = (a) => {
        this.subscribers.forEach((t) => t(a));
      }),
      (this.addToast = (a) => {
        (this.publish(a), (this.toasts = [...this.toasts, a]));
      }),
      (this.create = (a) => {
        var t;
        const { message: s, ...T } = a,
          d =
            typeof a?.id == "number" || ((t = a.id) == null ? void 0 : t.length) > 0 ? a.id : Se++,
          f = this.toasts.find((p) => p.id === d),
          x = a.dismissible === void 0 ? !0 : a.dismissible;
        return (
          this.dismissedToasts.has(d) && this.dismissedToasts.delete(d),
          f
            ? (this.toasts = this.toasts.map((p) =>
                p.id === d
                  ? (this.publish({ ...p, ...a, id: d, title: s }),
                    { ...p, ...a, id: d, dismissible: x, title: s })
                  : p,
              ))
            : this.addToast({ title: s, ...T, dismissible: x, id: d }),
          d
        );
      }),
      (this.dismiss = (a) => (
        a
          ? (this.dismissedToasts.add(a),
            requestAnimationFrame(() => this.subscribers.forEach((t) => t({ id: a, dismiss: !0 }))))
          : this.toasts.forEach((t) => {
              this.subscribers.forEach((s) => s({ id: t.id, dismiss: !0 }));
            }),
        a
      )),
      (this.message = (a, t) => this.create({ ...t, message: a })),
      (this.error = (a, t) => this.create({ ...t, message: a, type: "error" })),
      (this.success = (a, t) => this.create({ ...t, type: "success", message: a })),
      (this.info = (a, t) => this.create({ ...t, type: "info", message: a })),
      (this.warning = (a, t) => this.create({ ...t, type: "warning", message: a })),
      (this.loading = (a, t) => this.create({ ...t, type: "loading", message: a })),
      (this.promise = (a, t) => {
        if (!t) return;
        let s;
        t.loading !== void 0 &&
          (s = this.create({
            ...t,
            promise: a,
            type: "loading",
            message: t.loading,
            description: typeof t.description != "function" ? t.description : void 0,
          }));
        const T = Promise.resolve(a instanceof Function ? a() : a);
        let d = s !== void 0,
          f;
        const x = T.then(async (l) => {
            if (((f = ["resolve", l]), o.isValidElement(l)))
              ((d = !1), this.create({ id: s, type: "default", message: l }));
            else if (ut(l) && !l.ok) {
              d = !1;
              const e =
                  typeof t.error == "function"
                    ? await t.error(`HTTP error! status: ${l.status}`)
                    : t.error,
                P =
                  typeof t.description == "function"
                    ? await t.description(`HTTP error! status: ${l.status}`)
                    : t.description,
                E = typeof e == "object" && !o.isValidElement(e) ? e : { message: e };
              this.create({ id: s, type: "error", description: P, ...E });
            } else if (l instanceof Error) {
              d = !1;
              const e = typeof t.error == "function" ? await t.error(l) : t.error,
                P = typeof t.description == "function" ? await t.description(l) : t.description,
                E = typeof e == "object" && !o.isValidElement(e) ? e : { message: e };
              this.create({ id: s, type: "error", description: P, ...E });
            } else if (t.success !== void 0) {
              d = !1;
              const e = typeof t.success == "function" ? await t.success(l) : t.success,
                P = typeof t.description == "function" ? await t.description(l) : t.description,
                E = typeof e == "object" && !o.isValidElement(e) ? e : { message: e };
              this.create({ id: s, type: "success", description: P, ...E });
            }
          })
            .catch(async (l) => {
              if (((f = ["reject", l]), t.error !== void 0)) {
                d = !1;
                const k = typeof t.error == "function" ? await t.error(l) : t.error,
                  e = typeof t.description == "function" ? await t.description(l) : t.description,
                  z = typeof k == "object" && !o.isValidElement(k) ? k : { message: k };
                this.create({ id: s, type: "error", description: e, ...z });
              }
            })
            .finally(() => {
              (d && (this.dismiss(s), (s = void 0)), t.finally == null || t.finally.call(t));
            }),
          p = () =>
            new Promise((l, k) => x.then(() => (f[0] === "reject" ? k(f[1]) : l(f[1]))).catch(k));
        return typeof s != "string" && typeof s != "number"
          ? { unwrap: p }
          : Object.assign(s, { unwrap: p });
      }),
      (this.custom = (a, t) => {
        const s = t?.id || Se++;
        return (this.create({ jsx: a(s), id: s, ...t }), s);
      }),
      (this.getActiveToasts = () => this.toasts.filter((a) => !this.dismissedToasts.has(a.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = new Set()));
  }
}
const R = new dt(),
  ct = (n, a) => {
    const t = a?.id || Se++;
    return (R.addToast({ title: n, ...a, id: t }), t);
  },
  ut = (n) =>
    n &&
    typeof n == "object" &&
    "ok" in n &&
    typeof n.ok == "boolean" &&
    "status" in n &&
    typeof n.status == "number",
  mt = ct,
  pt = () => R.toasts,
  ht = () => R.getActiveToasts(),
  Yt = Object.assign(
    mt,
    {
      success: R.success,
      info: R.info,
      warning: R.warning,
      error: R.error,
      custom: R.custom,
      message: R.message,
      promise: R.promise,
      dismiss: R.dismiss,
      loading: R.loading,
    },
    { getHistory: pt, getToasts: ht },
  );
Qe(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}",
);
function ve(n) {
  return n.label !== void 0;
}
const ft = 3,
  gt = "24px",
  yt = "16px",
  Be = 4e3,
  bt = 356,
  vt = 14,
  wt = 45,
  xt = 200;
function Y(...n) {
  return n.filter(Boolean).join(" ");
}
function kt(n) {
  const [a, t] = n.split("-"),
    s = [];
  return (a && s.push(a), t && s.push(t), s);
}
const St = (n) => {
  var a, t, s, T, d, f, x, p, l;
  const {
      invert: k,
      toast: e,
      unstyled: P,
      interacting: z,
      setHeights: E,
      visibleToasts: K,
      heights: V,
      index: u,
      toasts: q,
      expanded: B,
      removeToast: Q,
      defaultRichColors: X,
      closeButton: _,
      style: ee,
      cancelButtonStyle: i,
      actionButtonStyle: m,
      className: g = "",
      descriptionClassName: S = "",
      duration: M,
      position: C,
      gap: me,
      expandByDefault: ce,
      classNames: h,
      icons: I,
      closeButtonAriaLabel: Z = "Close toast",
    } = n,
    [te, U] = o.useState(null),
    [ae, pe] = o.useState(null),
    [c, w] = o.useState(!1),
    [v, O] = o.useState(!1),
    [se, y] = o.useState(!1),
    [ne, he] = o.useState(!1),
    [fe, ie] = o.useState(!1),
    [Oe, we] = o.useState(0),
    [je, Me] = o.useState(0),
    ue = o.useRef(e.duration || M || Be),
    Ne = o.useRef(null),
    W = o.useRef(null),
    Ue = u === 0,
    Je = u + 1 <= K,
    H = e.type,
    re = e.dismissible !== !1,
    Fe = e.className || "",
    $e = e.descriptionClassName || "",
    ge = o.useMemo(() => V.findIndex((r) => r.toastId === e.id) || 0, [V, e.id]),
    Ve = o.useMemo(() => {
      var r;
      return (r = e.closeButton) != null ? r : _;
    }, [e.closeButton, _]),
    Te = o.useMemo(() => e.duration || M || Be, [e.duration, M]),
    xe = o.useRef(0),
    le = o.useRef(0),
    Pe = o.useRef(0),
    de = o.useRef(null),
    [Ye, We] = C.split("-"),
    Ee = o.useMemo(() => V.reduce((r, N, A) => (A >= ge ? r : r + N.height), 0), [V, ge]),
    Ie = lt(),
    Ke = e.invert || k,
    ke = H === "loading";
  ((le.current = o.useMemo(() => ge * me + Ee, [ge, Ee])),
    o.useEffect(() => {
      ue.current = Te;
    }, [Te]),
    o.useEffect(() => {
      w(!0);
    }, []),
    o.useEffect(() => {
      const r = W.current;
      if (r) {
        const N = r.getBoundingClientRect().height;
        return (
          Me(N),
          E((A) => [{ toastId: e.id, height: N, position: e.position }, ...A]),
          () => E((A) => A.filter((L) => L.toastId !== e.id))
        );
      }
    }, [E, e.id]),
    o.useLayoutEffect(() => {
      if (!c) return;
      const r = W.current,
        N = r.style.height;
      r.style.height = "auto";
      const A = r.getBoundingClientRect().height;
      ((r.style.height = N),
        Me(A),
        E((L) =>
          L.find((D) => D.toastId === e.id)
            ? L.map((D) => (D.toastId === e.id ? { ...D, height: A } : D))
            : [{ toastId: e.id, height: A, position: e.position }, ...L],
        ));
    }, [c, e.title, e.description, E, e.id, e.jsx, e.action, e.cancel]));
  const G = o.useCallback(() => {
    (O(!0),
      we(le.current),
      E((r) => r.filter((N) => N.toastId !== e.id)),
      setTimeout(() => {
        Q(e);
      }, xt));
  }, [e, Q, E, le]);
  (o.useEffect(() => {
    if ((e.promise && H === "loading") || e.duration === 1 / 0 || e.type === "loading") return;
    let r;
    return (
      B || z || Ie
        ? (() => {
            if (Pe.current < xe.current) {
              const L = new Date().getTime() - xe.current;
              ue.current = ue.current - L;
            }
            Pe.current = new Date().getTime();
          })()
        : ue.current !== 1 / 0 &&
          ((xe.current = new Date().getTime()),
          (r = setTimeout(() => {
            (e.onAutoClose == null || e.onAutoClose.call(e, e), G());
          }, ue.current))),
      () => clearTimeout(r)
    );
  }, [B, z, e, H, Ie, G]),
    o.useEffect(() => {
      e.delete && (G(), e.onDismiss == null || e.onDismiss.call(e, e));
    }, [G, e.delete]));
  function qe() {
    var r;
    if (I?.loading) {
      var N;
      return o.createElement(
        "div",
        {
          className: Y(
            h?.loader,
            e == null || (N = e.classNames) == null ? void 0 : N.loader,
            "sonner-loader",
          ),
          "data-visible": H === "loading",
        },
        I.loading,
      );
    }
    return o.createElement(at, {
      className: Y(h?.loader, e == null || (r = e.classNames) == null ? void 0 : r.loader),
      visible: H === "loading",
    });
  }
  const Xe = e.icon || I?.[H] || et(H);
  var De, Ae;
  return o.createElement(
    "li",
    {
      tabIndex: 0,
      ref: W,
      className: Y(
        g,
        Fe,
        h?.toast,
        e == null || (a = e.classNames) == null ? void 0 : a.toast,
        h?.default,
        h?.[H],
        e == null || (t = e.classNames) == null ? void 0 : t[H],
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (De = e.richColors) != null ? De : X,
      "data-styled": !(e.jsx || e.unstyled || P),
      "data-mounted": c,
      "data-promise": !!e.promise,
      "data-swiped": fe,
      "data-removed": v,
      "data-visible": Je,
      "data-y-position": Ye,
      "data-x-position": We,
      "data-index": u,
      "data-front": Ue,
      "data-swiping": se,
      "data-dismissible": re,
      "data-type": H,
      "data-invert": Ke,
      "data-swipe-out": ne,
      "data-swipe-direction": ae,
      "data-expanded": !!(B || (ce && c)),
      "data-testid": e.testId,
      style: {
        "--index": u,
        "--toasts-before": u,
        "--z-index": q.length - u,
        "--offset": `${v ? Oe : le.current}px`,
        "--initial-height": ce ? "auto" : `${je}px`,
        ...ee,
        ...e.style,
      },
      onDragEnd: () => {
        (y(!1), U(null), (de.current = null));
      },
      onPointerDown: (r) => {
        r.button !== 2 &&
          (ke ||
            !re ||
            ((Ne.current = new Date()),
            we(le.current),
            r.target.setPointerCapture(r.pointerId),
            r.target.tagName !== "BUTTON" &&
              (y(!0), (de.current = { x: r.clientX, y: r.clientY }))));
      },
      onPointerUp: () => {
        var r, N, A;
        if (ne || !re) return;
        de.current = null;
        const L = Number(
            ((r = W.current) == null
              ? void 0
              : r.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0,
          ),
          ye = Number(
            ((N = W.current) == null
              ? void 0
              : N.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0,
          ),
          D = new Date().getTime() - ((A = Ne.current) == null ? void 0 : A.getTime()),
          j = te === "x" ? L : ye,
          be = Math.abs(j) / D;
        if (Math.abs(j) >= wt || be > 0.11) {
          (we(le.current),
            e.onDismiss == null || e.onDismiss.call(e, e),
            pe(te === "x" ? (L > 0 ? "right" : "left") : ye > 0 ? "down" : "up"),
            G(),
            he(!0));
          return;
        } else {
          var J, F;
          ((J = W.current) == null || J.style.setProperty("--swipe-amount-x", "0px"),
            (F = W.current) == null || F.style.setProperty("--swipe-amount-y", "0px"));
        }
        (ie(!1), y(!1), U(null));
      },
      onPointerMove: (r) => {
        var N, A, L;
        if (
          !de.current ||
          !re ||
          ((N = window.getSelection()) == null ? void 0 : N.toString().length) > 0
        )
          return;
        const D = r.clientY - de.current.y,
          j = r.clientX - de.current.x;
        var be;
        const J = (be = n.swipeDirections) != null ? be : kt(C);
        !te && (Math.abs(j) > 1 || Math.abs(D) > 1) && U(Math.abs(j) > Math.abs(D) ? "x" : "y");
        let F = { x: 0, y: 0 };
        const Ce = (oe) => 1 / (1.5 + Math.abs(oe) / 20);
        if (te === "y") {
          if (J.includes("top") || J.includes("bottom"))
            if ((J.includes("top") && D < 0) || (J.includes("bottom") && D > 0)) F.y = D;
            else {
              const oe = D * Ce(D);
              F.y = Math.abs(oe) < Math.abs(D) ? oe : D;
            }
        } else if (te === "x" && (J.includes("left") || J.includes("right")))
          if ((J.includes("left") && j < 0) || (J.includes("right") && j > 0)) F.x = j;
          else {
            const oe = j * Ce(j);
            F.x = Math.abs(oe) < Math.abs(j) ? oe : j;
          }
        ((Math.abs(F.x) > 0 || Math.abs(F.y) > 0) && ie(!0),
          (A = W.current) == null || A.style.setProperty("--swipe-amount-x", `${F.x}px`),
          (L = W.current) == null || L.style.setProperty("--swipe-amount-y", `${F.y}px`));
      },
    },
    Ve && !e.jsx && H !== "loading"
      ? o.createElement(
          "button",
          {
            "aria-label": Z,
            "data-disabled": ke,
            "data-close-button": !0,
            onClick:
              ke || !re
                ? () => {}
                : () => {
                    (G(), e.onDismiss == null || e.onDismiss.call(e, e));
                  },
            className: Y(
              h?.closeButton,
              e == null || (s = e.classNames) == null ? void 0 : s.closeButton,
            ),
          },
          (Ae = I?.close) != null ? Ae : rt,
        )
      : null,
    (H || e.icon || e.promise) && e.icon !== null && (I?.[H] !== null || e.icon)
      ? o.createElement(
          "div",
          {
            "data-icon": "",
            className: Y(h?.icon, e == null || (T = e.classNames) == null ? void 0 : T.icon),
          },
          e.promise || (e.type === "loading" && !e.icon) ? e.icon || qe() : null,
          e.type !== "loading" ? Xe : null,
        )
      : null,
    o.createElement(
      "div",
      {
        "data-content": "",
        className: Y(h?.content, e == null || (d = e.classNames) == null ? void 0 : d.content),
      },
      o.createElement(
        "div",
        {
          "data-title": "",
          className: Y(h?.title, e == null || (f = e.classNames) == null ? void 0 : f.title),
        },
        e.jsx ? e.jsx : typeof e.title == "function" ? e.title() : e.title,
      ),
      e.description
        ? o.createElement(
            "div",
            {
              "data-description": "",
              className: Y(
                S,
                $e,
                h?.description,
                e == null || (x = e.classNames) == null ? void 0 : x.description,
              ),
            },
            typeof e.description == "function" ? e.description() : e.description,
          )
        : null,
    ),
    o.isValidElement(e.cancel)
      ? e.cancel
      : e.cancel && ve(e.cancel)
        ? o.createElement(
            "button",
            {
              "data-button": !0,
              "data-cancel": !0,
              style: e.cancelButtonStyle || i,
              onClick: (r) => {
                ve(e.cancel) &&
                  re &&
                  (e.cancel.onClick == null || e.cancel.onClick.call(e.cancel, r), G());
              },
              className: Y(
                h?.cancelButton,
                e == null || (p = e.classNames) == null ? void 0 : p.cancelButton,
              ),
            },
            e.cancel.label,
          )
        : null,
    o.isValidElement(e.action)
      ? e.action
      : e.action && ve(e.action)
        ? o.createElement(
            "button",
            {
              "data-button": !0,
              "data-action": !0,
              style: e.actionButtonStyle || m,
              onClick: (r) => {
                ve(e.action) &&
                  (e.action.onClick == null || e.action.onClick.call(e.action, r),
                  !r.defaultPrevented && G());
              },
              className: Y(
                h?.actionButton,
                e == null || (l = e.classNames) == null ? void 0 : l.actionButton,
              ),
            },
            e.action.label,
          )
        : null,
  );
};
function _e() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const n = document.documentElement.getAttribute("dir");
  return n === "auto" || !n ? window.getComputedStyle(document.documentElement).direction : n;
}
function Mt(n, a) {
  const t = {};
  return (
    [n, a].forEach((s, T) => {
      const d = T === 1,
        f = d ? "--mobile-offset" : "--offset",
        x = d ? yt : gt;
      function p(l) {
        ["top", "right", "bottom", "left"].forEach((k) => {
          t[`${f}-${k}`] = typeof l == "number" ? `${l}px` : l;
        });
      }
      typeof s == "number" || typeof s == "string"
        ? p(s)
        : typeof s == "object"
          ? ["top", "right", "bottom", "left"].forEach((l) => {
              s[l] === void 0
                ? (t[`${f}-${l}`] = x)
                : (t[`${f}-${l}`] = typeof s[l] == "number" ? `${s[l]}px` : s[l]);
            })
          : p(x);
    }),
    t
  );
}
const Wt = o.forwardRef(function (a, t) {
  const {
      id: s,
      invert: T,
      position: d = "bottom-right",
      hotkey: f = ["altKey", "KeyT"],
      expand: x,
      closeButton: p,
      className: l,
      offset: k,
      mobileOffset: e,
      theme: P = "light",
      richColors: z,
      duration: E,
      style: K,
      visibleToasts: V = ft,
      toastOptions: u,
      dir: q = _e(),
      gap: B = vt,
      icons: Q,
      containerAriaLabel: X = "Notifications",
    } = a,
    [_, ee] = o.useState([]),
    i = o.useMemo(
      () => (s ? _.filter((c) => c.toasterId === s) : _.filter((c) => !c.toasterId)),
      [_, s],
    ),
    m = o.useMemo(
      () => Array.from(new Set([d].concat(i.filter((c) => c.position).map((c) => c.position)))),
      [i, d],
    ),
    [g, S] = o.useState([]),
    [M, C] = o.useState(!1),
    [me, ce] = o.useState(!1),
    [h, I] = o.useState(
      P !== "system"
        ? P
        : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
    ),
    Z = o.useRef(null),
    te = f.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    U = o.useRef(null),
    ae = o.useRef(!1),
    pe = o.useCallback((c) => {
      ee((w) => {
        var v;
        return (
          ((v = w.find((O) => O.id === c.id)) != null && v.delete) || R.dismiss(c.id),
          w.filter(({ id: O }) => O !== c.id)
        );
      });
    }, []);
  return (
    o.useEffect(
      () =>
        R.subscribe((c) => {
          if (c.dismiss) {
            requestAnimationFrame(() => {
              ee((w) => w.map((v) => (v.id === c.id ? { ...v, delete: !0 } : v)));
            });
            return;
          }
          setTimeout(() => {
            Ze.flushSync(() => {
              ee((w) => {
                const v = w.findIndex((O) => O.id === c.id);
                return v !== -1
                  ? [...w.slice(0, v), { ...w[v], ...c }, ...w.slice(v + 1)]
                  : [c, ...w];
              });
            });
          });
        }),
      [_],
    ),
    o.useEffect(() => {
      if (P !== "system") {
        I(P);
        return;
      }
      if (
        (P === "system" &&
          (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
            ? I("dark")
            : I("light")),
        typeof window > "u")
      )
        return;
      const c = window.matchMedia("(prefers-color-scheme: dark)");
      try {
        c.addEventListener("change", ({ matches: w }) => {
          I(w ? "dark" : "light");
        });
      } catch {
        c.addListener(({ matches: v }) => {
          try {
            I(v ? "dark" : "light");
          } catch (O) {
            console.error(O);
          }
        });
      }
    }, [P]),
    o.useEffect(() => {
      _.length <= 1 && C(!1);
    }, [_]),
    o.useEffect(() => {
      const c = (w) => {
        var v;
        if (f.every((y) => w[y] || w.code === y)) {
          var se;
          (C(!0), (se = Z.current) == null || se.focus());
        }
        w.code === "Escape" &&
          (document.activeElement === Z.current ||
            ((v = Z.current) != null && v.contains(document.activeElement))) &&
          C(!1);
      };
      return (
        document.addEventListener("keydown", c),
        () => document.removeEventListener("keydown", c)
      );
    }, [f]),
    o.useEffect(() => {
      if (Z.current)
        return () => {
          U.current &&
            (U.current.focus({ preventScroll: !0 }), (U.current = null), (ae.current = !1));
        };
    }, [Z.current]),
    o.createElement(
      "section",
      {
        ref: t,
        "aria-label": `${X} ${te}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0,
      },
      m.map((c, w) => {
        var v;
        const [O, se] = c.split("-");
        return i.length
          ? o.createElement(
              "ol",
              {
                key: c,
                dir: q === "auto" ? _e() : q,
                tabIndex: -1,
                ref: Z,
                className: l,
                "data-sonner-toaster": !0,
                "data-sonner-theme": h,
                "data-y-position": O,
                "data-x-position": se,
                style: {
                  "--front-toast-height": `${((v = g[0]) == null ? void 0 : v.height) || 0}px`,
                  "--width": `${bt}px`,
                  "--gap": `${B}px`,
                  ...K,
                  ...Mt(k, e),
                },
                onBlur: (y) => {
                  ae.current &&
                    !y.currentTarget.contains(y.relatedTarget) &&
                    ((ae.current = !1),
                    U.current && (U.current.focus({ preventScroll: !0 }), (U.current = null)));
                },
                onFocus: (y) => {
                  (y.target instanceof HTMLElement && y.target.dataset.dismissible === "false") ||
                    ae.current ||
                    ((ae.current = !0), (U.current = y.relatedTarget));
                },
                onMouseEnter: () => C(!0),
                onMouseMove: () => C(!0),
                onMouseLeave: () => {
                  me || C(!1);
                },
                onDragEnd: () => C(!1),
                onPointerDown: (y) => {
                  (y.target instanceof HTMLElement && y.target.dataset.dismissible === "false") ||
                    ce(!0);
                },
                onPointerUp: () => ce(!1),
              },
              i
                .filter((y) => (!y.position && w === 0) || y.position === c)
                .map((y, ne) => {
                  var he, fe;
                  return o.createElement(St, {
                    key: y.id,
                    icons: Q,
                    index: ne,
                    toast: y,
                    defaultRichColors: z,
                    duration: (he = u?.duration) != null ? he : E,
                    className: u?.className,
                    descriptionClassName: u?.descriptionClassName,
                    invert: T,
                    visibleToasts: V,
                    closeButton: (fe = u?.closeButton) != null ? fe : p,
                    interacting: me,
                    position: c,
                    style: u?.style,
                    unstyled: u?.unstyled,
                    classNames: u?.classNames,
                    cancelButtonStyle: u?.cancelButtonStyle,
                    actionButtonStyle: u?.actionButtonStyle,
                    closeButtonAriaLabel: u?.closeButtonAriaLabel,
                    removeToast: pe,
                    toasts: i.filter((ie) => ie.position == y.position),
                    heights: g.filter((ie) => ie.position == y.position),
                    setHeights: S,
                    expandByDefault: x,
                    gap: B,
                    expanded: M,
                    swipeDirections: a.swipeDirections,
                  });
                }),
            )
          : null;
      }),
    )
  );
});
const Le = (...n) =>
  n
    .filter((a, t, s) => !!a && a.trim() !== "" && s.indexOf(a) === t)
    .join(" ")
    .trim();
const Nt = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Tt = (n) =>
  n.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, s) => (s ? s.toUpperCase() : t.toLowerCase()));
const Re = (n) => {
  const a = Tt(n);
  return a.charAt(0).toUpperCase() + a.slice(1);
};
var Pt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const Et = (n) => {
  for (const a in n) if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
  return !1;
};
const It = b.forwardRef(
  (
    {
      color: n = "currentColor",
      size: a = 24,
      strokeWidth: t = 2,
      absoluteStrokeWidth: s,
      className: T = "",
      children: d,
      iconNode: f,
      ...x
    },
    p,
  ) =>
    b.createElement(
      "svg",
      {
        ref: p,
        ...Pt,
        width: a,
        height: a,
        stroke: n,
        strokeWidth: s ? (Number(t) * 24) / Number(a) : t,
        className: Le("lucide", T),
        ...(!d && !Et(x) && { "aria-hidden": "true" }),
        ...x,
      },
      [...f.map(([l, k]) => b.createElement(l, k)), ...(Array.isArray(d) ? d : [d])],
    ),
);
const $ = (n, a) => {
  const t = b.forwardRef(({ className: s, ...T }, d) =>
    b.createElement(It, {
      ref: d,
      iconNode: a,
      className: Le(`lucide-${Nt(Re(n))}`, `lucide-${n}`, s),
      ...T,
    }),
  );
  return ((t.displayName = Re(n)), t);
};
const Dt = [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336",
      },
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  Kt = $("badge-check", Dt);
const At = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
  ],
  qt = $("circle-alert", At);
const Ct = [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        key: "ct8e1f",
      },
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a",
      },
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ],
  Xt = $("eye-off", Ct);
const Bt = [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ],
  Zt = $("eye", Bt);
const _t = [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "r6nss1",
      },
    ],
  ],
  Gt = $("house", _t);
const Rt = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  Qt = $("loader-circle", Rt);
const Ht = [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
  ],
  ea = $("lock", Ht);
const Lt = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }],
  ],
  ta = $("mail", Lt);
const zt = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y",
      },
    ],
  ],
  aa = $("shield", zt);
const Ot = [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ],
  oa = $("smartphone", Ot);
const jt = [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6",
      },
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }],
  ],
  sa = $("wallet", jt),
  He = {
    en: {
      appName: "DalaliMkononi",
      browseProperties: "Browse Properties",
      home: "Home",
      properties: "Properties",
      dashboard: "Dashboard",
      login: "Login",
      logout: "Logout",
      role: "Role",
      tenant: "Tenant",
      landlord: "Landlord",
      admin: "Admin",
      heroTitle: "Find a Home or Office Without Broker Hassle",
      heroSubtitle: "Verified listings, direct mobile money payments, zero hidden fees.",
      searchLocation: "Location (Sinza, Masaki, Dodoma...)",
      budget: "Budget (Tsh)",
      propertyType: "Property Type",
      allTypes: "All Types",
      apartment: "Apartment",
      room: "Room",
      commercial: "Commercial",
      search: "Search",
      verifiedListings: "Verified Listings",
      verifiedListingsDesc: "Every property is checked and approved by our team.",
      directPayments: "Direct Mobile Money Payments",
      directPaymentsDesc: "Pay rent via M-Pesa, Airtel, Tigo or HaloPesa.",
      noHiddenFees: "Zero Hidden Fees",
      noHiddenFeesDesc: "Transparent pricing — no broker commissions.",
      perMonth: "/ month",
      verified: "Verified",
      bookViewing: "Book Viewing",
      contactLandlord: "Contact Landlord",
      amenities: "Amenities",
      description: "Description",
      sendMessage: "Send Message",
      yourName: "Your Name",
      yourPhone: "Your Phone",
      yourMessage: "Your Message",
      totalRevenue: "Total Revenue",
      activeTenants: "Active Tenants",
      vacantUnits: "Vacant Units",
      overduePayments: "Overdue Payments",
      myProperties: "My Properties",
      addProperty: "Add Property",
      tenantLedger: "Tenant Ledger",
      tenantName: "Tenant",
      unit: "Unit",
      rentCycle: "Rent Cycle",
      dueDate: "Due Date",
      status: "Status",
      paid: "Paid",
      overdue: "Overdue",
      pending: "Pending",
      generateInvoice: "Generate Invoice",
      activeTenancy: "Active Tenancy",
      landlordContact: "Landlord Contact",
      contractDuration: "Contract Duration",
      billing: "Billing",
      invoices: "Invoices",
      payWithPhone: "Pay with Phone",
      selectProvider: "Select Mobile Money Provider",
      enterPhone: "Enter Phone Number",
      pay: "Pay",
      cancel: "Cancel",
      save: "Save",
      close: "Close",
      waitingPin: "Waiting for PIN prompt on your phone...",
      paymentSuccess: "Payment successful!",
      title: "Title",
      price: "Price",
      location: "Location",
      imageUrl: "Image URL",
      systemOverview: "System Overview",
      totalUsers: "Total Users",
      totalProperties: "Total Properties",
      totalPayments: "Total Payments",
      recentActivity: "Recent Activity",
      waterAvailable: "Water Available",
      subMeter: "Electricity Sub-meter",
      parking: "Parking",
      security: "Security",
      footerTagline: "Tanzania's broker-free real estate platform.",
      invalidPhone: "Phone must start with 06 or 07 and be 10 digits",
      requiredField: "This field is required",
      signIn: "Sign In",
      signUp: "Sign Up",
      createAccount: "Create Account",
      welcomeBack: "Welcome back",
      signInSubtitle: "Sign in to manage your rentals and payments.",
      signUpSubtitle: "Join Tanzania's broker-free real estate platform.",
      fullName: "Full Name",
      emailOrPhone: "Email or Phone",
      email: "Email",
      phoneNumber: "Phone Number",
      password: "Password",
      confirmPassword: "Confirm Password",
      rememberMe: "Remember me",
      forgotPassword: "Forgot password?",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      chooseRole: "I am a...",
      tenantRoleDesc: "Looking for a place to rent",
      landlordRoleDesc: "Renting out properties",
      invalidEmail: "Enter a valid email address",
      passwordTooShort: "Password must be at least 6 characters",
      passwordsDontMatch: "Passwords do not match",
      invalidCredentials: "Invalid credentials",
      emailTaken: "An account with this email already exists",
      loggedOut: "You have been logged out",
      welcome: "Welcome",
    },
    sw: {
      appName: "DalaliMkononi",
      browseProperties: "Vinjari Nyumba",
      home: "Nyumbani",
      properties: "Nyumba",
      dashboard: "Dashibodi",
      login: "Ingia",
      logout: "Toka",
      role: "Jukumu",
      tenant: "Mpangaji",
      landlord: "Mwenye Nyumba",
      admin: "Msimamizi",
      heroTitle: "Tafuta Nyumba au Fremu Bila Usumbufu wa Madalali",
      heroSubtitle:
        "Matangazo yaliyothibitishwa, malipo ya moja kwa moja kwa simu, hakuna ada za siri.",
      searchLocation: "Mahali (Sinza, Masaki, Dodoma...)",
      budget: "Bajeti (Tsh)",
      propertyType: "Aina ya Nyumba",
      allTypes: "Aina Zote",
      apartment: "Apartment",
      room: "Chumba",
      commercial: "Biashara",
      search: "Tafuta",
      verifiedListings: "Matangazo Yaliyothibitishwa",
      verifiedListingsDesc: "Kila nyumba imehakikiwa na timu yetu.",
      directPayments: "Malipo ya Moja kwa Moja kwa Simu",
      directPaymentsDesc: "Lipa kodi kupitia M-Pesa, Airtel, Tigo au HaloPesa.",
      noHiddenFees: "Hakuna Ada za Siri",
      noHiddenFeesDesc: "Bei wazi — hakuna kamisheni ya madalali.",
      perMonth: "/ mwezi",
      verified: "Imethibitishwa",
      bookViewing: "Panga Kuangalia",
      contactLandlord: "Wasiliana na Mwenye Nyumba",
      amenities: "Huduma",
      description: "Maelezo",
      sendMessage: "Tuma Ujumbe",
      yourName: "Jina Lako",
      yourPhone: "Namba Yako",
      yourMessage: "Ujumbe Wako",
      totalRevenue: "Mapato Yote",
      activeTenants: "Wapangaji Hai",
      vacantUnits: "Vyumba Wazi",
      overduePayments: "Malipo Yaliyochelewa",
      myProperties: "Nyumba Zangu",
      addProperty: "Ongeza Nyumba",
      tenantLedger: "Daftari la Wapangaji",
      tenantName: "Mpangaji",
      unit: "Chumba",
      rentCycle: "Mzunguko",
      dueDate: "Tarehe ya Mwisho",
      status: "Hali",
      paid: "Imelipwa",
      overdue: "Imechelewa",
      pending: "Inasubiri",
      generateInvoice: "Tengeneza Ankara",
      activeTenancy: "Upangaji Hai",
      landlordContact: "Mawasiliano ya Mwenye Nyumba",
      contractDuration: "Muda wa Mkataba",
      billing: "Malipo",
      invoices: "Ankara",
      payWithPhone: "Lipa kwa Simu",
      selectProvider: "Chagua Mtoa Huduma",
      enterPhone: "Weka Namba ya Simu",
      pay: "Lipa",
      cancel: "Ghairi",
      save: "Hifadhi",
      close: "Funga",
      waitingPin: "Subiri ombi la PIN kwenye simu yako...",
      paymentSuccess: "Malipo yamefanikiwa!",
      title: "Kichwa",
      price: "Bei",
      location: "Mahali",
      imageUrl: "URL ya Picha",
      systemOverview: "Muhtasari wa Mfumo",
      totalUsers: "Watumiaji Wote",
      totalProperties: "Nyumba Zote",
      totalPayments: "Malipo Yote",
      recentActivity: "Shughuli za Hivi Karibuni",
      waterAvailable: "Maji Yapo",
      subMeter: "Mita Ndogo ya Umeme",
      parking: "Maegesho",
      security: "Ulinzi",
      footerTagline: "Jukwaa la mali isiyohamishika bila madalali Tanzania.",
      invalidPhone: "Namba lazima ianze na 06 au 07 na iwe na tarakimu 10",
      requiredField: "Sehemu hii inahitajika",
      signIn: "Ingia",
      signUp: "Jisajili",
      createAccount: "Fungua Akaunti",
      welcomeBack: "Karibu tena",
      signInSubtitle: "Ingia kusimamia nyumba na malipo yako.",
      signUpSubtitle: "Jiunge na jukwaa la mali isiyohamishika bila madalali.",
      fullName: "Jina Kamili",
      emailOrPhone: "Barua pepe au Simu",
      email: "Barua pepe",
      phoneNumber: "Namba ya Simu",
      password: "Nenosiri",
      confirmPassword: "Thibitisha Nenosiri",
      rememberMe: "Nikumbuke",
      forgotPassword: "Umesahau nenosiri?",
      noAccount: "Huna akaunti?",
      haveAccount: "Una akaunti tayari?",
      chooseRole: "Mimi ni...",
      tenantRoleDesc: "Natafuta nyumba ya kupanga",
      landlordRoleDesc: "Napangisha nyumba",
      invalidEmail: "Weka barua pepe sahihi",
      passwordTooShort: "Nenosiri liwe na herufi 6 au zaidi",
      passwordsDontMatch: "Manenosiri hayafanani",
      invalidCredentials: "Taarifa si sahihi",
      emailTaken: "Akaunti yenye barua pepe hii ipo tayari",
      loggedOut: "Umetoka kwenye akaunti",
      welcome: "Karibu",
    },
  },
  ze = b.createContext(null),
  Ut = [
    {
      id: "p1",
      title: "Modern 2BR Apartment",
      location: "Masaki, Dar es Salaam",
      price: 85e4,
      type: "apartment",
      category: "apartments",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "subMeter", "parking", "security"],
      description:
        "Spacious 2-bedroom apartment with sea view, fully furnished, in the heart of Masaki.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !1,
    },
    {
      id: "p2",
      title: "Single Room — Sinza",
      location: "Sinza, Dar es Salaam",
      price: 18e4,
      type: "room",
      category: "apartments",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
        "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "subMeter"],
      description: "Clean, well-ventilated single room. Shared bathroom. Quiet neighborhood.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p3",
      title: "Commercial Space",
      location: "Dodoma CBD",
      price: 12e5,
      type: "commercial",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      images: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
      ],
      verified: !0,
      amenities: ["security", "parking"],
      description: "Prime commercial space, ground floor, perfect for retail or office.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p4",
      title: "Cozy 1BR Apartment",
      location: "Mikocheni, Dar es Salaam",
      price: 45e4,
      type: "apartment",
      category: "apartments",
      image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800",
      images: [
        "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "subMeter", "security"],
      description: "Bright 1-bedroom with balcony, modern kitchen, secure compound.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !1,
    },
    {
      id: "p5",
      title: "Family House",
      location: "Mbezi Beach",
      price: 15e5,
      type: "apartment",
      category: "houses",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
        "https://images.unsplash.com/photo-1575517111839-3a3843a7f794?w=1200",
        "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=1200",
      ],
      verified: !1,
      amenities: ["waterAvailable", "parking", "security"],
      description: "4-bedroom standalone house with garden and parking for two cars.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p6",
      title: "Student Room",
      location: "Kinondoni",
      price: 12e4,
      type: "room",
      category: "apartments",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800",
      images: [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable"],
      description: "Affordable room near UDSM, ideal for students.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p7",
      title: "3BR Bungalow with Garden",
      location: "Mikocheni, Dar es Salaam",
      price: 12e5,
      type: "apartment",
      category: "houses",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
      images: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
        "https://images.unsplash.com/photo-1575517111839-3a3843a7f794?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "parking", "security"],
      description:
        "Beautiful 3-bedroom bungalow with spacious garden, modern kitchen, and secure compound in a quiet neighborhood.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p8",
      title: "4BR Executive House",
      location: "Mbezi Beach, Dar es Salaam",
      price: 25e5,
      type: "apartment",
      category: "houses",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "parking", "security"],
      description:
        "Luxurious 4-bedroom executive house with swimming pool, fitted kitchen, and 24-hour security.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p9",
      title: "2BR Modern House",
      location: "Sinza, Dar es Salaam",
      price: 65e4,
      type: "apartment",
      category: "houses",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
      images: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
      ],
      verified: !1,
      amenities: ["waterAvailable", "parking"],
      description:
        "Modern 2-bedroom house with tiled floors, built-in wardrobes, and a small backyard.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p10",
      title: "Luxury Beachfront Villa",
      location: "Kunduchi, Dar es Salaam",
      price: 5e6,
      type: "apartment",
      category: "villas",
      image: "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=800",
      images: [
        "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "parking", "security"],
      description:
        "Exquisite beachfront villa with private pool, panoramic ocean views, and premium finishes throughout.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p11",
      title: "Hilltop Luxury Villa",
      location: "Arusha",
      price: 35e5,
      type: "apartment",
      category: "villas",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?w=1200",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "parking", "security"],
      description:
        "Stunning hilltop villa in Arusha with panoramic views of Mount Meru, infinity pool, and lush gardens.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p12",
      title: "Beachside Villa with Pool",
      location: "Zanzibar",
      price: 6e6,
      type: "apartment",
      category: "villas",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
      images: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "parking", "security"],
      description:
        "Beautiful beachside villa in Zanzibar with private pool, traditional Swahili architecture, and modern amenities.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p13",
      title: "Prime Residential Plot",
      location: "Mikocheni, Dar es Salaam",
      price: 8e7,
      type: "commercial",
      category: "land",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
      images: [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
        "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200",
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable", "security"],
      description:
        "Prime residential plot in Mikocheni, 500 sqm, with title deed, ready for construction.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p14",
      title: "Agricultural Land",
      location: "Morogoro",
      price: 25e6,
      type: "commercial",
      category: "land",
      image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800",
      images: [
        "https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200",
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
      ],
      verified: !0,
      amenities: ["waterAvailable"],
      description:
        "Fertile agricultural land in Morogoro, 5 acres, with water access and road frontage.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p15",
      title: "Commercial Plot CBD",
      location: "Dodoma",
      price: 12e7,
      type: "commercial",
      category: "land",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
      images: [
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200",
      ],
      verified: !0,
      amenities: ["security", "parking"],
      description:
        "Commercial plot in Dodoma CBD, 1,000 sqm, ideal for office building or retail development.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p16",
      title: "Modern Office Space",
      location: "Masaki, Dar es Salaam",
      price: 2e6,
      type: "commercial",
      category: "offices",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      images: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
      ],
      verified: !0,
      amenities: ["security", "parking"],
      description:
        "Fully furnished modern office space in Masaki, open-plan layout with meeting rooms and high-speed internet.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p17",
      title: "Executive Office Suite",
      location: "Upanga, Dar es Salaam",
      price: 15e5,
      type: "commercial",
      category: "offices",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
      images: [
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
      ],
      verified: !0,
      amenities: ["security", "parking"],
      description:
        "Executive office suite in Upanga, private offices with reception area and boardroom.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p18",
      title: "Co-working Space Desks",
      location: "Kijitonyama, Dar es Salaam",
      price: 35e4,
      type: "commercial",
      category: "offices",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      images: [
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
      ],
      verified: !1,
      amenities: ["security"],
      description:
        "Affordable co-working space with dedicated desks, high-speed WiFi, and meeting room access.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p19",
      title: "Retail Shop Space",
      location: "Mlimani City, Dar es Salaam",
      price: 18e5,
      type: "commercial",
      category: "shops",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
      images: [
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
        "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200",
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200",
      ],
      verified: !0,
      amenities: ["security", "parking"],
      description:
        "Prime retail shop in Mlimani City, high foot traffic area, perfect for fashion or electronics.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p20",
      title: "Corner Shop Space",
      location: "Kariakoo, Dar es Salaam",
      price: 85e4,
      type: "commercial",
      category: "shops",
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800",
      images: [
        "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200",
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200",
      ],
      verified: !0,
      amenities: ["security"],
      description:
        "Busy corner shop in Kariakoo market area, high visibility and foot traffic daily.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
    {
      id: "p21",
      title: "Boutique Store Front",
      location: "Msasani, Dar es Salaam",
      price: 12e5,
      type: "commercial",
      category: "shops",
      image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800",
      images: [
        "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200",
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
        "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200",
      ],
      verified: !0,
      amenities: ["security", "parking"],
      description: "Charming boutique store front in Msasani, ideal for fashion, gifts, or a café.",
      landlordId: "l1",
      landlordName: "Juma Hassan",
      landlordPhone: "+255712345678",
      vacant: !0,
    },
  ],
  Jt = [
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
      amount: 85e4,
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
      amount: 85e4,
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
      amount: 45e4,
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
      amount: 45e4,
      status: "pending",
    },
  ],
  Ft = [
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
function na({ children: n }) {
  const [a, t] = b.useState("en"),
    [s, T] = b.useState("light"),
    [d, f] = b.useState("tenant"),
    [x, p] = b.useState("home"),
    [l, k] = b.useState([]),
    [e, P] = b.useState(null),
    [z, E] = b.useState(null),
    [K, V] = b.useState(Ut),
    [u, q] = b.useState(Jt),
    [B, Q] = b.useState(Ft),
    [X, _] = b.useState(null);
  (b.useEffect(() => {
    if (typeof window > "u") return;
    const i = localStorage.getItem("dm_theme"),
      m = localStorage.getItem("dm_lang");
    (i && T(i), m && t(m));
    try {
      const g = localStorage.getItem("dm_users");
      g && Q(JSON.parse(g));
      const S = localStorage.getItem("dm_session") || sessionStorage.getItem("dm_session");
      if (S) {
        const M = JSON.parse(S);
        (_(M), f(M.role), p("dashboard"));
      }
    } catch {}
  }, []),
    b.useEffect(() => {
      typeof document > "u" ||
        (document.documentElement.classList.toggle("dark", s === "dark"),
        typeof window < "u" && localStorage.setItem("dm_theme", s));
    }, [s]),
    b.useEffect(() => {
      typeof window < "u" && localStorage.setItem("dm_lang", a);
    }, [a]),
    b.useEffect(() => {
      typeof window < "u" && localStorage.setItem("dm_users", JSON.stringify(B));
    }, [B]));
  const ee = b.useMemo(
    () => ({
      lang: a,
      theme: s,
      role: d,
      view: x,
      selectedPropertyId: e,
      categoryFilter: z,
      properties: K,
      invoices: u,
      currentUser: X,
      users: B,
      setLang: t,
      toggleTheme: () => T((i) => (i === "light" ? "dark" : "light")),
      setRole: f,
      setView: (i) => {
        (k((m) => [...m, x]), p(i));
      },
      goBack: () => {
        k((i) => {
          if (i.length === 0) return (p("home"), i);
          const m = i[i.length - 1];
          return (p(m), i.slice(0, -1));
        });
      },
      openProperty: (i) => {
        (P(i), p("property"));
      },
      browseCategory: (i) => {
        (E(i), p("category"));
      },
      addProperty: (i) => {
        V((m) => [
          ...m,
          {
            ...i,
            id: `p${Date.now()}`,
            landlordId: "l1",
            landlordName: "Juma Hassan",
            landlordPhone: "+255712345678",
            verified: !1,
            vacant: !0,
          },
        ]);
      },
      updateProperty: (i, m) => {
        V((g) => g.map((S) => (S.id === i ? { ...S, ...m } : S)));
      },
      deleteProperty: (i) => {
        (V((m) => m.filter((g) => g.id !== i)), q((m) => m.filter((g) => g.propertyId !== i)));
      },
      payInvoice: (i) => {
        q((m) => m.map((g) => (g.id === i ? { ...g, status: "paid" } : g)));
      },
      addInvoice: (i, m, g) => {
        const S = K.find((M) => M.landlordId === X?.id) ?? K[0];
        q((M) => [
          ...M,
          {
            id: `i${Date.now()}`,
            tenantId: "t-new",
            tenantName: i,
            landlordId: S?.landlordId ?? X?.id ?? "l1",
            propertyId: S?.id ?? "p1",
            propertyTitle: S?.title ?? "—",
            unit: m,
            cycle: "Monthly",
            dueDate: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
            amount: g,
            status: "pending",
          },
        ]);
      },
      login: (i, m, g) => {
        const S = i.trim().toLowerCase(),
          M = B.find(
            (C) => (C.email.toLowerCase() === S || C.phone === i.trim()) && C.password === m,
          );
        return M
          ? (_(M),
            f(M.role),
            p("dashboard"),
            typeof window < "u" &&
              ((g ? localStorage : sessionStorage).setItem("dm_session", JSON.stringify(M)),
              (g ? sessionStorage : localStorage).removeItem("dm_session")),
            { ok: !0, role: M.role })
          : { ok: !1, error: "invalidCredentials" };
      },
      register: (i) => {
        if (i.role === "admin") return { ok: !1, error: "invalidCredentials" };
        if (B.some((S) => S.email.toLowerCase() === i.email.toLowerCase()))
          return { ok: !1, error: "emailTaken" };
        const m = { ...i, id: `u${Date.now()}` },
          g = [...B, m];
        return (
          Q(g),
          _(m),
          f(m.role),
          p("dashboard"),
          typeof window < "u" &&
            (localStorage.setItem("dm_users", JSON.stringify(g)),
            localStorage.setItem("dm_session", JSON.stringify(m))),
          { ok: !0, role: m.role }
        );
      },
      logout: () => {
        (_(null),
          p("home"),
          typeof window < "u" &&
            (localStorage.removeItem("dm_session"), sessionStorage.removeItem("dm_session")));
      },
      t: (i) => He[a][i] ?? He.en[i] ?? i,
    }),
    [a, s, d, x, e, z, K, u, X, B],
  );
  return Ge.jsx(ze.Provider, { value: ee, children: n });
}
function ia() {
  const n = b.useContext(ze);
  if (!n) throw new Error("useApp must be used within AppProvider");
  return n;
}
function ra(n) {
  return n.toLocaleString("en-US") + " Tsh";
}
export {
  na as A,
  Kt as B,
  qt as C,
  Xt as E,
  Gt as H,
  Qt as L,
  ta as M,
  aa as S,
  Wt as T,
  sa as W,
  oa as a,
  ea as b,
  $ as c,
  Zt as d,
  ra as f,
  Yt as t,
  ia as u,
};
