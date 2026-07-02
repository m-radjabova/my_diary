import { FiBookmark, FiCheckCircle, FiPlayCircle, FiRefreshCw, FiTrendingUp, FiSmile } from "react-icons/fi";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { DashboardHeroSkeleton } from "./DashboardSkeletons";

interface DashboardHeroProps {
  userName: string;
  completedCount: number;
  watchingCount: number;
  planCount: number;
  rewatchCount: number;
  isLoading?: boolean;
}

function DashboardHero({
  userName,
  completedCount,
  watchingCount,
  planCount,
  rewatchCount,
  isLoading = false,
}: DashboardHeroProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return <DashboardHeroSkeleton />;
  }

  const totalCount = completedCount + watchingCount + planCount + rewatchCount;
  
  const cards = [
    {
      title: t("status.completed"),
      value: completedCount,
      icon: FiCheckCircle,
      gradient: "from-emerald-500/20 to-emerald-600/10",
      border: "border-emerald-500/20",
      iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      iconColor: "text-white",
      shadow: "shadow-emerald-500/20",
      progressColor: "bg-emerald-500",
    },
    {
      title: t("status.watching"),
      value: watchingCount,
      icon: FiPlayCircle,
      gradient: "from-blue-500/20 to-blue-600/10",
      border: "border-blue-500/20",
      iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
      iconColor: "text-white",
      shadow: "shadow-blue-500/20",
      progressColor: "bg-blue-500",
    },
    {
      title: t("status.plan_to_watch"),
      value: planCount,
      icon: FiBookmark,
      gradient: "from-amber-500/20 to-amber-600/10",
      border: "border-amber-500/20",
      iconBg: "bg-gradient-to-br from-amber-500 to-amber-600",
      iconColor: "text-white",
      shadow: "shadow-amber-500/20",
      progressColor: "bg-amber-500",
    },
    {
      title: t("common.rewatch"),
      value: rewatchCount,
      icon: FiRefreshCw,
      gradient: "from-rose-500/20 to-rose-600/10",
      border: "border-rose-500/20",
      iconBg: "bg-gradient-to-br from-rose-500 to-rose-600",
      iconColor: "text-white",
      shadow: "shadow-rose-500/20",
      progressColor: "bg-rose-500",
    },
  ];

  // Calculate percentage for progress bars
  const getPercentage = (value: number) => {
    return totalCount > 0 ? Math.round((value / totalCount) * 100) : 0;
  };

  return (
    <section className="space-y-4 sm:space-y-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="theme-panel-strong relative overflow-hidden rounded-[28px] border p-5 backdrop-blur-xl sm:rounded-[32px] sm:p-8"
      >
        {/* Background decoration */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/10 blur-3xl" />
        
        {/* Grid pattern overlay */}
        <div className="theme-grid absolute inset-0" />

        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-500 border border-violet-500/20">
                <FiTrendingUp className="w-3 h-3" />
                {t("dashboard.personalDashboard")}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-500 border border-emerald-500/20">
                <FiSmile className="w-3 h-3" />
                {t("dashboard.totalCount", { count: totalCount })}
              </span>
            </div>
            
            <h1 className="theme-text font-serif text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {t("dashboard.hello", { name: userName })} 👋
              </span>
            </h1>
            
            <p className="theme-text-secondary max-w-2xl text-base font-light sm:text-lg">
              {t("dashboard.organizeJourney")}
            </p>
          </div>

          {/* Animated decorative elements */}
          <div className="hidden md:flex items-center gap-2">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-violet-400/60"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ 
              y: -4,
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            className={`group relative overflow-hidden rounded-2xl border ${card.border} bg-gradient-to-br ${card.gradient} p-4 shadow-xl ${card.shadow} backdrop-blur-sm transition-all duration-300 hover:shadow-2xl sm:p-6`}
          >
            {/* Hover glow effect */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${card.gradient} blur-xl`} />
            
            {/* Content */}
            <div className="relative">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="theme-text-secondary text-xs font-medium sm:text-sm">{card.title}</p>
                  <p className="theme-text text-2xl font-bold tracking-tight sm:text-4xl">
                    {card.value}
                  </p>
                </div>
                <div className={`flex h-9 w-9 items-center justify-center rounded-2xl ${card.iconBg} shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-12 sm:w-12`}>
                  <card.icon className={`text-base sm:text-xl ${card.iconColor}`} />
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-[11px] sm:text-xs">
                  <span className="theme-text-muted">{t("dashboard.progress")}</span>
                  <span className="theme-text-secondary font-medium">{getPercentage(card.value)}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${getPercentage(card.value)}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className={`h-full rounded-full ${card.progressColor} transition-all duration-1000`}
                  />
                </div>
              </div>

              {/* Decorative number in background */}
              <div className="absolute -right-1 -bottom-1 text-5xl font-bold text-black/5 select-none sm:-right-2 sm:-bottom-2 sm:text-7xl dark:text-white/5">
                {card.value}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default DashboardHero;
