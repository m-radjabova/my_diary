import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  FiArrowLeft, 
  FiHeart, 
  FiPlayCircle, 
  FiStar, 
  FiUser,
  FiMail,
  FiBarChart2,
  FiCalendar,
  FiCheckCircle,
  FiTrendingUp,
  FiActivity,
  FiRefreshCw
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../../api/auth";
import { getDoramas } from "../../api/doramas";
import { changeMyPassword, deleteMyAvatar, updateCurrentUser, uploadMyAvatar } from "../../api/users";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import { ProfileStatsSkeleton } from "../../components/dashboard/DashboardSkeletons";
import ProfilePanel from "../../components/dashboard/ProfilePanel";
import useFavoriteDoramas from "../../hooks/useFavoriteDoramas";
import useContextPro from "../../hooks/useContextPro";
import { formatDate } from "../../components/dashboard/dashboardUtils";

// ─── Particle Background ─────────────────────────────────────────────────────
function ParticleField() {
  const particles = useMemo(() => 
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.3 + 0.1,
    })), []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-violet-400/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  iconBg: string;
  textColor: string;
  badge: string;
  index: number;
  progress?: number;
}

function StatCard({ label, value, icon: Icon, gradient, iconBg, textColor, badge, index, progress }: StatCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08, type: "spring", stiffness: 100 }}
      whileHover={{ 
        y: -6,
        scale: 1.03,
        transition: { duration: 0.2 }
      }}
      className={`theme-panel group relative overflow-hidden rounded-2xl border p-4 shadow-xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:border-white/20 sm:p-5 ${index === 4 ? "col-span-2 lg:col-span-1" : ""}`}
    >
      {/* Animated gradient background */}
      <motion.div 
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${gradient}`}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Shine effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute -top-10 -right-10 h-20 w-20 rounded-full bg-white/10 blur-xl" />
        <div className="absolute -bottom-10 -left-10 h-20 w-20 rounded-full bg-white/5 blur-xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <p className="theme-text-muted text-xs font-medium transition-colors group-hover:text-[var(--text-secondary)]">
              {label}
            </p>
            <p className={`text-2xl font-bold tracking-tight transition-all duration-300 group-hover:scale-105 origin-left sm:text-3xl ${textColor}`}>
              {value}
            </p>
          </div>
          <motion.div 
            whileHover={{ rotate: 12, scale: 1.15 }}
            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${iconBg} shadow-lg transform transition-all duration-300 group-hover:shadow-xl group-hover:shadow-current/30 sm:h-11 sm:w-11`}
          >
            <Icon className="h-4 w-4 text-white sm:h-5 sm:w-5" />
          </motion.div>
        </div>
        
        {/* Progress bar */}
        {progress !== undefined && (
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              className={`h-full rounded-full bg-gradient-to-r ${iconBg}`}
            />
          </div>
        )}
        
        <div className="mt-3 flex items-center gap-1.5">
          <span className="theme-text-subtle text-xs transition-colors group-hover:text-[var(--text-muted)]">
            {badge}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Profile Page ────────────────────────────────────────────────────────
