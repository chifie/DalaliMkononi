import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { toast, Toaster } from "sonner";
import {
  Home,
  Eye,
  EyeOff,
  UserPlus,
  Mail,
  Lock,
  Loader2,
  AlertCircle,
  BadgeCheck,
  Smartphone,
  Shield,
  Wallet,
  User as UserIcon,
  Building2,
  Phone,
} from "lucide-react";
import { AppProvider, useApp, type Role } from "@/lib/app-context";
import type { TKey } from "@/lib/translations";

export const Route = createFileRoute("/auth/register")({
  head: () => ({
    meta: [
      { title: "Register — DalaliMkononi" },
      { name: "description", content: "Create your DalaliMkononi account." },
    ],
  }),
  component: RegisterRoute,
});

function RegisterRoute() {
  return (
    <AppProvider>
      <RegisterPage />
      <Toaster position="top-right" richColors />
    </AppProvider>
  );
}

function RegisterPage() {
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
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [err, setErr] = useState("");

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = t("requiredField");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = t("invalidEmail");
    if (!/^0[67]\d{8}$/.test(form.phone)) e.phone = t("invalidPhone");
    if (form.password.length < 6) e.password = t("passwordTooShort");
    if (form.confirm !== form.password) e.confirm = t("passwordsDontMatch");
    return e;
  }, [form, t]);

  const submit = (e: FormEvent) => {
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
        setErr(t(res.error as TKey));
        toast.error(t(res.error as TKey));
        return;
      }
      toast.success(`${t("welcome")}, ${form.fullName}!`);
    }, 700);
  };

  const show = (k: string) => touched[k] && errors[k];

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
      {/* Left decorative panel */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-teal-700 via-teal-800 to-teal-800 text-white p-12 flex-col justify-between overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity"
          >
            <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            DalaliMkononi
          </Link>
        </div>
        <div className="relative space-y-4">
          <h2 className="text-4xl font-bold leading-tight">
            {t("createAccount")}
          </h2>
          <p className="text-teal-100 text-lg">{t("signUpSubtitle")}</p>
          <div className="grid grid-cols-2 gap-3 mt-8 max-w-md">
            {[
              { icon: BadgeCheck, label: t("verified") },
              { icon: Smartphone, label: t("directPayments") },
              { icon: Shield, label: "Secure" },
              { icon: Wallet, label: t("noHiddenFees") },
            ].map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-3 rounded-lg bg-white/10 backdrop-blur"
              >
                <f.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-teal-200">
          &copy; 2026 DalaliMkononi
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-slate-50 dark:bg-slate-950">
        <div className="w-full max-w-md">
          <div className="space-y-5 animate-[fadeIn_0.3s_ease-out]">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {t("createAccount")}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {t("signUpSubtitle")}
              </p>
            </div>

            {/* Role selection */}
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t("chooseRole")}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {([
                  {
                    role: "tenant" as Role,
                    icon: UserIcon,
                    desc: t("tenantRoleDesc"),
                  },
                  {
                    role: "landlord" as Role,
                    icon: Building2,
                    desc: t("landlordRoleDesc"),
                  },
                ]).map((r) => (
                  <button
                    key={r.role}
                    type="button"
                    onClick={() => setForm({ ...form, role: r.role })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      form.role === r.role
                        ? "border-teal-700 bg-teal-50 dark:bg-teal-950/20 shadow-sm"
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <r.icon
                      className={`w-6 h-6 ${
                        form.role === r.role
                          ? "text-teal-700"
                          : "text-slate-500"
                      }`}
                    />
                    <p className="mt-2 font-semibold text-sm text-slate-900 dark:text-white">
                      {t(r.role)}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={submit} className="space-y-4">
              {/* Full name */}
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                  {t("fullName")}
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    onBlur={() =>
                      setTouched({ ...touched, fullName: true })
                    }
                    placeholder="Juma Hassan"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                </div>
                {show("fullName") ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                  {t("email")}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    onBlur={() =>
                      setTouched({ ...touched, email: true })
                    }
                    placeholder="you@email.com"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                </div>
                {show("email") ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.email}
                  </p>
                ) : null}
              </div>

              {/* Phone */}
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                  {t("phone")}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    onBlur={() =>
                      setTouched({ ...touched, phone: true })
                    }
                    placeholder="0712345678"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                </div>
                {show("phone") ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                  {t("password")}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    onBlur={() =>
                      setTouched({ ...touched, password: true })
                    }
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {show("password") ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.password}
                  </p>
                ) : null}
              </div>

              {/* Confirm password */}
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 block">
                  {t("confirmPassword")}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={form.confirm}
                    onChange={(e) =>
                      setForm({ ...form, confirm: e.target.value })
                    }
                    onBlur={() =>
                      setTouched({ ...touched, confirm: true })
                    }
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showConfirm ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {show("confirm") ? (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.confirm}
                  </p>
                ) : null}
              </div>

              {/* Error message */}
              {err ? (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]">
                  <AlertCircle className="w-4 h-4" />
                  {err}
                </div>
              ) : null}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-teal-700 hover:bg-teal-800 text-white shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UserPlus className="w-4 h-4" />
                )}
                {loading ? "..." : t("signUp")}
              </button>
            </form>

            {/* Switch to login */}
            <div className="text-center text-sm text-slate-600 dark:text-slate-400">
              {t("haveAccount")}{" "}
              <Link
                to="/auth/login"
                className="text-teal-700 hover:underline font-medium"
              >
                {t("signIn")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}