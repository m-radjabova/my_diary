import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  FiCalendar, 
  FiStar, 
  FiInfo, 
  FiClock,
  FiEye,
  FiBookOpen,
  FiHeart,
  FiTrendingUp,
  FiPlay,
  FiCheckCircle,
  FiBookmark,
  FiMessageSquare,
  FiAward
} from "react-icons/fi";
import type { Dorama } from "../../types/types";
import { STATUS_META, formatDate, formatRating, getInitials, getStatusLabel } from "./dashboardUtils";
import { SpotlightPanelSkeleton } from "./DashboardSkeletons";

interface SpotlightPanelProps {
  dorama: Dorama | null;
  isFavorite?: boolean;
  onToggleFavorite?: (doramaId: number) => void;
  isLoading?: boolean;
}

function SpotlightPanel({
  dorama,
  isFavorite = false,
  onToggleFavorite,
  isLoading = false,
}: SpotlightPanelProps) {
  const { t, i18n } = useTranslation();
  if (isLoading) {
    return <SpotlightPanelSkeleton />;
  }

  if (!dorama) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="theme-panel relative overflow-hidden rounded-3xl border p-6 text-center backdrop-blur-xl sm:p-12"
      >
        {/* Background decorations */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/5 blur-3xl" />
        
        {/* Grid pattern */}
        <div className="theme-grid absolute inset-0" />

        <div className="relative space-y-4">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex rounded-full bg-gradient-to-br from-violet-500/20 to-purple-600/20 p-6"
          >
            <FiBookOpen className="w-12 h-12 text-violet-400" />
          </motion.div>
          
          <h3 className="theme-text text-2xl font-bold">{t("spotlight.noSelection")}</h3>
          <p className="theme-text-muted max-w-md mx-auto">
            {t("spotlight.noSelectionText")}
          </p>
          <div className="theme-text-subtle flex items-center justify-center gap-2 text-sm">
            <FiInfo className="w-4 h-4" />
            <span>{t("spotlight.getStarted")}</span>
          </div>
        </div>
      </motion.section>
    );
  }

  const statusMeta = STATUS_META[dorama.status];
  
  const getStatusIcon = () => {
    switch (dorama.status) {
      case "completed": return <FiCheckCircle className="w-4 h-4" />;
      case "watching": return <FiPlay className="w-4 h-4" />;
      case "plan_to_watch": return <FiBookmark className="w-4 h-4" />;
      default: return <FiClock className="w-4 h-4" />;
    }
  };

  const stats = [
    { label: t("common.rating"), value: formatRating(dorama.rating), icon: FiStar, color: "text-amber-400" },
    { label: t("common.watched"), value: `${dorama.watched_count}x`, icon: FiEye, color: "text-sky-400" },
    { label: t("common.year"), value: dorama.year || t("common.notAvailable"), icon: FiCalendar, color: "text-emerald-400" },
    { label: t("common.status"), value: getStatusLabel(dorama.status, t), icon: FiAward, color: "text-violet-400" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="theme-panel-strong relative overflow-hidden rounded-3xl border p-4 backdrop-blur-xl sm:p-8"
    >
      {/* Background decorations */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/5 blur-3xl" />

      {/* Grid pattern */}
      <div className="theme-grid absolute inset-0" />

      <div className="relative">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 flex flex-wrap items-center gap-3 border-b border-[var(--panel-border)] pb-4 sm:mb-6"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30">
            <FiTrendingUp className="text-white w-4 h-4" />
          </div>
          <div>
            <h3 className="theme-text-secondary text-sm font-semibold">{t("spotlight.spotlight")}</h3>
            <p className="theme-text-subtle text-xs">{t("spotlight.spotlightSubtitle")}</p>
          </div>
          <motion.span 
            animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="ml-auto hidden items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-500 sm:inline-flex"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet-400" />
            </span>
            {t("sidebar.live")}
          </motion.span>
        </motion.div>

        <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)] sm:gap-6">
          {/* Poster Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="theme-panel group relative overflow-hidden rounded-2xl border shadow-xl"
          >
            {dorama.poster_url ? (
              <motion.img 
                src={dorama.poster_url} 
                alt={dorama.title} 
                className="aspect-[0.7] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
              />
            ) : (
              <div className="flex aspect-[0.7] items-end bg-gradient-to-br from-violet-300/45 via-[rgba(255,255,255,0.9)] to-[rgba(225,232,255,0.95)] p-6 dark:from-violet-900/40 dark:via-slate-900 dark:to-slate-950">
                <div className="space-y-3">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/40 bg-white/75 text-2xl font-black text-violet-600 backdrop-blur-md shadow-lg dark:border-white/20 dark:bg-white/10 dark:text-white">
                    {getInitials(dorama.title)}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 drop-shadow-lg dark:text-white">
                    {dorama.title}
                  </h2>
                </div>
              </div>
            )}

            {/* Status badge overlay */}
            <div className="absolute top-4 left-4">
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${statusMeta.chipClassName}`}
              >
                {getStatusIcon()}
                {getStatusLabel(dorama.status, t)}
              </motion.span>
            </div>

            {/* Rating overlay */}
            <div className="absolute bottom-4 right-4">
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="flex items-center gap-1.5 rounded-full border border-amber-400/20 bg-[rgba(255,255,255,0.92)] px-3 py-1.5 backdrop-blur-md dark:bg-black/60"
              >
                <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{formatRating(dorama.rating)}</span>
              </motion.div>
            </div>

            {/* Gradient overlay for readability */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent opacity-0 dark:opacity-100" />
          </motion.div>

          {/* Content Section */}
          <div className="space-y-6">
            {/* Title & Description */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h2 className="theme-text text-2xl font-bold tracking-tight sm:text-3xl">
                  {dorama.title}
                </h2>
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => onToggleFavorite?.(dorama.id)}
                  className={`w-full shrink-0 rounded-full border px-3 py-2 transition-all duration-300 sm:w-auto ${
                    isFavorite
                      ? "border-rose-400/40 bg-rose-500/15 text-rose-700 shadow-lg shadow-rose-500/20 dark:text-rose-200"
                      : "theme-soft theme-text-secondary hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-500"
                  }`}
                  aria-label={isFavorite ? t("card.removeFavorite") : t("card.addFavorite")}
                  title={isFavorite ? t("card.removeFavorite") : t("card.addFavorite")}
                >
                  <span className="flex items-center justify-center gap-2">
                    <FiHeart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
                    <span className="text-sm font-medium">
                      {isFavorite ? t("card.favorite") : t("card.addFavorite")}
                    </span>
                  </span>
                </motion.button>
              </div>
              
              {dorama.description && (
                <p className="theme-text-muted mt-3 text-sm leading-relaxed">
                  {dorama.description}
                </p>
              )}
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="theme-soft flex flex-col items-center rounded-xl border p-3 text-center transition-all duration-300 hover:shadow-lg"
                  >
                    <Icon className={`w-4 h-4 ${stat.color} mb-1`} />
                    <span className="theme-text text-lg font-bold">{stat.value}</span>
                    <span className="theme-text-muted text-xs">{stat.label}</span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Review Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="theme-soft rounded-2xl border p-5 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-600/20">
                  <FiMessageSquare className="w-4 h-4 text-violet-400" />
                </div>
                <h3 className="theme-text text-sm font-semibold">{t("spotlight.myReview")}</h3>
                {dorama.note && (
                  <span className="theme-text-subtle ml-auto text-xs">{t("spotlight.updatedRecently")}</span>
                )}
              </div>
              <p className="theme-text-muted text-sm leading-relaxed">
                {dorama.note || 
                  <span className="theme-text-subtle italic">{t("spotlight.reviewPlaceholder")}</span>}
              </p>
            </motion.div>

            {/* Details Grid */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid gap-3 sm:grid-cols-2"
            >
              <div className="theme-soft rounded-xl border p-4 transition-all duration-300">
                <div className="theme-text-muted flex items-center gap-2 text-xs">
                  <FiClock className="w-3 h-3" />
                  {t("spotlight.lastUpdated")}
                </div>
                <p className="theme-text mt-1 text-sm font-medium">{formatDate(dorama.updated_at, i18n.language)}</p>
              </div>
              <div className="theme-soft rounded-xl border p-4 transition-all duration-300">
                <div className="theme-text-muted flex items-center gap-2 text-xs">
                  <FiCalendar className="w-3 h-3" />
                  {t("spotlight.created")}
                </div>
                <p className="theme-text mt-1 text-sm font-medium">{formatDate(dorama.created_at, i18n.language)}</p>
              </div>
              <div className="theme-soft rounded-xl border p-4 transition-all duration-300">
                <div className="theme-text-muted flex items-center gap-2 text-xs">
                  <FiInfo className="w-3 h-3" />
                  {t("common.status")}
                </div>
                <p className="theme-text mt-1 text-sm font-medium">{getStatusLabel(dorama.status, t)}</p>
              </div>
              <div className="theme-soft rounded-xl border p-4 transition-all duration-300">
                <div className="theme-text-muted flex items-center gap-2 text-xs">
                  <FiHeart className="w-3 h-3 text-rose-400" />
                  {t("spotlight.favoriteStatus")}
                </div>
                <p className={`mt-1 text-sm font-medium ${isFavorite ? "text-rose-500 dark:text-rose-300" : "theme-text-secondary"}`}>
                  {isFavorite ? t("spotlight.savedInFavorites") : t("spotlight.notInFavorites")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default SpotlightPanel;
