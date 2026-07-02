import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiUser, 
  FiMail, 
  FiLock, 
  FiKey, 
  FiSave, 
  FiCamera, 
  FiTrash2,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
  FiEye,
  FiEyeOff,
  FiEdit3,
  FiArrowRight
} from "react-icons/fi";
import type { ChangePasswordPayload, UpdateCurrentUserPayload, User } from "../../types/types";

interface ProfilePanelProps {
  user: User | null;
  profileForm: UpdateCurrentUserPayload & { name: string; email: string };
  passwordForm: ChangePasswordPayload;
  profileError: string | null;
  passwordError: string | null;
  profileSuccess?: string | null;
  passwordSuccess?: string | null;
  isProfileSubmitting: boolean;
  isPasswordSubmitting: boolean;
  isAvatarSubmitting: boolean;
  onProfileChange: (field: "name" | "email", value: string) => void;
  onPasswordChange: (field: "current_password" | "new_password", value: string) => void;
  onProfileSubmit: () => void;
  onPasswordSubmit: () => void;
  onAvatarUpload: (file: File) => void;
  onAvatarDelete: () => void;
}

const fieldClassName =
  "theme-input w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition-all duration-300 focus:border-violet-400/50 focus:shadow-lg focus:shadow-violet-500/10 focus:ring-1 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60";

const inputIconClass = "theme-text-subtle absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4";

function getPasswordStrength(password: string) {
  if (!password) {
    return {
      score: 0,
      label: "Password Strength",
      hint: "Start typing a new password",
      barClassName: "bg-white/10",
      textClassName: "text-slate-400",
      iconColor: "text-slate-500",
    };
  }

  let score = 0;

  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) {
    return {
      score: 20,
      label: "Very Weak",
      hint: "Use a longer and more complex password",
      barClassName: "bg-gradient-to-r from-rose-500 to-red-500",
      textClassName: "text-rose-300",
      iconColor: "text-rose-400",
    };
  }

  if (score === 2) {
    return {
      score: 40,
      label: "Weak",
      hint: "Add uppercase letters or numbers",
      barClassName: "bg-gradient-to-r from-orange-500 to-amber-500",
      textClassName: "text-orange-300",
      iconColor: "text-orange-400",
    };
  }

  if (score === 3) {
    return {
      score: 60,
      label: "Medium",
      hint: "Add a special character for better security",
      barClassName: "bg-gradient-to-r from-amber-400 to-yellow-400",
      textClassName: "text-amber-200",
      iconColor: "text-amber-400",
    };
  }

  if (score === 4) {
    return {
      score: 80,
      label: "Strong",
      hint: "Almost there, make it even longer",
      barClassName: "bg-gradient-to-r from-sky-400 to-cyan-400",
      textClassName: "text-sky-200",
      iconColor: "text-sky-400",
    };
  }

  return {
    score: 100,
    label: "Very Strong",
    hint: "Excellent password choice!",
    barClassName: "bg-gradient-to-r from-emerald-400 to-green-400",
    textClassName: "text-emerald-200",
    iconColor: "text-emerald-400",
  };
}

// ─── Floating Label Input ────────────────────────────────────────────────────
function FloatingInput({
  icon: Icon,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled,
  required,
  rightElement,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder: string;
  disabled?: boolean;
  required?: boolean;
  rightElement?: React.ReactNode;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;

  return (
    <div className="group relative">
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10">
        <Icon className={`w-4 h-4 transition-colors duration-300 ${isFocused ? "text-violet-400" : hasValue ? "text-violet-400/60" : "text-slate-500"}`} />
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`${fieldClassName} ${Icon ? "pl-10" : "pl-4"} ${rightElement ? "pr-12" : "pr-4"}`}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
      />
      {rightElement && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {rightElement}
        </div>
      )}
    </div>
  );
}

