import { motion } from "framer-motion";
import { FiPlus, FiFilm, FiGrid, FiList, FiFilter, FiHeart } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import type { Dorama } from "../../types/types";
import DoramaCard from "./DoramaCard";
import { DoramaGridSkeleton } from "./DashboardSkeletons";

interface DoramaGridProps {
  doramas: Dorama[];
  selectedId: number | null;
  favoriteIds: number[];
  isFavoritesView?: boolean;
  onCreate: () => void;
  onSelect: (dorama: Dorama) => void;
  onEdit: (dorama: Dorama) => void;
  onDelete: (doramaId: number) => void;
  onToggleFavorite: (doramaId: number) => void;
  isLoading?: boolean;
}

function DoramaGrid({
  doramas,
  selectedId,
  favoriteIds,
  isFavoritesView = false,
  onCreate,
  onSelect,
  onEdit,
  onDelete,
  onToggleFavorite,
  isLoading = false,
}: DoramaGridProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return <DoramaGridSkeleton />;
  }

  // Calculate statistics
  const totalDoramas = doramas.length;
  const completedCount = doramas.filter(d => d.status === "completed").length;
  const watchingCount = doramas.filter(d => d.status === "watching").length;
  const planCount = doramas.filter(d => d.status === "plan_to_watch").length;
  const favoritesCount = doramas.filter((dorama) => favoriteIds.includes(dorama.id)).length;

  if (!doramas.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="theme-panel relative overflow-hidden rounded-3xl border border-dashed p-16 text-center backdrop-blur-xl"
      >
        {/* Background decorations */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/5 blur-3xl" />
        
        {/* Grid pattern */}
        <div className="theme-grid absolute inset-0" />

        <div className="relative space-y-6">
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
            <FiFilm className="w-12 h-12 text-violet-400" />
          </motion.div>
          
          <div className="space-y-2">
            <h3 className={`theme-text font-bold ${isFavoritesView ? "text-[2.4rem] tracking-tight" : "text-2xl"}`}>
              {isFavoritesView
                ? t("grid.noFavoritesYet")
                : selectedId
                  ? t("grid.noResultsFound")
                  : t("grid.collectionEmpty")}
            </h3>
            <p className={`mx-auto max-w-md ${isFavoritesView ? "theme-text-secondary text-[15px] leading-8" : "theme-text-muted"}`}>
              {isFavoritesView
                ? t("grid.noFavoritesText")
                : selectedId
                  ? t("grid.noResultsText")
                  : t("grid.collectionEmptyText")}
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            {selectedId ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="theme-soft theme-text-secondary inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-300 hover:bg-white/10 hover:text-[var(--text-primary)]"
              >
                <FiFilter className="w-4 h-4" />
                {t("grid.clearFilters")}
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onCreate}
                className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-300 ${
                  isFavoritesView
                    ? "bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500 shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40"
                    : "bg-gradient-to-r from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50"
                }`}
              >
                <FiPlus className="w-4 h-4" />
                {t("grid.addFirstDorama")}
              </motion.button>
            )}
          </div>

          {/* Tips section */}
          {!selectedId && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="theme-soft mx-auto max-w-md rounded-2xl border p-4"
            >
              <p className="theme-text-subtle mb-2 text-xs font-medium uppercase tracking-wider">{t("grid.quickTips")}</p>
              <ul className="theme-text-muted space-y-1.5 text-sm">
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-violet-400" />
                  {t("grid.quickTipOne")}
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-violet-400" />
                  {t("grid.quickTipTwo")}
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-violet-400" />
                  {t("grid.quickTipThree")}
                </li>
              </ul>
            </motion.div>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="theme-soft hidden flex-wrap items-center gap-3 rounded-2xl border p-3 backdrop-blur-xl sm:flex sm:p-4"
      >
        <div className="theme-text-muted flex items-center gap-2 text-sm">
          <FiGrid className="w-4 h-4 text-violet-400" />
          <span className="theme-text font-medium">{totalDoramas}</span>
          <span>{t("grid.total")}</span>
        </div>
        
        <div className="hidden h-6 w-px bg-white/10 sm:block" />
        
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
          <span className="theme-text-secondary flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            {t("grid.completedCount", { count: completedCount })}
          </span>
          <span className="theme-text-secondary flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-400" />
            {t("grid.watchingCount", { count: watchingCount })}
          </span>
          <span className="theme-text-secondary flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
            {t("grid.plannedCount", { count: planCount })}
          </span>
          <span className="theme-text-secondary flex items-center gap-1.5">
            <FiHeart className="w-3.5 h-3.5 text-rose-400" />
            {t("grid.favoritesCount", { count: favoritesCount })}
          </span>
        </div>
        
        <div className="theme-text-subtle ml-auto hidden items-center gap-2 text-xs sm:flex">
          <FiList className="w-3 h-3" />
          <span>{t("grid.itemsCount", { count: doramas.length })}</span>
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 sm:gap-4 lg:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4"
      >
        {doramas.map((dorama, index) => (
          <motion.div
            key={dorama.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.4, 
              delay: index * 0.03,
              ease: "easeOut"
            }}
            layout
          >
            <DoramaCard
              dorama={dorama}
              index={index}
              isSelected={selectedId === dorama.id}
              isFavorite={favoriteIds.includes(dorama.id)}
              onSelect={onSelect}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleFavorite={onToggleFavorite}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Footer Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="theme-soft theme-text-subtle flex flex-col gap-3 rounded-2xl border p-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:p-4"
      >
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span>{t("grid.showing", { count: doramas.length })}</span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t("grid.completedCount", { count: completedCount })}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-400" />
            {t("grid.watchingCount", { count: watchingCount })}
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
            {t("grid.plannedCount", { count: planCount })}
          </span>
          <span className="flex items-center gap-1">
            <FiHeart className="w-3 h-3 text-rose-400" />
            {t("grid.favoritesCount", { count: favoritesCount })}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="opacity-50">{t("grid.updated")}</span>
          <span className="theme-text">{new Date().toLocaleDateString()}</span>
        </div>
      </motion.div>
    </div>
  );
}

export default DoramaGrid;
