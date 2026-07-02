import type { JSX } from "react";
import { useTranslation } from "react-i18next";
import type { DoramaStatus } from "../../types/types";
import { STATUS_META, getStatusLabel, type DashboardSort } from "./dashboardUtils";
import { DashboardFiltersSkeleton } from "./DashboardSkeletons";
import { 
  FiGrid, 
  FiStar, 
  FiClock, 
  FiRefreshCw, 
  FiArrowUp,
  FiTrendingUp
} from "react-icons/fi";

interface DashboardFiltersProps {
  activeStatus: DoramaStatus | "all";
  activeSort: DashboardSort;
  resultCount: number;
  onStatusChange: (status: DoramaStatus | "all") => void;
  onSortChange: (sort: DashboardSort) => void;
  isLoading?: boolean;
}

const activeStatusClassNames: Record<DoramaStatus, string> = {
  watching:
    "border-sky-500/45 bg-sky-500/18 text-sky-900 shadow-lg shadow-sky-500/15 ring-1 ring-sky-400/25 dark:text-dark",
  completed:
    "border-violet-500/45 bg-violet-500/18 text-violet-900 shadow-lg shadow-violet-500/15 ring-1 ring-violet-400/25 dark:text-dark",
  plan_to_watch:
    "border-amber-500/45 bg-amber-400/22 text-amber-900 shadow-lg shadow-amber-500/15 ring-1 ring-amber-400/25 dark:text-dark",
  on_hold:
    "border-rose-500/45 bg-rose-500/18 text-rose-900 shadow-lg shadow-rose-500/15 ring-1 ring-rose-400/25 dark:text-dark",
  dropped:
    "border-slate-500/45 bg-slate-400/20 text-slate-900 shadow-lg shadow-slate-500/10 ring-1 ring-slate-400/20 dark:text-dark",
};

function DashboardFilters({
  activeStatus,
  activeSort,
  resultCount,
  onStatusChange,
  onSortChange,
  isLoading = false,
}: DashboardFiltersProps) {
  const { t } = useTranslation();
  const sortOptions: { value: DashboardSort; label: string; icon: JSX.Element }[] = [
    { value: "recent", label: t("common.recent"), icon: <FiClock className="w-4 h-4" /> },
    { value: "rating", label: t("common.topRated"), icon: <FiStar className="w-4 h-4" /> },
    { value: "rewatch", label: t("common.mostRewatched"), icon: <FiRefreshCw className="w-4 h-4" /> },
    { value: "title", label: "A-Z", icon: <FiArrowUp className="w-4 h-4" /> },
  ];

  if (isLoading) {
    return <DashboardFiltersSkeleton />;
  }

  return (
    <section className="theme-panel relative overflow-hidden rounded-3xl border p-4 backdrop-blur-xl shadow-2xl shadow-black/10 sm:p-6">
      {/* Background gradient orbs */}
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between xl:gap-5">
        {/* Status Filters */}
        <div className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <button
            type="button"
            onClick={() => onStatusChange("all")}
              className={`group relative flex shrink-0 snap-start items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-300 sm:px-4 ${
                activeStatus === "all"
                  ? "border-violet-500/45 bg-violet-500/18 text-violet-900 shadow-lg shadow-violet-500/15 ring-1 ring-violet-400/25 scale-105 dark:text-white"
                  : "theme-soft theme-text-secondary hover:text-[var(--text-primary)] hover:scale-105 border"
              }`}
          >
            <FiGrid className="w-4 h-4" />
            {t("common.all")}
            {activeStatus === "all" && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500" />
              </span>
            )}
          </button>

          {Object.entries(STATUS_META).map(([status, meta]) => (
            <button
              key={status}
              type="button"
              onClick={() => onStatusChange(status as DoramaStatus)}
              className={`group relative flex shrink-0 snap-start items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-300 sm:px-4 ${
                activeStatus === status
                  ? `${activeStatusClassNames[status as DoramaStatus]} scale-105`
                  : "theme-soft theme-text-secondary hover:text-[var(--text-primary)] hover:scale-105 border"
              }`}
            >
              <span className={`text-lg ${activeStatus === status ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`}>
                {(meta as { icon?: JSX.Element }).icon ?? '📺'}
              </span>
              {getStatusLabel(status as DoramaStatus, t)}
              {activeStatus === status && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500" />
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Results & Sort */}
        <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center xl:w-auto">
          <div className="theme-soft flex items-center justify-center gap-2 rounded-full border px-3 py-1.5 sm:justify-start">
            <FiTrendingUp className="w-4 h-4 text-violet-400" />
            <span className="theme-text text-sm font-medium">
              {resultCount}
            </span>
            <span className="theme-text-muted text-xs">{t("common.results")}</span>
          </div>

          <div className="relative group w-full sm:w-auto">
            <span className="theme-text-subtle pointer-events-none absolute left-12 top-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors group-hover:text-[var(--text-muted)]">
              {t("dashboard.sortBy")}
            </span>

            <select
              value={activeSort}
              onChange={(event) => onSortChange(event.target.value as DashboardSort)}
              className="theme-input appearance-none w-full min-w-0 rounded-[22px] border py-4 pl-12 pr-12 text-base font-medium outline-none transition-all duration-300 hover:border-white/20 hover:bg-white/10 focus:border-violet-400/50 focus:bg-violet-500/[0.06] focus:shadow-lg focus:shadow-violet-500/20 cursor-pointer sm:min-w-[220px]"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="bg-white text-slate-900">
                  {option.label}
                </option>
              ))}
            </select>
            
            {/* Custom arrow */}
            <div className="theme-text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors group-hover:text-[var(--text-primary)]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {/* Sort options icons - shown on select */}
            <div className="theme-soft theme-text-secondary absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border pointer-events-none transition-colors group-hover:text-[var(--text-primary)]">
              {sortOptions.find((opt) => opt.value === activeSort)?.icon}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardFilters;
