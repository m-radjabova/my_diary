import { useEffect, useMemo, useState } from "react";
import Drawer from "@mui/material/Drawer";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  FiX, 
  FiSave, 
  FiUpload, 
  FiImage, 
  FiLink, 
  FiTrash2,
  FiInfo,
  FiStar,
  FiCalendar,
  FiEye,
  FiEdit3,
  FiCheckCircle,
  FiPlay,
  FiBookmark,
  FiClock
} from "react-icons/fi";
import type { DoramaPayload, DoramaStatus } from "../../types/types";
import { STATUS_OPTIONS, getStatusLabel } from "./dashboardUtils";

interface DoramaFormPanelProps {
  open: boolean;
  form: DoramaPayload;
  isEditing: boolean;
  isSubmitting: boolean;
  error: string | null;
  posterMode: "url" | "upload";
  posterFile: File | null;
  currentPosterUrl: string | null;
  onClose: () => void;
  onChange: <K extends keyof DoramaPayload>(field: K, value: DoramaPayload[K]) => void;
  onPosterModeChange: (mode: "url" | "upload") => void;
  onPosterFileChange: (file: File | null) => void;
  onSubmit: () => void;
}

const fieldClassName =
  "theme-input w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-violet-400/50 focus:shadow-lg focus:shadow-violet-500/10 disabled:cursor-not-allowed disabled:opacity-60";

