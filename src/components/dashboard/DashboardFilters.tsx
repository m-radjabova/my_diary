import type { JSX } from "react";
import type { DoramaStatus } from "../../types/types";
import { STATUS_META, type DashboardSort } from "./dashboardUtils";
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

const sortOptions: { value: DashboardSort; label: string; icon: JSX.Element }[] = [
  { value: "recent", label: "Recent", icon: <FiClock className="w-4 h-4" /> },
  { value: "rating", label: "Top Rated", icon: <FiStar className="w-4 h-4" /> },
  { value: "rewatch", label: "Most Rewatched", icon: <FiRefreshCw className="w-4 h-4" /> },
  { value: "title", label: "A-Z", icon: <FiArrowUp className="w-4 h-4" /> },
];

function DashboardFilters({
  activeStatus,
  activeSort,
  resultCount,
  onStatusChange,
  onSortChange,
  isLoading = false,
}: DashboardFiltersProps) {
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
                ? "bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg shadow-violet-500/30 scale-105"
                : "theme-soft theme-text-secondary hover:text-[var(--text-primary)] hover:scale-105 border"
            }`}
          >
            <FiGrid className="w-4 h-4" />
            All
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
                  ? `bg-gradient-to-r ${meta.chipClassName.replace('border', '').replace('bg-', 'from-').replace('/20', '')} text-white shadow-lg scale-105`
                  : "theme-soft theme-text-secondary hover:text-[var(--text-primary)] hover:scale-105 border"
              }`}
            >
              <span className={`text-lg ${activeStatus === status ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'}`}>
                {(meta as { icon?: JSX.Element }).icon ?? '📺'}
              </span>
              {meta.label}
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
            <span className="theme-text-muted text-xs">results</span>
          </div>

          <div className="relative group w-full sm:w-auto">
            <span className="theme-text-subtle pointer-events-none absolute left-12 top-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors group-hover:text-[var(--text-muted)]">
              Sort by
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