function ProfilePanel({
  user,
  profileForm,
  passwordForm,
  profileError,
  passwordError,
  profileSuccess,
  passwordSuccess,
  isProfileSubmitting,
  isPasswordSubmitting,
  isAvatarSubmitting,
  onProfileChange,
  onPasswordChange,
  onProfileSubmit,
  onPasswordSubmit,
  onAvatarUpload,
  onAvatarDelete,
}: ProfilePanelProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isHoveringAvatar, setIsHoveringAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const passwordStrength = getPasswordStrength(passwordForm.new_password);

  const handleAvatarClick = () => {
    if (isAvatarSubmitting) {
      return;
    }
    fileInputRef.current?.click();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="theme-panel-strong relative overflow-hidden rounded-3xl border p-4 shadow-2xl backdrop-blur-xl sm:p-8 lg:p-10"
    >
      {/* Background decorations */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/5 blur-3xl" />

      {/* Grid pattern */}
      <div className="theme-grid absolute inset-0" />

      <div className="relative">
        {/* ─── Header with Avatar ──────────────────────────────────────── */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col items-start gap-5 sm:mb-8 sm:flex-row sm:items-center sm:gap-6"
        >
          {/* Avatar */}
          <div 
            className="relative group shrink-0"
            onMouseEnter={() => setIsHoveringAvatar(true)}
            onMouseLeave={() => setIsHoveringAvatar(false)}
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative h-20 w-20 overflow-hidden rounded-2xl border-2 border-[var(--panel-border)] bg-gradient-to-br from-violet-500/20 to-purple-600/20 shadow-xl transition-all duration-300 group-hover:border-violet-400/40 group-hover:shadow-violet-500/20 sm:h-24 sm:w-24"
            >
              {user?.avatar_url ? (
                <img 
                  src={user.avatar_url} 
                  alt={user.name} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-3xl font-bold bg-gradient-to-br from-violet-400 to-purple-400 bg-clip-text text-transparent">
                    {user?.name?.slice(0, 1).toUpperCase() ?? "U"}
                  </span>
                </div>
              )}
              
              {/* Hover overlay with camera icon */}
              <AnimatePresence>
                {isHoveringAvatar && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm cursor-pointer gap-1"
                    onClick={handleAvatarClick}
                  >
                    <FiCamera className="w-6 h-6 text-white" />
                    <span className="text-[10px] text-white/80 font-medium">Change</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Online status indicator */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-[var(--input-bg)] bg-emerald-400"
            >
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
            </motion.div>
          </div>

          {/* User info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="theme-text text-xl font-bold sm:text-2xl">
                {user?.name || "User"}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/10 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-500">
                <FiCheckCircle className="w-3 h-3" />
                Active
              </span>
            </div>
            <p className="theme-text-muted mt-1.5 flex items-center gap-1.5 text-sm">
              <FiMail className="theme-text-subtle w-3.5 h-3.5" />
              {user?.email || "user@example.com"}
            </p>
            <p className="theme-text-subtle mt-1 flex items-center gap-1.5 text-xs">
              <FiUser className="w-3 h-3" />
              Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "N/A"}
            </p>
          </div>

          {/* Avatar actions */}
          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              disabled={isAvatarSubmitting}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  onAvatarUpload(file);
                  event.target.value = "";
                }
              }}
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleAvatarClick}
              disabled={isAvatarSubmitting}
              className="theme-soft theme-text-secondary flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-[var(--text-primary)] hover:shadow-lg hover:shadow-violet-500/5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <FiCamera className="w-4 h-4" />
              {isAvatarSubmitting ? "Uploading..." : "Upload"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onAvatarDelete}
              disabled={isAvatarSubmitting || !user?.avatar_url}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-300 transition-all duration-300 hover:border-rose-400/40 hover:bg-rose-500/20 hover:shadow-lg hover:shadow-rose-500/5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <FiTrash2 className="w-4 h-4" />
              {isAvatarSubmitting ? "Removing..." : "Remove"}
            </motion.button>
          </div>
        </motion.div>

        {/* ─── Profile & Password Forms ────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* ─── Profile Form ──────────────────────────────────────────── */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="theme-soft space-y-5 rounded-2xl border p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/15 sm:space-y-6 sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              onProfileSubmit();
            }}
          >
            <div className="flex items-center gap-3 border-b border-[var(--panel-border)] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30">
                <FiEdit3 className="text-white w-4 h-4" />
              </div>
              <div>
                <h3 className="theme-text text-lg font-semibold">Basic Information</h3>
                <p className="theme-text-muted text-xs">Update your personal details</p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                  <FiUser className="w-4 h-4 text-violet-400" />
                  Full Name
                </span>
                <FloatingInput
                  icon={FiUser}
                  value={profileForm.name}
                  onChange={(value) => onProfileChange("name", value)}
                  placeholder="Enter your full name"
                  disabled={isProfileSubmitting}
                  required
                />
              </label>

              <label className="block space-y-1.5">
                <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                  <FiMail className="w-4 h-4 text-violet-400" />
                  Email Address
                </span>
                <FloatingInput
                  icon={FiMail}
                  type="email"
                  value={profileForm.email}
                  onChange={(value) => onProfileChange("email", value)}
                  placeholder="your@email.com"
                  disabled={isProfileSubmitting}
                  required
                />
              </label>
            </div>

            <AnimatePresence>
              {profileError && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="flex items-center gap-2.5 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  <FiAlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span>{profileError}</span>
                </motion.div>
              )}
              {profileSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                >
                  <FiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{profileSuccess}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isProfileSubmitting}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/50 hover:from-violet-400 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {/* Shine effect */}
              <div className="absolute inset-0 w-full h-full">
                <div className="absolute -top-1/2 -left-1/2 w-48 h-48 bg-white/10 rounded-full blur-xl group-hover:animate-pulse" />
              </div>
              <FiSave className="w-4 h-4 relative z-10" />
              <span className="relative z-10">
                {isProfileSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Saving...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Save Profile
                    <FiArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </span>
                )}
              </span>
            </motion.button>
          </motion.form>

          {/* ─── Password Form ─────────────────────────────────────────── */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="theme-soft space-y-6 rounded-2xl border p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/15"
            onSubmit={(event) => {
              event.preventDefault();
              onPasswordSubmit();
            }}
          >
            <div className="flex items-center gap-3 border-b border-[var(--panel-border)] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/30">
                <FiShield className="text-white w-4 h-4" />
              </div>
              <div>
                <h3 className="theme-text text-lg font-semibold">Security</h3>
                <p className="theme-text-muted text-xs">Change your password</p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                  <FiLock className="w-4 h-4 text-amber-400" />
                  Current Password
                </span>
                <div className="relative">
                  <FiLock className={inputIconClass} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={passwordForm.current_password}
                    onChange={(event) => onPasswordChange("current_password", event.target.value)}
                    className={`${fieldClassName} pl-10 pr-12`}
                    placeholder="Enter current password"
                    disabled={isPasswordSubmitting}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isPasswordSubmitting}
                    className="theme-text-muted absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-300 hover:text-[var(--text-primary)] hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              <label className="block space-y-1.5">
                <span className="theme-text-secondary flex items-center gap-2 text-sm font-medium">
                  <FiKey className="w-4 h-4 text-amber-400" />
                  New Password
                </span>
                <div className="relative">
                  <FiKey className={inputIconClass} />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    minLength={6}
                    value={passwordForm.new_password}
                    onChange={(event) => onPasswordChange("new_password", event.target.value)}
                    className={`${fieldClassName} pl-10 pr-12`}
                    placeholder="Enter new password (min 6 chars)"
                    disabled={isPasswordSubmitting}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    disabled={isPasswordSubmitting}
                    className="theme-text-muted absolute right-3 top-1/2 -translate-y-1/2 transition-all duration-300 hover:text-[var(--text-primary)] hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {showNewPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </label>
            </div>

            {/* Password strength meter */}
            <div className="theme-soft rounded-xl border p-4 transition-all duration-300 hover:bg-white/[0.07]">
              <div className="flex items-center justify-between gap-3">
                <span className="theme-text-subtle text-xs font-medium uppercase tracking-[0.2em]">
                  Password Strength
                </span>
                <motion.span 
                  key={passwordStrength.label}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-sm font-semibold ${passwordStrength.textClassName}`}
                >
                  {passwordStrength.label}
                </motion.span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-950/70">
                <motion.div
                  animate={{ width: `${passwordStrength.score}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className={`h-full rounded-full ${passwordStrength.barClassName} relative`}
                >
                  {/* Shimmer */}
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] animate-shimmer" />
                </motion.div>
              </div>

              <motion.p 
                key={passwordStrength.hint}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`mt-3 text-sm flex items-center gap-1.5 ${passwordStrength.textClassName}`}
              >
                <FiShield className={`w-3 h-3 ${passwordStrength.textClassName}`} />
                {passwordStrength.hint}
              </motion.p>
            </div>

            <AnimatePresence>
              {passwordError && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="flex items-center gap-2.5 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                >
                  <FiAlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span>{passwordError}</span>
                </motion.div>
              )}
              {passwordSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="flex items-center gap-2.5 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
                >
                  <FiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{passwordSuccess}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isPasswordSubmitting}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-amber-400/20 bg-amber-500/10 px-6 py-3.5 text-sm font-semibold text-amber-300 shadow-lg shadow-amber-500/5 transition-all duration-300 hover:border-amber-400/40 hover:bg-amber-500/20 hover:shadow-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {/* Shine */}
              <div className="absolute inset-0 w-full h-full">
                <div className="absolute -top-1/2 -left-1/2 w-48 h-48 bg-amber-400/5 rounded-full blur-xl group-hover:animate-pulse" />
              </div>
              <FiKey className="w-4 h-4 relative z-10" />
              <span className="relative z-10">
                {isPasswordSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-4 h-4 border-2 border-amber-300/30 border-t-amber-300 rounded-full"
                    />
                    Changing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Change Password
                    <FiArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </span>
                )}
              </span>
            </motion.button>

            {/* Password requirements */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            className="theme-soft rounded-xl border p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <FiShield className="theme-text-subtle w-3.5 h-3.5" />
                <span className="theme-text-subtle text-xs font-medium uppercase tracking-wider">Requirements</span>
              </div>
              <ul className="space-y-2">
                {[
                  { label: "At least 6 characters long", met: passwordForm.new_password.length >= 6 },
                  { label: "Contains uppercase & lowercase letters", met: /[a-z]/.test(passwordForm.new_password) && /[A-Z]/.test(passwordForm.new_password) },
                  { label: "Contains at least one number", met: /\d/.test(passwordForm.new_password) },
                  { label: "Contains a special character", met: /[^A-Za-z0-9]/.test(passwordForm.new_password) },
                ].map((req) => (
                  <li key={req.label} className="flex items-center gap-2 text-xs">
                    <motion.div
                      animate={{ 
                        backgroundColor: req.met ? "rgb(52, 211, 153)" : "rgb(51, 65, 85)",
                        scale: req.met ? 1 : 0.9,
                      }}
                      className="w-3.5 h-3.5 rounded-full flex items-center justify-center"
                    >
                      {req.met && (
                        <motion.svg
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          className="w-2.5 h-2.5 text-white"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </motion.svg>
                      )}
                    </motion.div>
                    <span className={req.met ? "text-emerald-500" : "theme-text-muted"}>{req.label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </motion.section>
  );
}

export default ProfilePanel;
