import { FiActivity, FiClock, FiRefreshCw, FiStar, FiTrendingUp, FiCalendar, FiAward, FiEye } from "react-icons/fi";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { Dorama } from "../../types/types";
import { STATUS_META, formatDate, formatRating, getAverageRating, getStatusLabel, getTotalRewatches, getTotalWatchedSessions } from "./dashboardUtils";
import { DashboardSidebarSkeleton } from "./DashboardSkeletons";

interface DashboardSidebarProps {
  doramas: Dorama[];
  isLoading?: boolean;
}

function DashboardSidebar({ doramas, isLoading = false }: DashboardSidebarProps) {
  const { t, i18n } = useTranslation();
  if (isLoading) {
    return <DashboardSidebarSkeleton />;
  }

  const totalDoramas = doramas.length;
  const averageRating = getAverageRating(doramas);
  const totalSessions = getTotalWatchedSessions(doramas);
  const totalRewatches = getTotalRewatches(doramas);
  const topRated = [...doramas]
    .filter((item) => item.rating !== null)
    .sort((left, right) => (right.rating ?? 0) - (left.rating ?? 0))
    .slice(0, 5);
  const recent = [...doramas]
    .sort((left, right) => new Date(right.updated_at).getTime() - new Date(left.updated_at).getTime())
    .slice(0, 4);

  const statCards = [
    {
      label: t("sidebar.totalDoramas"),
      value: totalDoramas,
      icon: FiActivity,
      gradient: "from-violet-500/20 to-purple-600/10",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
      textColor: "text-violet-600 dark:text-violet-300",
      shadow: "shadow-violet-500/20",
    },
    {
      label: t("sidebar.averageRating"),
      value: averageRating ? `${averageRating}/10` : t("common.noRating"),
      icon: FiStar,
      gradient: "from-amber-500/20 to-orange-600/10",
      iconBg: "bg-gradient-to-br from-amber-500 to-orange-600",
      textColor: "text-amber-600 dark:text-amber-300",
      shadow: "shadow-amber-500/20",
    },
    {
      label: t("sidebar.watchSessions"),
      value: totalSessions,
      icon: FiClock,
      gradient: "from-sky-500/20 to-blue-600/10",
      iconBg: "bg-gradient-to-br from-sky-500 to-blue-600",
      textColor: "text-sky-600 dark:text-sky-300",
      shadow: "shadow-sky-500/20",
    },
    {
      label: t("sidebar.rewatches"),
      value: totalRewatches,
      icon: FiRefreshCw,
      gradient: "from-rose-500/20 to-pink-600/10",
      iconBg: "bg-gradient-to-br from-rose-500 to-pink-600",
      textColor: "text-rose-600 dark:text-rose-300",
      shadow: "shadow-rose-500/20",
    },
  ];

  return (
    <aside className="space-y-4 sm:space-y-6">
      {/* Statistics Section */}
      <motion.section
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="theme-panel-strong relative overflow-hidden rounded-2xl p-4 shadow-2xl backdrop-blur-xl sm:p-6"
      >
        {/* Background decoration */}
        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
        
        <div className="relative">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30">
                <FiTrendingUp className="text-white w-4 h-4" />
              </div>
              <h2 className="theme-text text-lg font-semibold">{t("sidebar.overallStatistics")}</h2>
            </div>
            <motion.span 
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-500"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              {t("sidebar.live")}
            </motion.span>
          </div>

          <div className="grid gap-3">
            {statCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                className={`group theme-soft flex items-center justify-between gap-4 rounded-xl bg-gradient-to-br ${card.gradient} p-4 transition-all duration-300 hover:shadow-lg ${card.shadow}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg} shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                    <card.icon className="text-white w-4 h-4" />
                  </div>
                  <p className="theme-text-secondary text-sm font-medium">{card.label}</p>
                </div>
                <motion.strong 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                  className={`text-lg font-bold ${card.textColor}`}
                >
                  {card.value}
                </motion.strong>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Top Rated Section */}
      <motion.section
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="theme-panel-strong relative overflow-hidden rounded-2xl p-4 shadow-2xl backdrop-blur-xl sm:p-6"
      >
        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl" />
        
        <div className="relative">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/30">
              <FiAward className="text-white w-4 h-4" />
            </div>
            <h2 className="theme-text text-lg font-semibold">{t("sidebar.topRated")}</h2>
            <span className="theme-text-muted ml-auto text-xs">{t("sidebar.titlesCount", { count: topRated.length })}</span>
          </div>

          <div className="space-y-3">
            {topRated.length ? (
              topRated.map((dorama, index) => (
                <motion.div
                  key={dorama.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ 
                    scale: 1.02,
                    x: 4,
                    transition: { duration: 0.2 }
                  }}
                  className="theme-soft group relative flex items-center gap-3 rounded-xl p-3 transition-all duration-300"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold text-sm ${
                    index === 0 ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/30" :
                    index === 1 ? "bg-gradient-to-br from-slate-400 to-slate-500 text-white shadow-lg shadow-slate-400/20" :
                    index === 2 ? "bg-gradient-to-br from-amber-700 to-amber-800 text-white shadow-lg shadow-amber-700/20" :
                    "bg-[var(--theme-input)] text-[var(--theme-text-muted)]"
                  }`}>
                    {index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="theme-text truncate font-medium transition-colors group-hover:text-violet-500 dark:group-hover:text-violet-500">
                      {dorama.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_META[dorama.status].chipClassName}`}>
                        {getStatusLabel(dorama.status, t)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{formatRating(dorama.rating)}</span>
                    <span className="theme-text-subtle text-xs">⭐</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <FiStar className="theme-text-subtle mb-3 h-12 w-12" />
                <p className="theme-text-muted text-sm">{t("sidebar.noRatingsYet")}</p>
                <p className="theme-text-subtle mt-1 text-xs">{t("sidebar.addRatingsPrompt")}</p>
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* Recently Updated Section */}
      <motion.section
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="theme-panel-strong relative overflow-hidden rounded-2xl p-4 shadow-2xl backdrop-blur-xl sm:p-6"
      >
        <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
        
        <div className="relative">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/30">
              <FiCalendar className="text-white w-4 h-4" />
            </div>
            <h2 className="theme-text text-lg font-semibold">{t("sidebar.recentlyUpdated")}</h2>
            <span className="theme-text-muted ml-auto text-xs">{t("sidebar.recentCount", { count: recent.length })}</span>
          </div>

          <div className="space-y-3">
            {recent.map((dorama, index) => (
              <motion.div
                key={dorama.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.02,
                  y: -2,
                  transition: { duration: 0.2 }
                }}
                className="theme-soft group rounded-xl p-4 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="theme-text truncate font-medium transition-colors group-hover:text-sky-500 dark:group-hover:text-sky-300">
                        {dorama.title}
                      </p>
                      <span className="theme-text-subtle flex-shrink-0 text-xs">
                        {dorama.watched_count}x
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <FiEye className="theme-text-subtle h-3 w-3" />
                      <span className="theme-text-muted text-xs">{formatDate(dorama.updated_at, i18n.language)}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_META[dorama.status].chipClassName}`}>
                        {getStatusLabel(dorama.status, t)}
                      </span>
                    </div>
                  </div>
                </div>
                
                {dorama.note || dorama.description ? (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="theme-text-muted mt-3 border-t border-[var(--panel-border)] pt-3 text-sm line-clamp-2 transition-colors group-hover:text-[var(--text-secondary)]"
                  >
                    {dorama.note || dorama.description || t("sidebar.noReviewYet")}
                  </motion.p>
                ) : (
                  <p className="theme-text-subtle mt-3 border-t border-[var(--panel-border)] pt-3 text-sm italic">
                    {t("sidebar.noReviewYet")}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </aside>
  );
}

export default DashboardSidebar;