function ProfilePage() {
  const { t, i18n } = useTranslation();
  const {
    state: { user, isLoggingOut },
    logout,
    setUser,
  } = useContextPro();
  const { favoriteIds, favoriteCount, syncFavorites } = useFavoriteDoramas(user?.id);

  const [profileForm, setProfileForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
  });
  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
  });
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    setProfileForm({
      name: user?.name ?? "",
      email: user?.email ?? "",
    });
  }, [user?.email, user?.name]);

  const doramasOverviewQuery = useQuery({
    queryKey: ["doramas", "overview"],
    queryFn: () =>
      getDoramas({
        page: 1,
        page_size: 200,
        sort: "recent",
      }),
  });

  const profileMutation = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
    },
  });

  const passwordMutation = useMutation({
    mutationFn: changeMyPassword,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      setPasswordForm({ current_password: "", new_password: "" });
    },
  });

  const avatarMutation = useMutation({
    mutationFn: uploadMyAvatar,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
    },
  });

  const removeAvatarMutation = useMutation({
    mutationFn: deleteMyAvatar,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
    },
  });

  const doramas = doramasOverviewQuery.data?.items ?? [];

  useEffect(() => {
    syncFavorites(doramas.map((item) => item.id));
  }, [doramas, syncFavorites]);

  const stats = useMemo(() => {
    const watched = doramas.filter((item) => item.status === "completed").length;
    const watching = doramas.filter((item) => item.status === "watching").length;
    const plan = doramas.filter((item) => item.status === "plan_to_watch").length;
    const favorites = doramas.filter((item) => favoriteIds.includes(item.id)).length;
    const total = doramas.length;

    return [
      { 
        label: t("profile.completed"), 
        value: watched, 
        icon: FiCheckCircle, 
        gradient: "from-emerald-500/20 to-emerald-600/10",
        iconBg: "from-emerald-500 to-emerald-600",
        textColor: "text-emerald-400",
        badge: `${watched} ✅`,
        progress: total > 0 ? (watched / total) * 100 : 0,
      },
      { 
        label: t("profile.watching"), 
        value: watching, 
        icon: FiPlayCircle, 
        gradient: "from-blue-500/20 to-blue-600/10",
        iconBg: "from-blue-500 to-blue-600",
        textColor: "text-blue-400",
        badge: `${watching} ▶️`,
        progress: total > 0 ? (watching / total) * 100 : 0,
      },
      { 
        label: t("profile.planToWatch"), 
        value: plan, 
        icon: FiHeart, 
        gradient: "from-amber-500/20 to-amber-600/10",
        iconBg: "from-amber-500 to-amber-600",
        textColor: "text-amber-400",
        badge: `${plan} 📋`,
        progress: total > 0 ? (plan / total) * 100 : 0,
      },
      { 
        label: t("profile.favorites"), 
        value: favorites, 
        icon: FiStar, 
        gradient: "from-rose-500/20 to-rose-600/10",
        iconBg: "from-rose-500 to-rose-600",
        textColor: "text-rose-400",
        badge: `${favorites} ⭐`,
        progress: total > 0 ? (favorites / total) * 100 : 0,
      },
    ];
  }, [doramas, favoriteIds, t]);

  return (
    <div className="theme-page min-h-screen">
      <DashboardHeader
        user={user}
        onLogout={() => logout()}
        isLogoutSubmitting={isLoggingOut}
        favoriteCount={favoriteCount}
      />

      <main className="mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-3 pb-28 pt-5 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8 lg:pt-0">
        {/* ─── Hero Section ─────────────────────────────────────────────── */}
        <motion.section
          ref={heroRef}
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="theme-panel-strong relative overflow-hidden rounded-3xl border p-4 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-12"
        >
          {/* Animated background layers */}
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/10 blur-3xl" />
          
          {/* Grid pattern */}
          <div className="theme-grid absolute inset-0" />
          
          {/* Floating particles */}
          <ParticleField />

          <div className="relative z-10">
            {/* Back button */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-4 hidden sm:block sm:mb-6"
            >
              <Link
                to="/dashboard"
                className="theme-soft theme-text-secondary inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-[var(--text-primary)] group"
              >
                <FiArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>{t("profile.backToDashboard")}</span>
              </Link>
            </motion.div>

            {/* Profile header */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-500 dark:text-violet-300"
                  >
                    <FiUser className="w-3 h-3" />
                    {t("profile.profile")}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-500"
                  >
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                    </span>
                    {t("profile.active")}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-500"
                  >
                    <FiTrendingUp className="w-3 h-3" />
                    {t("profile.doramasCount", { count: doramas.length })}
                  </motion.span>
                </div>

                <motion.h1 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="theme-text font-serif text-2xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                >
                  <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {user?.name ?? t("profile.profile")}
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="theme-text-secondary max-w-2xl text-sm font-light leading-relaxed sm:text-lg"
                >
                  {t("profile.manageProfile")}
                </motion.p>
              </div>

              {/* Email badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                whileHover={{ scale: 1.02 }}
                className="theme-soft flex w-full items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:border-white/20 sm:w-auto sm:px-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30">
                  <FiMail className="text-white w-4 h-4" />
                </div>
                <div>
                  <p className="theme-text-muted text-xs">{t("common.email")}</p>
                  <p className="theme-text break-all text-sm font-medium sm:break-normal">{user?.email}</p>
                </div>
              </motion.div>
            </div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-5 grid gap-3 border-t border-[var(--panel-border)] pt-5 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-4 sm:pt-6"
            >
              <div className="theme-text-muted flex items-center gap-2 text-sm">
                <FiCalendar className="w-4 h-4 text-violet-400" />
                <span>
                  {t("profile.joined", {
                    date: user?.created_at ? formatDate(user.created_at, i18n.language) : t("common.notAvailable"),
                  })}
                </span>
              </div>
              <div className="hidden h-6 w-px bg-white/10 sm:block" />
              <div className="theme-text-muted flex items-center gap-2 text-sm">
                <FiBarChart2 className="w-4 h-4 text-emerald-400" />
                <span>{t("profile.totalEntries", { count: doramas.length })}</span>
              </div>
              <div className="hidden h-6 w-px bg-white/10 sm:block" />
              <div className="theme-text-muted flex items-center gap-2 text-sm">
                <FiRefreshCw className="w-4 h-4 text-blue-400" />
                <span>{t("profile.updated", { date: formatDate(new Date().toISOString(), i18n.language) })}</span>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* ─── Stats Cards ─────────────────────────────────────────────── */}
        {doramasOverviewQuery.isPending ? (
          <ProfileStatsSkeleton />
        ) : (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="hidden grid-cols-2 gap-3 sm:grid sm:gap-4 lg:grid-cols-2 xl:grid-cols-4"
          >
            {stats.map((stat, index) => (
              <StatCard key={stat.label} {...stat} index={index} />
            ))}
          </motion.section>
        )}

        {/* Error */}
        <AnimatePresence>
          {doramasOverviewQuery.isError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-5 py-4 text-sm text-rose-700 backdrop-blur-sm dark:text-rose-200"
            >
              <div className="flex items-center gap-2">
                <FiActivity className="w-4 h-4 text-rose-400" />
                {getErrorMessage(doramasOverviewQuery.error)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── Profile Panel ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ProfilePanel
            user={user}
            profileForm={profileForm}
            passwordForm={passwordForm}
            profileError={profileMutation.isError ? getErrorMessage(profileMutation.error) : null}
            passwordError={passwordMutation.isError ? getErrorMessage(passwordMutation.error) : null}
            profileSuccess={profileMutation.isSuccess ? t("profile.profileUpdated") : null}
            passwordSuccess={passwordMutation.isSuccess ? t("profile.passwordUpdated") : null}
            isProfileSubmitting={profileMutation.isPending}
            isPasswordSubmitting={passwordMutation.isPending}
            isAvatarSubmitting={avatarMutation.isPending || removeAvatarMutation.isPending}
            onProfileChange={(field, value) => setProfileForm((current) => ({ ...current, [field]: value }))}
            onPasswordChange={(field, value) => setPasswordForm((current) => ({ ...current, [field]: value }))}
            onProfileSubmit={() => profileMutation.mutate(profileForm)}
            onPasswordSubmit={() => passwordMutation.mutate(passwordForm)}
            onAvatarUpload={(file) => avatarMutation.mutate(file)}
            onAvatarDelete={() => removeAvatarMutation.mutate()}
          />
        </motion.div>
      </main>
    </div>
  );
}

export default ProfilePage;
