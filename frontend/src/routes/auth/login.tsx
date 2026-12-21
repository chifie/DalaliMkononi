import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast, Toaster } from "sonner";
import {
  Home,
  Eye,
  EyeOff,
  LogIn,
  Mail,
  Lock,
  Loader2,
  AlertCircle,
  BadgeCheck,
  Smartphone,
  Shield,
  Wallet,
} from "lucide-react";
import { AppProvider, useApp } from "@/lib/app-context";
import type { TKey } from "@/lib/translations";

export const Route = createFileRoute("/auth/login")({
  head: () => ({
    meta: [
      { title: "Login — DalaliMkononi" },
      { name: "description", content: "Sign in to your DalaliMkononi account." },
    ],
  }),
  component: LoginRoute,
});

function LoginRoute() {
  return (
    <AppProvider>
      <LoginPage />
      <Toaster position="top-right" richColors />
    </AppProvider>
  );
}

function LoginPage() {
  const { t, login } = useApp();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [err, setErr] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!identifier.trim() || !password) {
      setErr(t("requiredField"));
      toast.error(t("requiredField"));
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
      void navigate({ to: "/" });
    }, 700);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2">
      {/* Left decorative panel */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-primary-deep via-teal-900 to-teal-900 text-white p-12 flex-col justify-between overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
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
          <h2 className="text-4xl font-bold leading-tight">{t("welcomeBack")}</h2>
          <p className="text-teal-100 text-lg">{t("signInSubtitle")}</p>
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
        <p className="relative text-xs text-teal-200">&copy; 2026 DalaliMkononi</p>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-bg-main">
        <div className="w-full max-w-md">
          <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
            <div>
              <h1 className="text-2xl font-bold text-text-primary dark:text-text-primary">
                {t("signIn")}
              </h1>
              <p className="mt-1 text-sm text-text-muted">{t("signInSubtitle")}</p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              {/* Identifier (email or phone) */}
              <div>
                <label className="text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block">
                  {t("emailOrPhone")}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="you@email.com or 0712345678"
                    autoComplete="username"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-medium text-text-secondary dark:text-text-secondary mb-1.5 block">
                  {t("password")}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-card dark:bg-card border border-border dark:border-border text-text-primary dark:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-text-muted"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me & Forgot password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-text-secondary dark:text-text-secondary">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="rounded accent-primary-deep"
                  />
                  {t("rememberMe")}
                </label>
                <button type="button" className="text-primary-deep hover:underline">
                  {t("forgotPassword")}
                </button>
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm bg-primary-deep hover:bg-primary-deep/80 text-white shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                {loading ? "..." : t("signIn")}
              </button>
            </form>

            {/* Switch to register */}
            <div className="text-center text-sm text-text-secondary dark:text-text-muted">
              {t("noAccount")}{" "}
              <Link to="/auth/register" className="text-primary-deep hover:underline font-medium">
                {t("signUp")}
              </Link>
            </div>

            {/* Demo accounts */}
            <div className="text-xs text-text-muted p-3 rounded-lg bg-bg-section dark:bg-card/50 border border-border dark:border-border">
              <p className="font-semibold mb-1">Demo accounts:</p>
              <p>Tenant: asha@dalali.tz / tenant123</p>
              <p>Landlord: juma@dalali.tz / landlord123</p>
              <p>Admin: admin@dalali.tz / admin123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
