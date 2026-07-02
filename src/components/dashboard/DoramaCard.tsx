import { FiEdit3, FiStar, FiTrash2, FiEye, FiClock, FiPlay, FiCheckCircle, FiBookmark, FiHeart } from "react-icons/fi";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { Dorama } from "../../types/types";
import { STATUS_META, formatRating, getInitials, getPosterTone, getStatusLabel } from "./dashboardUtils";

interface DoramaCardProps {
  dorama: Dorama;
  index: number;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (dorama: Dorama) => void;
  onEdit: (dorama: Dorama) => void;
  onDelete: (doramaId: number) => void;
  onToggleFavorite: (doramaId: number) => void;
}

function DoramaCard({
  dorama,
  index,
  isSelected,
  isFavorite,
  onSelect,
  onEdit,
  onDelete,
  onToggleFavorite,
}: DoramaCardProps) {
  const { t } = useTranslation();
  const statusMeta = STATUS_META[dorama.status];
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getStatusIcon = () => {
    switch (dorama.status) {
      case "completed": return <FiCheckCircle className="w-3.5 h-3.5" />;
      case "watching": return <FiPlay className="w-3.5 h-3.5" />;
      case "plan_to_watch": return <FiBookmark className="w-3.5 h-3.5" />;
      default: return <FiClock className="w-3.5 h-3.5" />;
    }
  };

  const description = dorama.description || dorama.note || "";
  const hasDescription = description.length > 0;
  const isLongDescription = description.length > 120;
  const favoriteButtonClassName = isFavorite
    ? "border-rose-400/40 bg-rose-500/20 text-rose-600 shadow-lg shadow-rose-500/20 dark:text-rose-200"
    : "border-[var(--panel-border)] bg-[rgba(255,255,255,0.88)] text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-600 dark:border-white/10 dark:bg-black/50 dark:text-slate-200 dark:shadow-none dark:hover:text-rose-200";
  const handleSelect = () => onSelect(dorama);
  const handlePosterKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelect();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.45, 
        delay: index * 0.06,
        ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number]
      }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.25, ease: "easeOut" }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`theme-panel group relative overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-xl transition-shadow duration-500 ${
        isSelected 
          ? "border-violet-400/50 shadow-violet-500/25 shadow-2xl ring-1 ring-violet-400/30" 
          : "hover:border-[color:rgba(148,163,184,0.35)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.14)] dark:hover:border-white/20 dark:hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
      }`}
    >
      <div className="flex gap-3 p-3 sm:hidden">
        <div
          role="button"
          tabIndex={0}
          onClick={handleSelect}
          onKeyDown={handlePosterKeyDown}
          className="relative w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--panel-border)] bg-[rgba(255,255,255,0.72)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/10 dark:bg-slate-800 dark:focus-visible:ring-offset-slate-900"
        >
          <div className="relative aspect-[0.72]">
            {dorama.poster_url ? (
              <>
                {!isImageLoaded && (
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-800 via-slate-700/50 to-slate-800" />
                )}
                <img
                  src={dorama.poster_url}
                  alt={dorama.title}
                  className={`h-full w-full object-cover transition-opacity duration-700 ${
                    isImageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setIsImageLoaded(true)}
                />
              </>
            ) : (
              <div className={`flex h-full w-full items-end bg-gradient-to-br ${getPosterTone(index)} p-3`}>
                <div className="space-y-2">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-sm font-black text-white backdrop-blur-md">
                    {getInitials(dorama.title)}
                  </div>
                  <p className="line-clamp-2 text-sm font-bold leading-tight text-white drop-shadow-lg">
                    {dorama.title}
                  </p>
                </div>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

            <div className="absolute left-2 top-2">
              <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-1 text-[9px] font-semibold backdrop-blur-md ${statusMeta.chipClassName}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClassName}`} />
                {getStatusLabel(dorama.status, t)}
              </span>
            </div>

            <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full border border-white/5 bg-black/60 px-2 py-1 backdrop-blur-md">
              <FiEye className="h-3 w-3 text-slate-300 dark:text-slate-300" />
              <span className="text-[10px] font-medium text-white dark:text-slate-200">{dorama.watched_count}x</span>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={handleSelect}
                className="min-w-0 flex-1 text-left"
              >
                <h3 className="theme-text line-clamp-2 text-base font-semibold leading-tight transition-colors hover:text-violet-500 dark:hover:text-violet-300">
                  {dorama.title}
                </h3>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(dorama.id)}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${favoriteButtonClassName}`}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                title={isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                <FiHeart className={`h-3.5 w-3.5 ${isFavorite ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-500">
                <FiStar className="h-3 w-3 fill-current" />
                {formatRating(dorama.rating)}
              </span>
              {dorama.year ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--panel-border)] bg-[rgba(255,255,255,0.78)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:border-white/10 dark:bg-white/5 dark:text-slate-500 dark:shadow-none">
                  <FiClock className="h-3 w-3" />
                  {dorama.year}
                </span>
              ) : null}
              {isFavorite ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-600 dark:text-rose-500">
                  <FiHeart className="h-3 w-3 fill-current" />
                  {t("card.favorite")}
                </span>
              ) : null}
            </div>

            {hasDescription ? (
              <div>
                <p
                  className={`theme-text-muted text-xs leading-relaxed ${
                    isDescriptionExpanded || !isLongDescription ? "" : "line-clamp-3"
                  }`}
                >
                  {description}
                </p>
                {isLongDescription ? (
                  <button
                    type="button"
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="mt-1 text-xs font-medium text-violet-500 transition-colors hover:text-violet-400 dark:text-violet-400 dark:hover:text-violet-300"
                  >
                    {isDescriptionExpanded ? t("card.showLess") : t("card.readMore")}
                  </button>
                ) : null}
              </div>
            ) : (
              <p className="theme-text-subtle flex items-center gap-1.5 text-xs italic leading-relaxed">
                <FiEdit3 className="h-3 w-3" />
                {t("card.noDescription")}
              </p>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onEdit(dorama)}
              className="theme-text inline-flex items-center justify-center gap-1.5 rounded-xl border border-[rgba(139,92,246,0.16)] bg-[rgba(139,92,246,0.08)] px-3 py-2 text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-all duration-300 hover:border-violet-400/35 hover:bg-violet-500/14 hover:text-violet-700 dark:border-dark/10 dark:bg-white/5 dark:text-dark dark:shadow-none dark:hover:text-violet-200"
            >
              <FiEdit3 className="h-3.5 w-3.5" />
              {t("common.edit")}
            </button>
            <button
              type="button"
              onClick={() => onDelete(dorama.id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-400/22 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 transition-all duration-300 hover:border-rose-400/40 hover:bg-rose-500/15 dark:text-rose-500"
            >
              <FiTrash2 className="h-3.5 w-3.5" />
              {t("common.delete")}
            </button>
          </div>
        </div>
      </div>

      <div className="hidden sm:block">
      {/* Animated background gradient on hover */}
      <motion.div 
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className={`absolute inset-0 ${
          isSelected 
            ? "bg-gradient-to-br from-violet-500/10 via-fuchsia-500/8 to-transparent" 
            : "bg-gradient-to-br from-white/[0.06] via-white/3 to-transparent"
        }`}
      />

      {/* Top decorative line */}
      <motion.div 
        animate={{ opacity: isHovered || isSelected ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-violet-400/60 to-transparent`}
      />

      {/* Left decorative line */}
      <motion.div 
        animate={{ opacity: isHovered || isSelected ? 1 : 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="absolute top-0 bottom-0 left-0 w-0.5 bg-gradient-to-b from-violet-400/40 via-transparent to-transparent"
      />
      
      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 z-20">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-violet-500/30"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
            </span>
            {t("card.selected")}
          </motion.div>
        </div>
      )}

      {/* Poster/Image Section */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleSelect}
        onKeyDown={handlePosterKeyDown}
        className="block w-full text-left relative focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 rounded-t-2xl"
      >
        <div className="relative aspect-[0.95] overflow-hidden bg-[rgba(255,255,255,0.72)] dark:bg-slate-800 sm:aspect-[0.9] xl:aspect-[0.82]">
          {dorama.poster_url ? (
            <>
              {/* Image shimmer placeholder */}
              {!isImageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700/50 to-slate-800 animate-pulse" />
              )}
              <motion.img 
                src={dorama.poster_url} 
                alt={dorama.title} 
                initial={{ scale: 1 }}
                animate={isHovered ? { scale: 1.08 } : { scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full w-full object-cover transition-opacity duration-700 ${
                  isImageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setIsImageLoaded(true)}
              />
            </>
          ) : (
            <div className={`flex h-full w-full items-end bg-gradient-to-br ${getPosterTone(index)} p-3 sm:p-6`}>
              <div className="max-w-[90%] space-y-2 sm:max-w-[85%] sm:space-y-3">
                <motion.div
                  animate={isHovered ? { scale: 1.1, rotate: isSelected ? 0 : -3 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-lg font-black text-white backdrop-blur-md shadow-lg sm:h-14 sm:w-14 sm:text-2xl"
                >
                  {getInitials(dorama.title)}
                </motion.div>
                <p className="line-clamp-2 text-base font-bold leading-tight text-white drop-shadow-lg sm:text-2xl">
                  {dorama.title}
                </p>
              </div>
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-90" />
          
          {/* Hover overlay effect */}
          <motion.div 
            animate={{ opacity: isHovered ? 0.4 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-gradient-to-t from-violet-900/40 to-transparent"
          />

          {/* Top-left: Status badge */}
          <div className="absolute left-2 top-2 z-10 sm:left-3 sm:top-3">
            <motion.span 
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold backdrop-blur-md shadow-lg transition-shadow duration-300 hover:shadow-xl sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs ${statusMeta.chipClassName}`}
            >
              {/* Status dot */}
              <span className={`relative flex h-2 w-2 ${statusMeta.dotClassName}`}>
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${statusMeta.dotClassName}`} />
                <span className={`relative inline-flex rounded-full h-2 w-2 ${statusMeta.dotClassName}`} />
              </span>
              {getStatusIcon()}
              {getStatusLabel(dorama.status, t)}
            </motion.span>
          </div>

          {/* Top-right: Rating badge */}
          <div className="absolute right-2 top-2 z-10 flex items-center gap-1.5 sm:right-3 sm:top-3 sm:gap-2">
            <motion.button
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onToggleFavorite(dorama.id);
              }}
              className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 sm:h-9 sm:w-9 ${favoriteButtonClassName}`}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <FiHeart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isFavorite ? "fill-current" : ""}`} />
            </motion.button>

            <motion.div 
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              whileHover={{ scale: 1.1 }}
              className="flex items-center gap-1 rounded-full border border-amber-400/20 bg-black/60 px-2 py-1 backdrop-blur-md shadow-lg sm:px-2.5 sm:py-1.5"
            >
              <FiStar className="h-3 w-3 text-amber-400 fill-amber-400 sm:h-3.5 sm:w-3.5" />
              <span className="text-[10px] font-bold text-amber-300 tabular-nums sm:text-xs">
                {dorama.rating !== null ? dorama.rating.toFixed(1) : "—"}
              </span>
            </motion.div>
          </div>

          {/* Bottom info bar */}
          <div className="absolute bottom-2 left-2 right-2 z-10 sm:bottom-3 sm:left-3 sm:right-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1 rounded-full border border-white/5 bg-black/60 px-2 py-1 backdrop-blur-md sm:gap-1.5 sm:px-2.5 sm:py-1.5">
                <FiEye className="h-3 w-3 text-slate-100 dark:text-slate-300" />
                <span className="text-[10px] font-medium text-slate-100 tabular-nums dark:text-slate-300 sm:text-xs">
                  {dorama.watched_count}x
                </span>
              </div>
              {dorama.year && (
                <div className="hidden items-center gap-1.5 rounded-full border border-white/5 bg-black/60 px-2.5 py-1.5 backdrop-blur-md sm:flex">
                  <FiClock className="w-3 h-3 text-slate-100 dark:text-slate-300" />
                  <span className="text-xs font-medium text-slate-100 tabular-nums dark:text-slate-300">{dorama.year}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative space-y-2.5 p-3 pt-3 sm:space-y-3 sm:p-4 sm:pt-3.5 lg:space-y-3.5 lg:p-5 lg:pt-4">
        {/* Title with hover effect */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="theme-text flex-1 line-clamp-1 cursor-pointer text-sm font-semibold transition-all duration-300 hover:text-violet-500 dark:hover:text-violet-300 sm:text-base lg:text-lg" onClick={handleSelect}>
            {dorama.title}
          </h3>
          
          {/* Favorite indicator */}
          {isFavorite && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="shrink-0"
            >
              <FiHeart className="h-3.5 w-3.5 text-rose-400 fill-rose-400 sm:h-4 sm:w-4" />
            </motion.span>
          )}
        </div>

        {/* Description / Note */}
        {hasDescription ? (
          <div className="relative">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className={`theme-text-muted text-xs leading-relaxed sm:text-sm lg:text-[15px] ${
                isDescriptionExpanded || !isLongDescription ? "" : "line-clamp-1 sm:line-clamp-2"
              }`}
            >
              {description}
            </motion.p>
            {isLongDescription && (
              <button
                type="button"
                onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                className="mt-1 text-xs font-medium text-violet-500 transition-colors hover:text-violet-400 focus:outline-none focus-visible:text-violet-400 dark:text-violet-400 dark:hover:text-violet-300 dark:focus-visible:text-violet-300"
              >
                {isDescriptionExpanded ? t("card.showLess") : t("card.readMore")}
              </button>
            )}
          </div>
        ) : (
          <p className="theme-text-subtle flex items-center gap-1.5 text-xs italic leading-relaxed sm:text-sm">
            <FiEdit3 className="w-3 h-3" />
            {t("card.noDescription")}
          </p>
        )}

        {/* Divider with gradient */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onEdit(dorama)}
            className="theme-text group/btn relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-[rgba(139,92,246,0.16)] bg-[rgba(139,92,246,0.08)] px-3 py-2 text-xs font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-all duration-300 hover:border-violet-400/35 hover:bg-violet-500/14 hover:text-violet-700 hover:shadow-lg hover:shadow-violet-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/50 dark:border-dark/10 dark:bg-white/5 dark:text-slate-500 dark:shadow-none dark:hover:text-violet-500 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm lg:px-5 lg:py-3"
          >
            <FiEdit3 className="h-3.5 w-3.5 transition-all duration-300 group-hover/btn:rotate-12 group-hover/btn:scale-110 sm:h-4 sm:w-4" />
            <span>{t("common.edit")}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onDelete(dorama.id)}
            className="group/btn relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-rose-400/22 bg-rose-400/8 px-3 py-2 text-xs font-semibold text-rose-700 transition-all duration-300 hover:border-rose-400/40 hover:bg-rose-500/12 hover:text-rose-800 hover:shadow-lg hover:shadow-rose-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50 dark:text-rose-300 dark:hover:text-rose-200 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm lg:px-5 lg:py-3"
          >
            <FiTrash2 className="h-3.5 w-3.5 transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-3 sm:h-4 sm:w-4" />
            <span>{t("common.delete")}</span>
          </motion.button>
        </div>
      </div>
      </div>
    </motion.article>
  );
}

export default DoramaCard;
