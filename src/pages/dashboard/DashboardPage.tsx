import { startTransition, useDeferredValue, useEffect, useRef, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FiPlus, FiStar, FiCheckCircle, FiPlayCircle, FiBookmark, FiFilter, FiX, FiTrendingUp, FiClock, FiArrowUp, FiRefreshCw } from "react-icons/fi";
import { getErrorMessage } from "../../api/auth";
import {
  createDorama,
  deleteDorama,
  deleteDoramaPoster,
  getDoramas,
  updateDorama,
  uploadDoramaPoster,
} from "../../api/doramas";
import ConfirmDialog from "../../components/ConfirmDialog";
import DecorativeSymbols, { type DecorativeSymbolItem } from "../../components/DecorativeSymbols";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardHero from "../../components/dashboard/DashboardHero";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DoramaFormPanel from "../../components/dashboard/DoramaFormPanel";
import DoramaGrid from "../../components/dashboard/DoramaGrid";
import PaginationControls from "../../components/dashboard/PaginationControls";
import SpotlightPanel from "../../components/dashboard/SpotlightPanel";
import type { DashboardSort } from "../../components/dashboard/dashboardUtils";
import { formatRating, getStatusLabel, sortDoramas } from "../../components/dashboard/dashboardUtils";
import useFavoriteDoramas from "../../hooks/useFavoriteDoramas";
import useContextPro from "../../hooks/useContextPro";
import type { Dorama, DoramaPayload, DoramaStatus } from "../../types/types";

const initialDoramaForm: DoramaPayload = {
  title: "",
  poster_url: "",
  year: null,
  description: "",
  status: "watching",
  rating: null,
  note: "",
  watched_count: undefined,
};

const dashboardSymbols: DecorativeSymbolItem[] = [
  { emoji: "✦", x: "6%", y: "18%", delay: "0.5s", size: 14, opacity: 0.4 },
  { emoji: "♥", x: "38%", y: "10%", delay: "1s", size: 12, opacity: 0.38 },
  { emoji: "◇", x: "92%", y: "14%", delay: "1.3s", size: 18, opacity: 0.42 },
  { emoji: "❁", x: "3%", y: "56%", delay: "0.8s", size: 16, opacity: 0.38 },
  { emoji: "✿", x: "95%", y: "62%", delay: "1.1s", size: 14, opacity: 0.44 },
  { emoji: "☾", x: "48%", y: "90%", delay: "0.9s", size: 18, opacity: 0.32 },
  { emoji: "✧", x: "79%", y: "36%", delay: "1.4s", size: 16, opacity: 0.4 },
  { emoji: "♡", x: "18%", y: "86%", delay: "0.7s", size: 16, opacity: 0.34 },
  { emoji: "🌸", x: "55%", y: "5%", delay: "0.3s", size: 20, opacity: 0.3 },
  { emoji: "🌙", x: "88%", y: "78%", delay: "1.6s", size: 22, opacity: 0.28 },
];

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, staggerChildren: 0.05 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const sectionVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] } },
};

