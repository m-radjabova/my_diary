import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiPlus, FiFilm, FiGrid, FiList, FiFilter, FiHeart, FiStar, FiEye, FiClock, FiEdit3, FiTrash2, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import type { Dorama, DoramaStatus } from "../../types/types";
import DoramaCard from "./DoramaCard";
import { formatRating, getInitials, getPosterTone, getStatusLabel, STATUS_META } from "./dashboardUtils";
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

type DoramaViewMode = "grid" | "list";

const STATUS_FILTERS: (DoramaStatus | "all")[] = [
  "all",
  "watching",
  "completed",
  "plan_to_watch",
  "on_hold",
  "dropped",
];

function DoramaListRow({
  dorama,
  index,
  isSelected,
  isFavorite,
  onSelect,
  onEdit,
  onDelete,
  onToggleFavorite,
}: {
  dorama: Dorama;
  index: number;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (dorama: Dorama) => void;
  onEdit: (dorama: Dorama) => void;
  onDelete: (doramaId: number) => void;
  onToggleFavorite: (doramaId: number) => void;
}) {
  const { t } = useTranslation();
  const statusMeta = STATUS_META[dorama.status];
  const previewText = dorama.description || dorama.note || t("card.noDescription");

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.025 }}
      className={`theme-panel group overflow-hidden rounded-[24px] border transition-all duration-300 ${
        isSelected
          ? "border-violet-400/45 shadow-[0_20px_60px_rgba(139,92,246,0.16)] ring-1 ring-violet-400/25"
          : "border-[var(--panel-border)] hover:border-[color:rgba(148,163,184,0.35)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.10)] dark:border-white/10"
      }`}
    >
      <div className="flex flex-col gap-4 p-4 sm:p-5 xl:flex-row xl:items-center">
        <button
          type="button"
          onClick={() => onSelect(dorama)}
          className="flex min-w-0 flex-1 items-center gap-4 text-left"
        >
          {/* Poster thumbnail */}
          <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:border-white/10 dark:bg-white/5 dark:shadow-none">
            {dorama.poster_url ? (
              <img src={dorama.poster_url} alt={dorama.title} className="h-full w-full object-cover" />
            ) : (
              <div className={`flex h-full w-full items-end bg-gradient-to-br ${getPosterTone(index)} p-2.5`}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-sm font-black text-white">
                  {getInitials(dorama.title)}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="theme-text line-clamp-1 text-base font-semibold sm:text-lg">{dorama.title}</h3>
              {isFavorite ? <FiHeart className="h-4 w-4 shrink-0 fill-rose-400 text-rose-400" /> : null}
            </div>
            <p className="theme-text-muted mt-1 line-clamp-2 text-sm leading-6">{previewText}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusMeta.chipClassName}`}>
                <span className={`h-2 w-2 rounded-full ${statusMeta.dotClassName}`} />
                {getStatusLabel(dorama.status, t)}
              </span>
              <span className="theme-soft theme-text-secondary inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium">
                <FiStar className="h-3.5 w-3.5 text-amber-400" />
                {formatRating(dorama.rating)}
              </span>
              {dorama.year ? (
                <span className="theme-soft theme-text-secondary inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium">
                  <FiClock className="h-3.5 w-3.5" />
                  {dorama.year}
                </span>
              ) : null}
              <span className="theme-soft theme-text-secondary inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium">
                <FiEye className="h-3.5 w-3.5" />
                {dorama.watched_count}x
              </span>
            </div>
          </div>
        </button>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 xl:min-w-[200px]">
          <button
            type="button"
            onClick={() => onToggleFavorite(dorama.id)}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 ${
              isFavorite
                ? "border-rose-400/40 bg-rose-500/15 text-rose-500"
                : "theme-soft theme-text-secondary hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-500"
            }`}
            aria-label={isFavorite ? t("card.removeFavorite") : t("card.addFavorite")}
            title={isFavorite ? t("card.removeFavorite") : t("card.addFavorite")}
          >
            <FiHeart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => onEdit(dorama)}
            className="theme-soft theme-text inline-flex h-11 w-11 items-center justify-center rounded-2xl border text-sm font-semibold transition-all duration-300 hover:border-violet-400/35 hover:bg-violet-500/10 hover:text-violet-600"
            aria-label={t("common.edit")}
            title={t("common.edit")}
          >
            <FiEdit3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(dorama.id)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-sm font-semibold text-rose-600 transition-all duration-300 hover:border-rose-400/35 hover:bg-rose-500/15"
            aria-label={t("common.delete")}
            title={t("common.delete")}
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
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
  const [viewMode, setViewMode] = useState<DoramaViewMode>("grid");
  const [statusFilter, setStatusFilter] = useState<DoramaStatus | "all">("all");

  useEffect(() => {
    const savedView = window.localStorage.getItem("dorama-grid-view");
    if (savedView === "grid" || savedView === "list") {
      setViewMode(savedView);
    }
  }, []);

  function handleViewModeChange(mode: DoramaViewMode) {
    setViewMode(mode);
    window.localStorage.setItem("dorama-grid-view", mode);
  }

  if (isLoading) {
    return <DoramaGridSkeleton />;
  }

  // Filter doramas by status
  const filteredDoramas = statusFilter === "all"
    ? doramas
    : doramas.filter(d => d.status === statusFilter);

  // Calculate statistics
  const totalDoramas = doramas.length;
  const completedCount = doramas.filter(d => d.status === "completed").length;
  const watchingCount = doramas.filter(d => d.status === "watching").length;
  const planCount = doramas.filter(d => d.status === "plan_to_watch").length;
  const onHoldCount = doramas.filter(d => d.status === "on_hold").length;
  const droppedCount = doramas.filter(d => d.status === "dropped").length;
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
      {/* ── Mobile view toggle ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="theme-soft flex items-center justify-between rounded-2xl border p-2.5 backdrop-blur-xl sm:hidden"
      >
        <div>
          <p className="theme-text-subtle text-[10px] font-semibold uppercase tracking-[0.22em]">{t("dashboard.currentView")}</p>
          <p className="theme-text mt-1 text-sm font-medium">{t("grid.itemsCount", { count: filteredDoramas.length })}</p>
        </div>

        <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <button
            type="button"
            onClick={() => handleViewModeChange("grid")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300 ${
              viewMode === "grid"
                ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                : "theme-text-subtle hover:bg-white/8 hover:text-[var(--text-primary)]"
            }`}
          >
            <FiGrid className="h-3.5 w-3.5" />
            <span>{t("grid.cardView")}</span>
          </button>
          <button
            type="button"
            onClick={() => handleViewModeChange("list")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300 ${
              viewMode === "list"
                ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                : "theme-text-subtle hover:bg-white/8 hover:text-[var(--text-primary)]"
            }`}
          >
            <FiList className="h-3.5 w-3.5" />
            <span>{t("grid.listView")}</span>
          </button>
        </div>
      </motion.div>

      {/* ── Stats Bar + Status Filters + View Toggle ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="theme-soft hidden flex-col gap-3 rounded-2xl border p-3 backdrop-blur-xl sm:flex sm:p-4"
      >
        {/* Top row: stats + view toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="theme-text-muted flex items-center gap-2 text-sm">
              <FiGrid className="w-4 h-4 text-violet-400" />
              <span className="theme-text font-semibold">{totalDoramas}</span>
              <span className="theme-text-muted">{t("grid.total")}</span>
            </div>
            
            <div className="hidden h-5 w-px bg-white/10 sm:block" />
            
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm">
              <span className="theme-text-secondary flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                {completedCount}
              </span>
              <span className="theme-text-secondary flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-blue-400" />
                {watchingCount}
              </span>
              <span className="theme-text-secondary flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
                {planCount}
              </span>
              <span className="theme-text-secondary flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-rose-400" />
                {onHoldCount}
              </span>
              <span className="theme-text-secondary flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-slate-400" />
                {droppedCount}
              </span>
              <span className="theme-text-secondary flex items-center gap-1.5">
                <FiHeart className="w-3.5 h-3.5 text-rose-400" />
                {favoritesCount}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <button
                type="button"
                onClick={() => handleViewModeChange("grid")}
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                    : "theme-text-subtle hover:bg-white/8 hover:text-[var(--text-primary)]"
                }`}
              >
                <FiGrid className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{t("grid.cardView")}</span>
              </button>
              <button
                type="button"
                onClick={() => handleViewModeChange("list")}
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                    : "theme-text-subtle hover:bg-white/8 hover:text-[var(--text-primary)]"
                }`}
              >
                <FiList className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{t("grid.listView")}</span>
              </button>
            </div>

            <div className="theme-text-subtle hidden items-center gap-2 text-xs lg:flex">
              {viewMode === "grid" ? <FiGrid className="w-3 h-3" /> : <FiList className="w-3 h-3" />}
              <span>{t("grid.itemsCount", { count: filteredDoramas.length })}</span>
            </div>
          </div>
        </div>

        {/* Bottom row: quick status filter pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((status) => {
            const isActive = statusFilter === status;
            const count = status === "all" 
              ? totalDoramas 
              : doramas.filter(d => d.status === status).length;
            
            let pillStyle = "";
            if (isActive) {
              switch (status) {
                case "all": pillStyle = "bg-violet-500/20 border-violet-400/40 text-violet-300"; break;
                case "watching": pillStyle = "bg-sky-500/20 border-sky-400/40 text-sky-300"; break;
                case "completed": pillStyle = "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"; break;
                case "plan_to_watch": pillStyle = "bg-amber-500/20 border-amber-400/40 text-amber-300"; break;
                case "on_hold": pillStyle = "bg-rose-500/20 border-rose-400/40 text-rose-300"; break;
                case "dropped": pillStyle = "bg-slate-500/20 border-slate-400/40 text-slate-300"; break;
              }
            } else {
              pillStyle = "border-[var(--panel-border)] text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]";
            }

            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-200 ${pillStyle}`}
              >
                {status !== "all" && (
                  <span className={`h-1.5 w-1.5 rounded-full ${
                    status === "watching" ? "bg-sky-400" :
                    status === "completed" ? "bg-emerald-400" :
                    status === "plan_to_watch" ? "bg-amber-400" :
                    status === "on_hold" ? "bg-rose-400" :
                    "bg-slate-400"
                  }`} />
                )}
                {status === "all" ? t("status.allDoramas") : getStatusLabel(status, t)}
                <span className={`ml-0.5 text-[10px] opacity-60 ${isActive ? "opacity-80" : ""}`}>
                  {count}
                </span>
                {isActive && status !== "all" && (
                  <FiX 
                    className="h-3 w-3 ml-0.5 hover:opacity-80" 
                    onClick={(e) => { e.stopPropagation(); setStatusFilter("all"); }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* ── Grid View ── */}
      {viewMode === "grid" ? (
        <>
          {filteredDoramas.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="theme-soft flex flex-col items-center justify-center gap-4 rounded-2xl border p-12 text-center"
            >
              <FiFilter className="w-8 h-8 text-violet-400/60" />
              <div>
                <p className="theme-text font-semibold">{t("grid.noResultsFound")}</p>
                <p className="theme-text-muted mt-1 text-sm">{t("grid.noResultsText")}</p>
              </div>
              <button
                type="button"
                onClick={() => setStatusFilter("all")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-400 transition-all duration-300 hover:bg-violet-500/20"
              >
                <FiX className="w-3.5 h-3.5" />
                {t("grid.clearFilters")}
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 sm:gap-4 lg:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4"
            >
              {filteredDoramas.map((dorama, index) => (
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
          )}
        </>
      ) : (
        /* ── List View ── */
        <>
          {filteredDoramas.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="theme-soft flex flex-col items-center justify-center gap-4 rounded-2xl border p-12 text-center"
            >
              <FiFilter className="w-8 h-8 text-violet-400/60" />
              <div>
                <p className="theme-text font-semibold">{t("grid.noResultsFound")}</p>
                <p className="theme-text-muted mt-1 text-sm">{t("grid.noResultsText")}</p>
              </div>
              <button
                type="button"
                onClick={() => setStatusFilter("all")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-400 transition-all duration-300 hover:bg-violet-500/20"
              >
                <FiX className="w-3.5 h-3.5" />
                {t("grid.clearFilters")}
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              {filteredDoramas.map((dorama, index) => (
                <DoramaListRow
                  key={dorama.id}
                  dorama={dorama}
                  index={index}
                  isSelected={selectedId === dorama.id}
                  isFavorite={favoriteIds.includes(dorama.id)}
                  onSelect={onSelect}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </motion.div>
          )}
        </>
      )}

      {/* ── Footer Stats ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="theme-soft theme-text-subtle flex flex-col gap-3 rounded-2xl border p-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:p-4"
      >
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span>{t("grid.showing", { count: filteredDoramas.length })}</span>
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