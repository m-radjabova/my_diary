import type { Dorama, DoramaStatus } from "../../types/types";

export type DashboardSort = "recent" | "rating" | "rewatch" | "title";

export const STATUS_META: Record<
  DoramaStatus,
  {
    label: string;
    chipClassName: string;
    dotClassName: string;
  }
> = {
  watching: {
    label: "Watching",
    chipClassName: "border-sky-400/30 bg-sky-400/15 text-sky-100",
    dotClassName: "bg-sky-400",
  },
  completed: {
    label: "Watched",
    chipClassName: "border-violet-400/30 bg-violet-400/15 text-violet-100",
    dotClassName: "bg-violet-400",
  },
  plan_to_watch: {
    label: "Plan to Watch",
    chipClassName: "border-amber-400/30 bg-amber-400/15 text-amber-100",
    dotClassName: "bg-amber-400",
  },
  on_hold: {
    label: "On Hold",
    chipClassName: "border-rose-400/30 bg-rose-400/15 text-rose-100",
    dotClassName: "bg-rose-400",
  },
  dropped: {
    label: "Dropped",
    chipClassName: "border-slate-500/30 bg-slate-500/15 text-slate-200",
    dotClassName: "bg-slate-400",
  },
};

export const STATUS_OPTIONS: DoramaStatus[] = [
  "completed",
  "watching",
  "plan_to_watch",
  "on_hold",
  "dropped",
];

export function formatRating(value: number | null) {
  if (value === null) {
    return "No rating";
  }
  return `${Number(value.toFixed(1))}/10`;
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function getInitials(title: string) {
  const [first = "D", second = ""] = title.trim().split(/\s+/);
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase();
}

export function getPosterTone(index: number) {
  const tones = [
    "from-violet-700/70 via-fuchsia-600/25 to-slate-950",
    "from-sky-700/70 via-cyan-500/25 to-slate-950",
    "from-amber-500/70 via-orange-500/20 to-slate-950",
    "from-rose-600/70 via-pink-500/20 to-slate-950",
    "from-emerald-600/70 via-teal-500/20 to-slate-950",
  ];
  return tones[index % tones.length];
}

export function getAverageRating(doramas: Dorama[]) {
  const rated = doramas.filter((item) => item.rating !== null);
  if (!rated.length) {
    return 0;
  }
  const total = rated.reduce((sum, item) => sum + (item.rating ?? 0), 0);
  return Number((total / rated.length).toFixed(1));
}

export function getTotalRewatches(doramas: Dorama[]) {
  return doramas.reduce((sum, item) => sum + Math.max(item.watched_count - 1, 0), 0);
}

export function getTotalWatchedSessions(doramas: Dorama[]) {
  return doramas.reduce((sum, item) => sum + item.watched_count, 0);
}

export function sortDoramas(doramas: Dorama[], sort: DashboardSort) {
  return [...doramas].sort((left, right) => {
    if (sort === "title") {
      return left.title.localeCompare(right.title);
    }
    if (sort === "rating") {
      return (right.rating ?? -1) - (left.rating ?? -1);
    }
    if (sort === "rewatch") {
      return right.watched_count - left.watched_count;
    }
    return new Date(right.updated_at).getTime() - new Date(left.updated_at).getTime();
  });
}