function DoramaFormPanel({
  open,
  form,
  isEditing,
  isSubmitting,
  error,
  posterMode,
  posterFile,
  currentPosterUrl,
  onClose,
  onChange,
  onPosterModeChange,
  onPosterFileChange,
  onSubmit,
}: DoramaFormPanelProps) {
  const { t } = useTranslation();
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const uploadPreviewUrl = useMemo(() => (posterFile ? URL.createObjectURL(posterFile) : null), [posterFile]);

  useEffect(() => {
    return () => {
      if (uploadPreviewUrl) {
        URL.revokeObjectURL(uploadPreviewUrl);
      }
    };
  }, [uploadPreviewUrl]);

  const previewUrl = posterMode === "upload" ? uploadPreviewUrl ?? currentPosterUrl : form.poster_url?.trim() || currentPosterUrl;

  const getStatusIcon = (status: DoramaStatus) => {
    switch (status) {
      case "completed": return <FiCheckCircle className="w-4 h-4" />;
      case "watching": return <FiPlay className="w-4 h-4" />;
      case "plan_to_watch": return <FiBookmark className="w-4 h-4" />;
      default: return <FiClock className="w-4 h-4" />;
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 600, lg: 680 },
            background: "transparent",
            color: "var(--text-primary)",
            borderLeft: "none",
            boxShadow: "none",
          },
        },
      }}
    >
      <div className="theme-page relative h-full overflow-hidden">
        {/* Background decorations */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-violet-400/5 blur-3xl" />
        
        {/* Grid pattern */}
        <div className="theme-grid absolute inset-0" />

        <div className="relative flex h-full flex-col">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="theme-soft relative border-b px-4 py-5 backdrop-blur-xl sm:px-6 sm:py-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
                    <FiEdit3 className="w-3 h-3" />
                    {isEditing ? t("form.editMode") : t("form.newMode")}
                  </span>
                  <span className="theme-text-muted text-xs">•</span>
                  <span className="theme-text-muted text-xs">{t("form.doramaEditor")}</span>
                </div>
                <h2 className="theme-text text-xl font-bold sm:text-2xl">
                  {isEditing ? (
                    <>
                      {t("form.editing", { title: form.title || t("dashboard.doramaFallback") }).replace(form.title || t("dashboard.doramaFallback"), "")}
                      <span className="text-violet-400">{form.title || t("dashboard.doramaFallback")}</span>
                    </>
                  ) : (
                    t("form.createNewDorama")
                  )}
                </h2>
                <p className="theme-text-muted text-sm">
                  {isEditing 
                    ? t("form.editSubtitle")
                    : t("form.createSubtitle")
                  }
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="theme-soft theme-text-secondary flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiX className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Form */}
          <form
            id="dorama-drawer-form"
            className="flex-1 space-y-5 overflow-y-auto px-4 py-5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent sm:space-y-6 sm:px-6 sm:py-6"
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            {/* Basic Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="theme-soft relative space-y-4 rounded-2xl border p-4 backdrop-blur-sm sm:p-5"
            >
              <div className="theme-text-secondary flex items-center gap-2 text-sm font-semibold">
                <FiInfo className="w-4 h-4 text-violet-400" />
                {t("form.basicInformation")}
              </div>

              <label className="block space-y-2">
                <span className="theme-text-secondary text-sm font-medium">
                  {t("common.title")} <span className="text-rose-400">*</span>
                </span>
                <input
                  value={form.title}
                  onChange={(event) => onChange("title", event.target.value)}
                  onFocus={() => setFocusedField("title")}
                  onBlur={() => setFocusedField(null)}
                  className={`${fieldClassName} ${focusedField === "title" ? "border-violet-400/50 shadow-lg shadow-violet-500/10" : ""}`}
                  placeholder={t("form.enterTitle")}
                  required
                  disabled={isSubmitting}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span className="theme-text-secondary text-sm font-medium">{t("common.status")}</span>
                  <div className="relative">
                    <select
                      value={form.status}
                      onChange={(event) => onChange("status", event.target.value as DoramaStatus)}
                      className={`${fieldClassName} appearance-none cursor-pointer`}
                      disabled={isSubmitting}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status} className="bg-white text-slate-900">
                          {getStatusLabel(status, t)}
                        </option>
                      ))}
                    </select>
                    <div className="theme-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      {getStatusIcon(form.status)}
                    </div>
                  </div>
                </label>

                <label className="block space-y-2">
                  <span className="theme-text-secondary text-sm font-medium">{t("common.watchedCount")}</span>
                  <div className="relative">
                    <FiEye className="theme-text-subtle absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      min={0}
                      value={form.watched_count ?? ""}
                      onChange={(event) => onChange("watched_count", event.target.value ? Number(event.target.value) : undefined)}
                      className={`${fieldClassName} pl-10`}
                      placeholder={t("common.optional")}
                      disabled={isSubmitting}
                    />
                  </div>
                </label>

                <label className="block space-y-2">
                  <span className="theme-text-secondary text-sm font-medium">{t("common.year")}</span>
                  <div className="relative">
                    <FiCalendar className="theme-text-subtle absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      min={1900}
                      max={2100}
                      value={form.year ?? ""}
                      onChange={(event) => onChange("year", event.target.value ? Number(event.target.value) : null)}
                      className={`${fieldClassName} pl-10`}
                      placeholder={t("form.yearPlaceholder")}
                      disabled={isSubmitting}
                    />
                  </div>
                </label>

                <label className="block space-y-2">
                  <span className="theme-text-secondary text-sm font-medium">{t("common.rating")}</span>
                  <div className="relative">
                    <FiStar className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400" />
                    <input
                      type="number"
                      min={0}
                      max={10}
                      step="0.1"
                      value={form.rating ?? ""}
                      onChange={(event) => onChange("rating", event.target.value ? Number(event.target.value) : null)}
                      className={`${fieldClassName} pl-10`}
                      placeholder={t("form.ratingPlaceholder")}
                      disabled={isSubmitting}
                    />
                  </div>
                </label>
              </div>
            </motion.div>

            {/* Poster Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="theme-soft relative space-y-4 rounded-2xl border p-4 backdrop-blur-sm sm:p-5"
            >
              <div className="theme-text-secondary flex items-center gap-2 text-sm font-semibold">
                <FiImage className="w-4 h-4 text-violet-400" />
                {t("form.poster")}
              </div>

              <div className="flex flex-wrap gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onPosterModeChange("url")}
                  disabled={isSubmitting}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    posterMode === "url"
                      ? "border border-violet-400/30 bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-violet-600 shadow-lg shadow-violet-500/20"
                      : "theme-soft theme-text-secondary border hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <FiLink className="w-4 h-4" />
                  {t("form.posterLink")}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onPosterModeChange("upload")}
                  disabled={isSubmitting}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    posterMode === "upload"
                      ? "border border-violet-400/30 bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-violet-600 shadow-lg shadow-violet-500/20"
                      : "theme-soft theme-text-secondary border hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <FiUpload className="w-4 h-4" />
                  {t("form.uploadPoster")}
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                {posterMode === "url" ? (
                  <motion.div
                    key="url"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    <label className="block space-y-2">
                      <span className="theme-text-secondary text-sm font-medium">{t("form.posterLink")}</span>
                      <input
                        value={form.poster_url ?? ""}
                        onChange={(event) => onChange("poster_url", event.target.value)}
                        className={fieldClassName}
                        placeholder={t("form.posterUrlPlaceholder")}
                        disabled={isSubmitting}
                      />
                    </label>
                  </motion.div>
                ) : (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    <label className="theme-soft group relative flex cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border-2 border-dashed px-4 py-12 text-center transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.04] hover:shadow-lg hover:shadow-violet-500/10">
                      <div className="flex flex-col items-center gap-3">
                        <div className="rounded-full bg-violet-500/20 p-4 group-hover:scale-110 transition-transform duration-300">
                          <FiUpload className="w-6 h-6 text-violet-400" />
                        </div>
                        <span className="theme-text text-sm font-semibold">{t("form.uploadPosterHint")}</span>
                        <span className="theme-text-muted text-sm">
                          {posterFile ? posterFile.name : t("form.uploadPosterFormats")}
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        disabled={isSubmitting}
                        onChange={(event) => onPosterFileChange(event.target.files?.[0] ?? null)}
                      />
                    </label>

                    {posterFile && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => onPosterFileChange(null)}
                        disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-300 transition-all duration-300 hover:border-rose-400/40 hover:bg-rose-500/20 sm:w-auto"
                      >
                        <FiTrash2 className="w-4 h-4" />
                        {t("form.removeFile")}
                      </motion.button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Preview */}
              <div className="theme-soft overflow-hidden rounded-xl border">
                {previewUrl ? (
                  <motion.img 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    src={previewUrl} 
                    alt={t("form.posterPreviewAlt")}
                    className="aspect-[0.7] w-full object-cover"
                  />
                ) : (
                  <div className="theme-panel-strong flex aspect-[0.7] flex-col items-center justify-center p-6 text-center">
                    <FiImage className="theme-text-subtle mb-3 h-12 w-12" />
                    <p className="theme-text-muted text-sm">{t("form.posterPreviewTitle")}</p>
                    <p className="theme-text-subtle mt-1 text-xs">{t("form.posterPreviewHint")}</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Description & Note */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <label className="block space-y-2">
                <span className="theme-text-secondary text-sm font-medium">{t("common.description")}</span>
                <textarea
                  rows={3}
                  value={form.description ?? ""}
                  onChange={(event) => onChange("description", event.target.value)}
                  className={fieldClassName}
                  placeholder={t("form.descriptionPlaceholder")}
                  disabled={isSubmitting}
                />
              </label>

              <label className="block space-y-2">
                <span className="theme-text-secondary text-sm font-medium">{t("form.personalReview")}</span>
                <textarea
                  rows={4}
                  value={form.note ?? ""}
                  onChange={(event) => onChange("note", event.target.value)}
                  className={fieldClassName}
                  placeholder={t("form.reviewPlaceholder")}
                  disabled={isSubmitting}
                />
              </label>
            </motion.div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2">
                    <FiInfo className="w-4 h-4 text-rose-400" />
                    {error}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Footer */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="theme-soft relative border-t px-4 py-4 backdrop-blur-xl sm:px-6 sm:py-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="theme-soft theme-text-secondary w-full rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {t("common.cancel")}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                form="dorama-drawer-form"
                disabled={isSubmitting}
                className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/50 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <>
                    <FiSave className="w-4 h-4" />
                    {isEditing ? t("form.saveChanges") : t("form.createDorama")}
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </Drawer>
  );
}

export default DoramaFormPanel;