function MobileStatCard({
  label,
  value,
  icon: Icon,
  iconClassName,
  className = "",
}: {
  label: string;
  value: number;
  icon: typeof FiCheckCircle;
  iconClassName: string;
  className?: string;
}) {
  const { t } = useTranslation();
  return (
    <div className={`theme-panel relative overflow-hidden rounded-[28px] border p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${className}`}>
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/[0.03] blur-2xl" />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="theme-text-muted text-[11px] font-medium uppercase tracking-[0.2em]">{label}</p>
          <p className="theme-text mt-3 text-4xl font-semibold leading-none">{value}</p>
          <p className="theme-text-subtle mt-2 text-xs">{t("dashboard.yourProgress")}</p>
        </div>
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[24px] shadow-lg ${iconClassName}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

function MobilePosterCard({
  dorama,
}: {
  dorama: Dorama;
}) {
  const { t } = useTranslation();
  return (
    <div className="w-[140px] shrink-0 space-y-2.5">
      <div className="theme-panel overflow-hidden rounded-2xl border shadow-xl">
        {dorama.poster_url ? (
          <img src={dorama.poster_url} alt={dorama.title} className="aspect-[0.72] w-full object-cover" />
        ) : (
          <div className="flex aspect-[0.72] items-end bg-gradient-to-br from-violet-700/70 via-fuchsia-600/25 to-slate-950 p-4">
            <div className="space-y-2">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-sm font-black text-white">
                {dorama.title.slice(0, 2).toUpperCase()}
              </div>
              <p className="line-clamp-2 text-sm font-semibold text-white">{dorama.title}</p>
            </div>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="theme-text line-clamp-2 text-sm font-medium">{dorama.title}</p>
        <p className="theme-text-muted text-xs">{getStatusLabel(dorama.status, t)}</p>
        <div className="flex items-center gap-1 text-xs font-medium text-violet-500 dark:text-violet-300">
          <FiStar className="h-3 w-3 fill-current" />
          <span>{formatRating(dorama.rating)}</span>
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const {
    state: { user, isLoggingOut },
    logout,
  } = useContextPro();

  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [activeStatus, setActiveStatus] = useState<DoramaStatus | "all">("all");
  const [activeSort, setActiveSort] = useState<DashboardSort>("recent");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [posterMode, setPosterMode] = useState<"url" | "upload">("url");
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [doramaForm, setDoramaForm] = useState<DoramaPayload>(initialDoramaForm);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const [isCreateHovered, setIsCreateHovered] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const {
    favoriteIds,
    favoriteCount,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    syncFavorites,
  } = useFavoriteDoramas(user?.id);
  const mobileListRef = useRef<HTMLDivElement | null>(null);
  const mobileSortOptions: Array<{ value: DashboardSort; label: string; icon: typeof FiClock }> = [
    { value: "recent", label: t("common.recent"), icon: FiClock },
    { value: "rating", label: t("common.rating"), icon: FiStar },
    { value: "rewatch", label: t("common.rewatch"), icon: FiRefreshCw },
    { value: "title", label: "A-Z", icon: FiArrowUp },
  ];
  const mobileStatusOptions: Array<{ value: DoramaStatus | "all"; label: string }> = [
    { value: "all", label: t("status.allDoramas") },
    { value: "watching", label: t("status.watching") },
    { value: "completed", label: t("status.completed") },
    { value: "plan_to_watch", label: t("status.plan_to_watch") },
    { value: "on_hold", label: t("status.on_hold") },
    { value: "dropped", label: t("status.dropped") },
  ];

  const doramasQuery = useQuery({
    queryKey: ["doramas", "list", deferredSearch, activeStatus, activeSort, page],
    placeholderData: keepPreviousData,
    queryFn: () =>
      getDoramas({
        search: deferredSearch.trim() || undefined,
        status: activeStatus === "all" ? undefined : activeStatus,
        sort: activeSort,
        page,
        page_size: 6,
      }),
  });

  const doramasOverviewQuery = useQuery({
    queryKey: ["doramas", "overview"],
    queryFn: () =>
      getDoramas({
        page: 1,
        page_size: 200,
        sort: "recent",
      }),
  });

  const doramaMutation = useMutation({
    mutationFn: async ({
      payload,
      posterFileToUpload,
      removeExistingPoster,
    }: {
      payload: DoramaPayload;
      posterFileToUpload: File | null;
      removeExistingPoster: boolean;
    }) => {
      const savedDorama =
        editingId === null ? await createDorama(payload) : await updateDorama(editingId, payload);

      if (removeExistingPoster && savedDorama.poster_url && !posterFileToUpload) {
        await deleteDoramaPoster(savedDorama.id);
      }

      if (posterFileToUpload) {
        await uploadDoramaPoster(savedDorama.id, posterFileToUpload);
      }

      return savedDorama;
    },
    onSuccess: (savedDorama) => {
      queryClient.invalidateQueries({ queryKey: ["doramas"] });
      setEditingId(null);
      setIsDrawerOpen(false);
      setPosterMode("url");
      setPosterFile(null);
      setDoramaForm(initialDoramaForm);
      setSelectedId(savedDorama.id);
    },
  });

  const deleteDoramaMutation = useMutation({
    mutationFn: deleteDorama,
    onSuccess: (_, doramaId) => {
      queryClient.invalidateQueries({ queryKey: ["doramas"] });
      setPendingDeleteId(null);
      removeFavorite(doramaId);
      if (selectedId === doramaId) {
        setSelectedId(null);
      }
      if (editingId === doramaId) {
        setEditingId(null);
        setIsDrawerOpen(false);
        setPosterMode("url");
        setPosterFile(null);
        setDoramaForm(initialDoramaForm);
      }
    },
  });

  useEffect(() => {
    setPage(1);
  }, [deferredSearch, activeStatus, activeSort]);

  const doramas = doramasOverviewQuery.data?.items ?? [];
  const pagedDoramas = doramasQuery.data?.items ?? [];
  const totalPages = doramasQuery.data?.meta.total_pages ?? 1;
  const totalFilteredItems = doramasQuery.data?.meta.total_items ?? 0;
  const activeMobileFilterCount =
    (activeStatus !== "all" ? 1 : 0) + (activeSort !== "recent" ? 1 : 0);
  const isOverviewLoading = doramasOverviewQuery.isPending && !doramasOverviewQuery.data;
  const isGridLoading = doramasQuery.isPending && !doramasQuery.data;
  const completedCount = doramas.filter((item) => item.status === "completed").length;
  const watchingCount = doramas.filter((item) => item.status === "watching").length;
  const planCount = doramas.filter((item) => item.status === "plan_to_watch").length;
  const rewatchCount = doramas.filter((item) => item.watched_count > 1).length;
  const editingDorama = editingId !== null ? doramas.find((item) => item.id === editingId) ?? null : null;
  const continueWatchingDoramas = sortDoramas(
    doramas.filter((item) => item.status === "watching"),
    "recent"
  ).slice(0, 6);
  const selectedDorama =
    doramas.find((item) => item.id === selectedId) ??
    pagedDoramas.find((item) => item.id === selectedId) ??
    pagedDoramas[0] ??
    doramas[0] ??
    null;

  useEffect(() => {
    if (!selectedId && selectedDorama) {
      setSelectedId(selectedDorama.id);
    }
  }, [selectedDorama, selectedId]);

  useEffect(() => {
    syncFavorites(doramas.map((item) => item.id));
  }, [doramas, syncFavorites]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  function startEditing(dorama: Dorama) {
    startTransition(() => {
      setEditingId(dorama.id);
      setSelectedId(dorama.id);
      setPosterMode("url");
      setPosterFile(null);
      setDoramaForm({
        title: dorama.title,
        poster_url: dorama.poster_url ?? "",
        year: dorama.year,
        description: dorama.description ?? "",
        status: dorama.status,
        rating: dorama.rating,
        note: dorama.note ?? "",
        watched_count: dorama.watched_count,
      });
      setIsDrawerOpen(true);
    });
  }

  function startCreating() {
    startTransition(() => {
      setEditingId(null);
      setPosterMode("url");
      setPosterFile(null);
      setDoramaForm(initialDoramaForm);
      setIsDrawerOpen(true);
    });
  }

  function closeDrawer() {
    if (doramaMutation.isPending) {
      return;
    }
    setIsDrawerOpen(false);
    setEditingId(null);
    setPosterMode("url");
    setPosterFile(null);
    setDoramaForm(initialDoramaForm);
  }

  function handleDelete(doramaId: number) {
    setPendingDeleteId(doramaId);
  }

  function focusMobileList(nextStatus: DoramaStatus | "all", nextSort?: DashboardSort) {
    setActiveStatus(nextStatus);
    if (nextSort) {
      setActiveSort(nextSort);
    }
    requestAnimationFrame(() => {
      mobileListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function handleMobileStatusChange(status: DoramaStatus | "all") {
    setActiveStatus(status);
    setIsMobileFiltersOpen(false);
  }

  function handleMobileSortChange(sort: DashboardSort) {
    setActiveSort(sort);
    setIsMobileFiltersOpen(false);
  }

  function resetMobileFilters() {
    setActiveStatus("all");
    setActiveSort("recent");
    setIsMobileFiltersOpen(false);
  }

  const pendingDeleteDorama =
    pendingDeleteId === null
      ? null
      : doramas.find((item) => item.id === pendingDeleteId) ??
        pagedDoramas.find((item) => item.id === pendingDeleteId) ??
        null;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="theme-page relative min-h-screen"
    >
      <DecorativeSymbols items={dashboardSymbols} />
      <DashboardHeader
        user={user}
        search={search}
        onSearchChange={setSearch}
        onLogout={() => logout()}
        isLogoutSubmitting={isLoggingOut}
        favoriteCount={favoriteCount}
        onPrimaryAction={startCreating}
      />

      <motion.main
        variants={sectionVariants}
        className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col gap-5 px-3 pb-36 pt-5 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8 lg:pt-0"
      >
        <section className="space-y-5 lg:hidden">
          <AnimatePresence>
            {isMobileFiltersOpen ? (
              <>
                <motion.button
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="theme-overlay fixed inset-0 z-40 backdrop-blur-sm"
                  aria-label={t("dashboard.closeFilters")}
                />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="theme-panel-strong fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col overflow-hidden border-r shadow-2xl backdrop-blur-xl"
                >
                  <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.24),transparent_68%)]" />
                  <div className="absolute inset-y-0 right-0 w-px bg-white/10" />

                  <div className="relative flex-1 overflow-y-auto px-5 pb-32 pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-3">
                        <span className="inline-flex items-center rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-500">
                          {t("dashboard.filters")}
                        </span>
                        <div>
                          <h2 className="theme-text text-4xl font-semibold tracking-tight">{t("dashboard.mobileFiltersTitle")}</h2>
                          <p className="theme-text-muted mt-2 text-sm leading-6">
                            {t("dashboard.mobileFiltersSubtitle")}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsMobileFiltersOpen(false)}
                        className="theme-soft theme-text-secondary flex h-14 w-14 shrink-0 items-center justify-center rounded-[26px] border shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:text-[var(--text-primary)]"
                      >
                        <FiX className="h-6 w-6" />
                      </button>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="theme-soft rounded-[28px] border p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                        <div className="theme-text-muted flex items-center gap-2">
                          <FiTrendingUp className="h-4 w-4 text-violet-500" />
                          <span className="text-xs uppercase tracking-[0.22em]">{t("common.results")}</span>
                        </div>
                        <p className="theme-text mt-3 text-3xl font-semibold">{totalFilteredItems}</p>
                      </div>
                      <div className="theme-soft rounded-[28px] border p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                        <div className="theme-text-muted flex items-center gap-2">
                          <FiFilter className="h-4 w-4 text-violet-500" />
                          <span className="text-xs uppercase tracking-[0.22em]">{t("dashboard.active")}</span>
                        </div>
                        <p className="theme-text mt-3 text-3xl font-semibold">{activeMobileFilterCount}</p>
                      </div>
                    </div>

                    <div className="theme-soft mt-7 rounded-[32px] border p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <p className="theme-text-subtle text-xs font-semibold uppercase tracking-[0.28em]">{t("common.status")}</p>
                        <span className="theme-text-subtle text-xs">{t("dashboard.chooseOne")}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {mobileStatusOptions.map((option) => {
                          const isActive = activeStatus === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => handleMobileStatusChange(option.value)}
                              className={`flex items-center justify-between rounded-[24px] border px-4 py-4 text-left transition-all ${
                                isActive
                                  ? "border-violet-400/40 bg-[linear-gradient(135deg,rgba(91,33,182,0.42),rgba(124,58,237,0.18))] text-white shadow-[0_18px_40px_rgba(91,33,182,0.22)]"
                                  : "border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-slate-900/60 dark:text-slate-500 dark:bg-white dark:shadow-none"
                              }`}
                            >
                              <span className="text-base font-medium">{option.label}</span>
                              <span
                                className={`h-3.5 w-3.5 rounded-full border ${
                                  isActive ? "border-violet-200 bg-violet-300" : "border-[var(--panel-border)] bg-transparent"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="theme-soft mt-6 rounded-[32px] border p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <p className="theme-text-subtle text-xs font-semibold uppercase tracking-[0.28em]">{t("dashboard.sortBy")}</p>
                        <span className="theme-text-subtle text-xs">{t("dashboard.chooseOne")}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {mobileSortOptions.map((option) => {
                          const Icon = option.icon;
                          const isActive = activeSort === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => handleMobileSortChange(option.value)}
                              className={`flex items-center justify-between rounded-[24px] border px-4 py-4 text-left transition-all ${
                                isActive
                                  ? "border-violet-400/40 bg-[linear-gradient(135deg,rgba(91,33,182,0.42),rgba(124,58,237,0.18))] text-white shadow-[0_18px_40px_rgba(91,33,182,0.22)]"
                                  : "border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-white dark:text-slate-500 dark:shadow-none"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${isActive ? "border-violet-300/20 bg-white/10" : "border-[var(--panel-border)] bg-[rgba(255,255,255,0.58)] dark:bg-white/[0.04]"}`}>
                                  <Icon className="h-5 w-5" />
                                </span>
                                <span className="text-base font-medium">{option.label}</span>
                              </span>
                              <span
                                className={`h-3.5 w-3.5 rounded-full border ${
                                  isActive ? "border-violet-200 bg-violet-300" : "border-[var(--panel-border)] bg-transparent"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="theme-soft relative border-t border-[var(--panel-border)] p-5">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={resetMobileFilters}
                        className="theme-soft theme-text-secondary flex-1 rounded-2xl border px-4 py-3 text-sm font-medium hover:text-[var(--text-primary)]"
                      >
                        {t("dashboard.reset")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsMobileFiltersOpen(false)}
                        className="flex-1 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
                      >
                        {t("dashboard.apply")}
                      </button>
                    </div>
                  </div>
                </motion.aside>
              </>
            ) : null}
          </AnimatePresence>

          <div className="space-y-2 px-1">
            <h1 className="theme-text text-[2rem] font-semibold tracking-tight">
              {t("dashboard.hello", { name: user?.name ?? t("profile.profile") })} <span className="text-violet-300">👋</span>
            </h1>
            <p className="theme-text-muted text-sm">
              {t("dashboard.heroSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <MobileStatCard
              label={t("status.completed")}
              value={completedCount}
              icon={FiCheckCircle}
              iconClassName="bg-violet-500/90"
            />
            <MobileStatCard
              label={t("status.watching")}
              value={watchingCount}
              icon={FiPlayCircle}
              iconClassName="bg-sky-500/90"
            />
            <MobileStatCard
              label={t("status.plan_to_watch")}
              value={planCount}
              icon={FiBookmark}
              iconClassName="bg-amber-500/90"
              className="col-span-2"
            />
          </div>

          {continueWatchingDoramas.length ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="theme-text text-xl font-semibold">{t("dashboard.continueWatching")}</h2>
                <button
                  type="button"
                  onClick={() => focusMobileList("watching", "recent")}
                  className="text-sm font-medium text-violet-500 dark:text-violet-300"
                >
                  {t("dashboard.seeAll")}
                </button>
              </div>
              <div className="-mx-3 flex gap-3 overflow-x-auto px-3 pb-1">
                {continueWatchingDoramas.map((dorama) => (
                  <MobilePosterCard key={`continue-${dorama.id}`} dorama={dorama} />
                ))}
              </div>
            </div>
          ) : null}

          <div ref={mobileListRef} className="space-y-4">
            <div className="theme-panel-strong flex items-center gap-3 rounded-[30px] border p-3.5 shadow-2xl backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-[24px] border border-violet-400/25 bg-gradient-to-br from-violet-500/18 to-fuchsia-500/10 text-violet-500 shadow-[0_14px_30px_rgba(139,92,246,0.14)] transition-all duration-300 hover:border-violet-400/40 hover:shadow-[0_18px_34px_rgba(139,92,246,0.2)]"
                aria-label={t("dashboard.openFilters")}
              >
                <FiFilter className="h-5 w-5" />
                {activeMobileFilterCount > 0 ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-400 px-1 text-[10px] font-bold text-slate-950">
                    {activeMobileFilterCount}
                  </span>
                ) : null}
              </button>

              <div className="min-w-0 flex-1">
                <p className="theme-text-subtle text-[11px] font-semibold uppercase tracking-[0.28em]">{t("dashboard.currentView")}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-white/5 dark:text-slate-500 dark:shadow-none">
                    {activeStatus === "all" ? t("status.allDoramas") : getStatusLabel(activeStatus, t)}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-white/5 dark:text-slate-500 dark:shadow-none">
                    {mobileSortOptions.find((option) => option.value === activeSort)?.label ?? t("common.recent")}
                  </span>
                </div>
              </div>

              <div className="min-w-[102px] rounded-[24px] border border-[var(--panel-border)] bg-[rgba(255,255,255,0.76)] px-3.5 py-2.5 text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-white/5 dark:shadow-none">
                <p className="theme-text-subtle text-[11px] uppercase tracking-[0.24em]">{t("common.results")}</p>
                <p className="theme-text text-[2rem] font-semibold leading-none">{totalFilteredItems}</p>
              </div>
            </div>

            <DoramaGrid
              doramas={pagedDoramas}
              selectedId={selectedDorama?.id ?? null}
              favoriteIds={favoriteIds}
              onCreate={startCreating}
              onSelect={(dorama) => setSelectedId(dorama.id)}
              onEdit={startEditing}
              onDelete={handleDelete}
              onToggleFavorite={toggleFavorite}
              isLoading={isGridLoading}
            />

            <PaginationControls
              page={page}
              totalPages={totalPages}
              totalItems={totalFilteredItems}
              onPageChange={setPage}
              isLoading={isGridLoading}
            />
          </div>

        </section>

        <div className="hidden gap-5 lg:grid xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-8">
          <div className="space-y-5 sm:space-y-6">
            <DashboardHero
              userName={user?.name ?? t("profile.profile")}
              completedCount={completedCount}
              watchingCount={watchingCount}
              planCount={planCount}
              rewatchCount={rewatchCount}
              isLoading={isOverviewLoading}
            />

            <DashboardFilters
              activeStatus={activeStatus}
              activeSort={activeSort}
              resultCount={totalFilteredItems}
              onStatusChange={setActiveStatus}
              onSortChange={setActiveSort}
              isLoading={isOverviewLoading}
            />

            {/* Add New Dorama Button - Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="flex justify-end"
            >
              <motion.button
                type="button"
                onClick={startCreating}
                onHoverStart={() => setIsCreateHovered(true)}
                onHoverEnd={() => setIsCreateHovered(false)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/40 sm:w-auto"
              >
                {/* Animated gradient overlay */}
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-purple-500"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: "200% 100%" }}
                />
                
                {/* Shimmer effect */}
                <span className="absolute inset-0 translate-y-full skew-y-6 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-y-0" />
                
                {/* Content */}
                <span className="relative z-10 flex items-center gap-2.5">
                  <motion.span
                    animate={isCreateHovered ? { rotate: [0, -10, 10, -10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <FiPlus className="w-4 h-4" />
                  </motion.span>
                  <span>{t("dashboard.addNewDorama")}</span>
                  <FiStar className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200" />
                </span>
              </motion.button>
            </motion.div>

            {/* Error State */}
            <AnimatePresence>
              {(doramasQuery.isError || doramasOverviewQuery.isError) && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="relative overflow-hidden rounded-[28px] border border-rose-400/20 bg-gradient-to-br from-rose-500/10 to-rose-600/5 p-5 backdrop-blur-sm"
                >
                  <div className="absolute -top-10 -right-10 h-20 w-20 rounded-full bg-rose-500/20 blur-2xl" />
                  <div className="relative flex items-center gap-3 text-rose-700 dark:text-rose-100">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/20 text-lg">⚠️</span>
                    <p className="text-sm font-medium">
                      {getErrorMessage(doramasQuery.error ?? doramasOverviewQuery.error)}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <DoramaGrid
              doramas={pagedDoramas}
              selectedId={selectedDorama?.id ?? null}
              favoriteIds={favoriteIds}
              onCreate={startCreating}
              onSelect={(dorama) => setSelectedId(dorama.id)}
              onEdit={startEditing}
              onDelete={handleDelete}
              onToggleFavorite={toggleFavorite}
              isLoading={isGridLoading}
            />

            <PaginationControls
              page={page}
              totalPages={totalPages}
              totalItems={totalFilteredItems}
              onPageChange={setPage}
              isLoading={isGridLoading}
            />
          </div>

          <DashboardSidebar doramas={doramas} isLoading={isOverviewLoading} />
        </div>

        <div className="hidden lg:block">
        <SpotlightPanel
          dorama={selectedDorama}
          isFavorite={selectedDorama ? isFavorite(selectedDorama.id) : false}
          onToggleFavorite={toggleFavorite}
          isLoading={isOverviewLoading}
        />
        </div>
      </motion.main>

      <DoramaFormPanel
        open={isDrawerOpen}
        form={doramaForm}
        isEditing={editingId !== null}
        isSubmitting={doramaMutation.isPending}
        error={doramaMutation.isError ? getErrorMessage(doramaMutation.error) : null}
        posterMode={posterMode}
        posterFile={posterFile}
        currentPosterUrl={editingDorama?.poster_url ?? null}
        onClose={closeDrawer}
        onChange={(field, value) => setDoramaForm((current) => ({ ...current, [field]: value }))}
        onPosterModeChange={setPosterMode}
        onPosterFileChange={setPosterFile}
        onSubmit={() => {
          const normalizedPosterUrl = (doramaForm.poster_url ?? "").trim();
          const shouldUseUpload = posterMode === "upload";
          const payload: DoramaPayload = {
            ...doramaForm,
            poster_url: shouldUseUpload
              ? editingId !== null
                ? selectedDorama?.poster_url ?? null
                : null
              : normalizedPosterUrl || null,
            year: doramaForm.year || null,
            rating: doramaForm.rating || null,
            watched_count: Math.max(0, doramaForm.watched_count ?? 0),
          };

          const currentPosterUrl = editingDorama?.poster_url ?? null;
          const removeExistingPoster =
            posterMode === "url" ? !normalizedPosterUrl && Boolean(currentPosterUrl) : false;

          doramaMutation.mutate({
            payload,
            posterFileToUpload: shouldUseUpload ? posterFile : null,
            removeExistingPoster,
          });
        }}
      />

      <ConfirmDialog
        open={pendingDeleteId !== null}
        title={t("dashboard.deleteTitle")}
        description={t("dashboard.deleteDescription", { title: pendingDeleteDorama?.title ?? t("dashboard.doramaFallback") })}
        confirmLabel={t("common.delete")}
        cancelLabel={t("common.cancel")}
        isDestructive
        isLoading={deleteDoramaMutation.isPending}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId !== null) {
            deleteDoramaMutation.mutate(pendingDeleteId);
          }
        }}
      />

    </motion.div>
  );
}

export default DashboardPage;
