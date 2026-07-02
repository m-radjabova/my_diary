import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FiHeart, FiPlus, FiStar, FiFilter, FiX, FiClock, FiArrowUp, FiRefreshCw } from "react-icons/fi";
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
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import DoramaFormPanel from "../../components/dashboard/DoramaFormPanel";
import DoramaGrid from "../../components/dashboard/DoramaGrid";
import PaginationControls from "../../components/dashboard/PaginationControls";
import SpotlightPanel from "../../components/dashboard/SpotlightPanel";
import type { DashboardSort } from "../../components/dashboard/dashboardUtils";
import { getStatusLabel, sortDoramas } from "../../components/dashboard/dashboardUtils";
import useFavoriteDoramas from "../../hooks/useFavoriteDoramas";
import useContextPro from "../../hooks/useContextPro";
import type { Dorama, DoramaPayload, DoramaStatus } from "../../types/types";

const favoritesPageSize = 6;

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

function FavoritesPage() {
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
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isCreateHovered, setIsCreateHovered] = useState(false);
  const mobileSortOptions: Array<{ value: DashboardSort; label: string; icon: typeof FiClock }> = [
    { value: "recent", label: t("common.recent"), icon: FiClock },
    { value: "rating", label: t("common.rating"), icon: FiStar },
    { value: "rewatch", label: t("common.rewatch"), icon: FiRefreshCw },
    { value: "title", label: "A-Z", icon: FiArrowUp },
  ];
  const mobileStatusOptions: Array<{ value: DoramaStatus | "all"; label: string }> = [
    { value: "all", label: t("status.allFavorites") },
    { value: "watching", label: t("status.watching") },
    { value: "completed", label: t("status.completed") },
    { value: "plan_to_watch", label: t("status.plan_to_watch") },
    { value: "on_hold", label: t("status.on_hold") },
    { value: "dropped", label: t("status.dropped") },
  ];

  const {
    favoriteIds,
    favoriteCount,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    syncFavorites,
  } = useFavoriteDoramas(user?.id);

  const doramasQuery = useQuery({
    queryKey: ["doramas", "favorites-overview"],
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

  const doramas = doramasQuery.data?.items ?? [];

  useEffect(() => {
    syncFavorites(doramas.map((item) => item.id));
  }, [doramas, syncFavorites]);

  useEffect(() => {
    setPage(1);
  }, [deferredSearch, activeStatus, activeSort]);

  const favoriteDoramas = useMemo(() => {
    const normalizedSearch = deferredSearch.trim().toLowerCase();

    return sortDoramas(
      doramas.filter((item) => favoriteIds.includes(item.id)),
      activeSort
    ).filter((item) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        item.title.toLowerCase().includes(normalizedSearch) ||
        (item.description ?? "").toLowerCase().includes(normalizedSearch) ||
        (item.note ?? "").toLowerCase().includes(normalizedSearch);
      const matchesStatus = activeStatus === "all" || item.status === activeStatus;
      return matchesSearch && matchesStatus;
    });
  }, [activeSort, activeStatus, deferredSearch, doramas, favoriteIds]);

  const totalPages = Math.max(1, Math.ceil(favoriteDoramas.length / favoritesPageSize));
  const totalFilteredItems = favoriteDoramas.length;
  const pagedDoramas = favoriteDoramas.slice((page - 1) * favoritesPageSize, page * favoritesPageSize);
  const activeMobileFilterCount =
    (activeStatus !== "all" ? 1 : 0) + (activeSort !== "recent" ? 1 : 0);
  const isGridLoading = doramasQuery.isPending && !doramasQuery.data;
  const selectedDorama = pagedDoramas.find((item) => item.id === selectedId) ?? pagedDoramas[0] ?? null;
  const favoriteCompletedCount = favoriteDoramas.filter((item) => item.status === "completed").length;
  const favoriteWatchingCount = favoriteDoramas.filter((item) => item.status === "watching").length;
  const favoriteAverageRating = favoriteDoramas.filter((item) => item.rating !== null).length
    ? (
        favoriteDoramas.reduce((sum, item) => sum + (item.rating ?? 0), 0) /
        favoriteDoramas.filter((item) => item.rating !== null).length
      ).toFixed(1)
    : null;
  const editingDorama = editingId !== null ? doramas.find((item) => item.id === editingId) ?? null : null;

  useEffect(() => {
    if (!selectedId && selectedDorama) {
      setSelectedId(selectedDorama.id);
    }
  }, [selectedDorama, selectedId]);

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
    <div className="theme-page relative min-h-screen">
      <DashboardHeader
        user={user}
        search={search}
        onSearchChange={setSearch}
        onLogout={() => logout()}
        isLogoutSubmitting={isLoggingOut}
        favoriteCount={favoriteCount}
        onPrimaryAction={startCreating}
      />

      <main className="mx-auto flex w-full max-w-[1380px] flex-col gap-5 px-3 pb-36 pt-5 sm:gap-8 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8 lg:pt-0">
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
                  aria-label="Close filters"
                />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="theme-panel-strong fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col overflow-hidden border-r shadow-2xl backdrop-blur-xl"
                >
                  <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.18),transparent_68%)]" />
                  <div className="relative flex-1 overflow-y-auto px-5 pb-32 pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-3">
                        <span className="inline-flex items-center rounded-full border border-rose-400/20 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-rose-600 dark:text-rose-200">
                          {t("nav.favorites")}
                        </span>
                        <div>
                          <h2 className="theme-text text-4xl font-semibold tracking-tight">{t("favorites.yourSavedList")}</h2>
                          <p className="theme-text-muted mt-2 text-sm leading-6">
                            {t("favorites.filtersSubtitle")}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsMobileFiltersOpen(false)}
                        className="theme-soft theme-text-secondary flex h-14 w-14 shrink-0 items-center justify-center rounded-[26px] border"
                      >
                        <FiX className="h-6 w-6" />
                      </button>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="theme-soft rounded-[28px] border p-4">
                        <div className="theme-text-muted flex items-center gap-2">
                          <FiHeart className="h-4 w-4 text-rose-300" />
                          <span className="text-xs uppercase tracking-[0.22em]">{t("favorites.saved")}</span>
                        </div>
                        <p className="theme-text mt-3 text-3xl font-semibold">{favoriteCount}</p>
                      </div>
                      <div className="theme-soft rounded-[28px] border p-4">
                        <div className="theme-text-muted flex items-center gap-2">
                          <FiFilter className="h-4 w-4 text-rose-300" />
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
                      <div className="grid gap-3">
                        {mobileStatusOptions.map((option) => {
                          const isActive = activeStatus === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setActiveStatus(option.value);
                                setIsMobileFiltersOpen(false);
                              }}
                              className={`flex items-center justify-between rounded-[24px] border px-4 py-4 text-left transition-all ${
                                isActive
                                  ? "border-rose-400/40 bg-[linear-gradient(135deg,rgba(159,18,57,0.35),rgba(244,63,94,0.16))] text-white"
                                  : "theme-soft theme-text-secondary"
                              }`}
                            >
                              <span className="text-base font-medium">{option.label}</span>
                              <span className={`h-3.5 w-3.5 rounded-full border ${isActive ? "border-rose-200 bg-rose-300" : "border-white/20"}`} />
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
                      <div className="grid gap-3">
                        {mobileSortOptions.map((option) => {
                          const Icon = option.icon;
                          const isActive = activeSort === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setActiveSort(option.value);
                                setIsMobileFiltersOpen(false);
                              }}
                              className={`flex items-center justify-between rounded-[24px] border px-4 py-4 text-left transition-all ${
                                isActive
                                  ? "border-rose-400/40 bg-[linear-gradient(135deg,rgba(159,18,57,0.35),rgba(244,63,94,0.16))] text-white"
                                  : "theme-soft theme-text-secondary"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${isActive ? "border-rose-300/20 bg-white/10" : "border-white/10 bg-white/[0.04]"}`}>
                                  <Icon className="h-5 w-5" />
                                </span>
                                <span className="text-base font-medium">{option.label}</span>
                              </span>
                              <span className={`h-3.5 w-3.5 rounded-full border ${isActive ? "border-rose-200 bg-rose-300" : "border-white/20"}`} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="theme-soft border-t border-[var(--panel-border)] p-5">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={resetMobileFilters}
                        className="theme-soft theme-text-secondary flex-1 rounded-2xl border px-4 py-3 text-sm font-medium"
                      >
                        {t("dashboard.reset")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsMobileFiltersOpen(false)}
                        className="flex-1 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white"
                      >
                        {t("dashboard.apply")}
                      </button>
                    </div>
                  </div>
                </motion.aside>
              </>
            ) : null}
          </AnimatePresence>

          <section className="theme-panel-strong rounded-[32px] border p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-rose-400">
                  {t("nav.favorites")}
                </span>
                <h1 className="theme-text mt-4 text-3xl font-semibold tracking-tight sm:text-[2.2rem]">{t("favorites.title")}</h1>
                <p className="theme-text-secondary mt-2 max-w-sm text-[15px] leading-7">
                  {t("favorites.subtitle")}
                </p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-500/30 to-fuchsia-500/25 text-rose-600 dark:text-rose-500">
                <FiHeart className="h-6 w-6 fill-current" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="theme-soft rounded-2xl border p-3">
                <p className="theme-text-secondary text-xs font-semibold uppercase tracking-[0.16em]">{t("favorites.saved")}</p>
                <p className="theme-text mt-1 text-[2rem] font-semibold leading-none">{favoriteCount}</p>
              </div>
              <div className="theme-soft rounded-2xl border p-3">
                <p className="theme-text-secondary text-xs font-semibold uppercase tracking-[0.16em]">{t("favorites.watched")}</p>
                <p className="theme-text mt-1 text-[2rem] font-semibold leading-none">{favoriteCompletedCount}</p>
              </div>
              <div className="theme-soft rounded-2xl border p-3">
                <p className="theme-text-secondary text-xs font-semibold uppercase tracking-[0.16em]">{t("favorites.avg")}</p>
                <p className="theme-text mt-1 text-[2rem] font-semibold leading-none">{favoriteAverageRating ? `${favoriteAverageRating}` : "-"}</p>
              </div>
            </div>
          </section>

          <div className="space-y-4">
            <div className="theme-panel-strong flex items-center gap-3 rounded-[30px] border p-3.5 shadow-2xl backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-[24px] border border-rose-400/25 bg-gradient-to-br from-rose-500/18 to-fuchsia-500/10 text-rose-500 shadow-[0_14px_30px_rgba(244,63,94,0.14)] transition-all duration-300 hover:border-rose-400/40 hover:shadow-[0_18px_34px_rgba(244,63,94,0.2)]"
              >
                <FiFilter className="h-5 w-5" />
                {activeMobileFilterCount > 0 ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-400 px-1 text-[10px] font-bold text-slate-950">
                    {activeMobileFilterCount}
                  </span>
                ) : null}
              </button>
              <div className="min-w-0 flex-1">
                <p className="theme-text-subtle text-[11px] font-semibold uppercase tracking-[0.28em]">{t("dashboard.currentView")}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex rounded-full border border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-white/5 dark:text-slate-500 dark:shadow-none">
                    {activeStatus === "all" ? t("status.allFavorites") : getStatusLabel(activeStatus, t)}
                  </span>
                  <span className="inline-flex rounded-full border border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:bg-white/5 dark:text-slate-500 dark:shadow-none">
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
              isFavoritesView
              onCreate={startCreating}
              onSelect={(dorama) => setSelectedId(dorama.id)}
              onEdit={startEditing}
              onDelete={setPendingDeleteId}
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

        <section className="hidden gap-8 lg:grid xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <div className="theme-panel-strong rounded-[32px] border p-8 shadow-2xl">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-rose-400">
                    {t("favorites.favoritesCollection")}
                  </span>
                  <div>
                    <h1 className="theme-text text-5xl font-semibold tracking-tight">{t("favorites.collectionTitle")}</h1>
                    <p className="theme-text-secondary mt-3 max-w-2xl text-[17px] leading-8">
                      {t("favorites.collectionSubtitle")}
                    </p>
                  </div>
                </div>
                <motion.button
                  type="button"
                  onClick={startCreating}
                  onHoverStart={() => setIsCreateHovered(true)}
                  onHoverEnd={() => setIsCreateHovered(false)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative shrink-0 overflow-hidden rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/30"
                >
                  <span className="relative z-10 flex items-center gap-2.5">
                    <motion.span animate={isCreateHovered ? { rotate: [0, -10, 10, -10, 0] } : {}}>
                      <FiPlus className="w-4 h-4" />
                    </motion.span>
                    <span>{t("common.addNew")} Dorama</span>
                  </span>
                </motion.button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="theme-soft rounded-3xl border p-5">
                  <p className="theme-text-secondary text-sm font-medium">{t("favorites.saved")}</p>
                  <p className="theme-text mt-2 text-4xl font-semibold">{favoriteCount}</p>
                </div>
                <div className="theme-soft rounded-3xl border p-5">
                  <p className="theme-text-secondary text-sm font-medium">{t("favorites.currentlyWatching")}</p>
                  <p className="theme-text mt-2 text-4xl font-semibold">{favoriteWatchingCount}</p>
                </div>
                <div className="theme-soft rounded-3xl border p-5">
                  <p className="theme-text-secondary text-sm font-medium">{t("favorites.averageRating")}</p>
                  <p className="theme-text mt-2 text-4xl font-semibold">{favoriteAverageRating ? `${favoriteAverageRating}/10` : "-"}</p>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {doramasQuery.isError && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="rounded-[28px] border border-rose-400/20 bg-gradient-to-br from-rose-500/10 to-rose-600/5 p-5"
                >
                  <p className="text-sm font-medium text-rose-700 dark:text-rose-100">{getErrorMessage(doramasQuery.error)}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <DashboardFilters
              activeStatus={activeStatus}
              activeSort={activeSort}
              resultCount={totalFilteredItems}
              onStatusChange={setActiveStatus}
              onSortChange={setActiveSort}
              isLoading={isGridLoading}
            />

            <DoramaGrid
              doramas={pagedDoramas}
              selectedId={selectedDorama?.id ?? null}
              favoriteIds={favoriteIds}
              isFavoritesView
              onCreate={startCreating}
              onSelect={(dorama) => setSelectedId(dorama.id)}
              onEdit={startEditing}
              onDelete={setPendingDeleteId}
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

          <div className="space-y-6">
            <SpotlightPanel
              dorama={selectedDorama}
              isFavorite={selectedDorama ? isFavorite(selectedDorama.id) : false}
              onToggleFavorite={toggleFavorite}
              isLoading={isGridLoading}
            />
          </div>
        </section>
      </main>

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
        title="Doramani o‘chirmoqchimisiz?"
        description={`"${pendingDeleteDorama?.title ?? "Bu dorama"}" rostdan ham o‘chirilsinmi? Bu amalni ortga qaytarib bo‘lmaydi.`}
        confirmLabel="Ha, o‘chirish"
        cancelLabel="Bekor qilish"
        isDestructive
        isLoading={deleteDoramaMutation.isPending}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId !== null) {
            deleteDoramaMutation.mutate(pendingDeleteId);
          }
        }}
      />
    </div>
  );
}

export default FavoritesPage;
