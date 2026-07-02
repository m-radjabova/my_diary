import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  FiArrowRight, 
  FiCheckCircle, 
  FiPlayCircle, 
  FiStar,
  FiMail,
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
  FiShield,
  FiBookOpen
} from "react-icons/fi";
import { getErrorMessage, loginUser, registerUser } from "../../api/auth";
import DecorativeSymbols, { type DecorativeSymbolItem } from "../../components/DecorativeSymbols";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import ThemeToggle from "../../components/ThemeToggle";
import useContextPro from "../../hooks/useContextPro";

const inputClassName =
  "theme-input w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition-all duration-300 focus:border-violet-400/50 focus:shadow-lg focus:shadow-violet-500/10";

const infoCardClassName =
  "theme-soft rounded-2xl border p-5 transition-all duration-300 hover:shadow-lg";

const authSymbols: DecorativeSymbolItem[] = [
  { emoji: "♥", x: "48%", y: "4%", delay: "0.8s", size: 14, opacity: 0.55 },
  { emoji: "❁", x: "97%", y: "42%", delay: "1.2s", size: 12, opacity: 0.5 },
  { emoji: "✿", x: "2%", y: "44%", delay: "0.6s", size: 18, opacity: 0.6 },
  { emoji: "◇", x: "50%", y: "96%", delay: "0.9s", size: 16, opacity: 0.4 },
  { emoji: "✦", x: "12%", y: "14%", delay: "1.4s", size: 16, opacity: 0.5 },
  { emoji: "♡", x: "88%", y: "10%", delay: "0.5s", size: 18, opacity: 0.55 },
  { emoji: "☾", x: "81%", y: "84%", delay: "1.1s", size: 16, opacity: 0.45 },
  { emoji: "✧", x: "23%", y: "82%", delay: "0.7s", size: 15, opacity: 0.55 },
];

function AuthPage() {
  const { t } = useTranslation();
  const { login } = useContextPro();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const authMutation = useMutation({
    mutationFn: async () =>
      mode === "login"
        ? loginUser({ email: form.email, password: form.password })
        : registerUser({ name: form.name, email: form.email, password: form.password }),
    onSuccess: (data) => {
      login(data);
    },
  });

  return (
    <div className="theme-page relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      {/* Background decorations */}
      <div className="absolute -top-60 -right-60 h-[600px] w-[600px] rounded-full bg-violet-500/20 blur-3xl" />
      <div className="absolute -bottom-60 -left-60 h-[600px] w-[600px] rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-violet-400/5 blur-3xl" />
      
      {/* Grid pattern */}
      <div className="theme-grid absolute inset-0" />

      <DecorativeSymbols items={authSymbols} />
      
      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-[1320px] items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="absolute right-0 top-0 z-20">
          <div className="flex items-center gap-2">
            <LanguageSwitcher compact />
            <ThemeToggle />
          </div>
        </div>

        {/* Left Section - Branding */}
        <motion.section
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="theme-panel-strong relative hidden rounded-3xl border p-10 backdrop-blur-xl sm:p-12 lg:block"
        >
          {/* Inner decoration */}
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-500 dark:text-violet-300"
            >
              <FiBookOpen className="w-4 h-4" />
              {t("common.appName")}
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="theme-text mt-6 max-w-[12ch] font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
            >
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {t("auth.keepEvery")}
              </span>
              <br />
              <span className="theme-text">{t("auth.favoriteDrama")}</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                {t("auth.inOnePlace")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="theme-text-muted mt-6 max-w-2xl text-base leading-relaxed"
            >
              {t("auth.heroDescription")}
            </motion.p>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 grid gap-4 sm:grid-cols-3"
            >
              <div className={`${infoCardClassName} group border-violet-400/25 bg-violet-500/10 hover:border-violet-400/45 hover:bg-violet-500/16 hover:shadow-violet-500/10`}>
                <FiCheckCircle className="text-2xl text-violet-400 group-hover:scale-110 transition-transform duration-300" />
                <p className="theme-text mt-4 text-lg font-semibold">{t("auth.watchedTracking")}</p>
                <p className="theme-text-muted mt-2 text-sm leading-relaxed">{t("auth.watchedTrackingDesc")}</p>
              </div>

              <div className={`${infoCardClassName} group border-sky-400/25 bg-sky-500/10 hover:border-sky-400/45 hover:bg-sky-500/16 hover:shadow-sky-500/10`}>
                <FiPlayCircle className="text-2xl text-sky-400 group-hover:scale-110 transition-transform duration-300" />
                <p className="theme-text mt-4 text-lg font-semibold">{t("auth.liveStatuses")}</p>
                <p className="theme-text-muted mt-2 text-sm leading-relaxed">{t("auth.liveStatusesDesc")}</p>
              </div>

              <div className={`${infoCardClassName} group border-amber-400/25 bg-amber-500/10 hover:border-amber-400/45 hover:bg-amber-500/16 hover:shadow-amber-500/10`}>
                <FiStar className="text-2xl text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                <p className="theme-text mt-4 text-lg font-semibold">{t("auth.ratingsNotes")}</p>
                <p className="theme-text-muted mt-2 text-sm leading-relaxed">{t("auth.ratingsNotesDesc")}</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Right Section - Auth Form */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="theme-panel-strong relative mx-auto w-full max-w-xl rounded-3xl border p-6 backdrop-blur-xl sm:p-8 lg:max-w-none"
          onSubmit={(event) => {
            event.preventDefault();
            authMutation.mutate();
          }}
        >
          {/* Form decoration */}
          <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            {/* Mode Toggle */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="theme-soft mb-8 flex rounded-xl border p-1.5"
            >
              <button
                type="button"
                className={`relative flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  mode === "login" 
                    ? "text-white" 
                    : "theme-text-muted hover:text-[var(--text-primary)]"
                }`}
                onClick={() => setMode("login")}
              >
                {mode === "login" && (
                  <motion.span
                    layoutId="authTab"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <FiShield className="w-4 h-4" />
                  {t("auth.login")}
                </span>
              </button>
              
              <button
                type="button"
                className={`relative flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  mode === "register" 
                    ? "text-white" 
                    : "theme-text-muted hover:text-[var(--text-primary)]"
                }`}
                onClick={() => setMode("register")}
              >
                {mode === "register" && (
                  <motion.span
                    layoutId="authTab"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <FiUser className="w-4 h-4" />
                  {t("auth.register")}
                </span>
              </button>
            </motion.div>

            <div className="space-y-6">
              {/* Header */}
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="theme-text text-3xl font-bold">
                  {mode === "login" ? t("auth.welcomeBack") : t("auth.createAccount")}
                </h2>
                <p className="theme-text-muted mt-2 text-sm">
                  {mode === "login"
                    ? t("auth.loginSubtitle")
                    : t("auth.registerSubtitle")}
                </p>
              </motion.div>

              <AnimatePresence mode="wait">
                {mode === "register" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2"
                  >
                    <label className="block space-y-2">
                      <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                        <FiUser className="w-4 h-4 text-violet-400" />
                        {t("auth.fullName")}
                      </span>
                      <input
                        value={form.name}
                        onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                        placeholder={t("auth.enterFullName")}
                        className={inputClassName}
                        required
                      />
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
              <label className="block space-y-2">
                <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                  <FiMail className="w-4 h-4 text-violet-400" />
                  {t("auth.emailAddress")}
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="your@email.com"
                  className={inputClassName}
                  required
                />
              </label>

              {/* Password */}
              <label className="block space-y-2">
                <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                  <FiLock className="w-4 h-4 text-violet-400" />
                  {t("auth.password")}
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                    placeholder={t("auth.minimumPassword")}
                    className={`${inputClassName} pr-12`}
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="theme-text-muted absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-300 hover:text-[var(--text-primary)]"
                  >
                    {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="theme-text-subtle mt-1 text-xs">
                  {mode === "login" ? t("auth.passwordLoginHint") : t("auth.passwordRegisterHint")}
                </p>
              </label>

              {/* Error */}
              <AnimatePresence>
                {authMutation.isError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/12 px-4 py-3 text-sm text-rose-600 dark:text-rose-200"
                  >
                    <FiShield className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    {getErrorMessage(authMutation.error)}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={authMutation.isPending}
                className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {authMutation.isPending ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    {mode === "login" ? t("auth.signIn") : t("auth.createNewAccount")}
                    <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>

              {/* Footer */}
              <p className="theme-text-subtle text-center text-xs">
                {t("auth.agreementPrefix")}{" "}
                <a href="#" className="text-violet-500 transition-colors hover:text-violet-400 dark:text-violet-400 dark:hover:text-violet-300">
                  {t("auth.terms")}
                </a>
                {" "}and{" "}
                <a href="#" className="text-violet-500 transition-colors hover:text-violet-400 dark:text-violet-400 dark:hover:text-violet-300">
                  {t("auth.privacy")}
                </a>
              </p>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  );
}

export default AuthPage;
