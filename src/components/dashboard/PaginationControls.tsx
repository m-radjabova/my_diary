import { motion, AnimatePresence } from "framer-motion";
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiChevronsLeft, 
  FiChevronsRight,
  FiMoreHorizontal
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { PaginationControlsSkeleton } from "./DashboardSkeletons";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  totalItems?: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

function PaginationControls({
  page,
  totalPages,
  totalItems,
  onPageChange,
  isLoading = false,
}: PaginationControlsProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return <PaginationControlsSkeleton />;
  }

  if (totalPages <= 1) {
    return null;
  }

  // Generate page numbers with ellipsis
  const getPageNumbers = () => {
    const delta = 2;
    const range: number[] = [];
    const rangeWithDots: Array<number | "..."> = [];
    let lastPage: number | undefined;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (lastPage !== undefined) {
        if (i - lastPage === 2) {
          rangeWithDots.push(lastPage + 1);
        } else if (i - lastPage !== 1) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      lastPage = i;
    });

    return rangeWithDots;
  };

  const pageNumbers = getPageNumbers();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="theme-panel-strong relative overflow-hidden rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
    >
      {/* Background decoration */}
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative flex flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Page info */}
        <div className="flex items-center gap-3">
          <div className="theme-soft flex items-center gap-2 rounded-xl px-3 py-1.5">
            <span className="theme-text-muted text-xs font-medium">{t("pagination.page")}</span>
            <span className="theme-text text-sm font-bold">{page}</span>
            <span className="theme-text-subtle text-xs">{t("pagination.of")}</span>
            <span className="theme-text-secondary text-sm font-semibold">{totalPages}</span>
          </div>
          
          <div className="theme-text-subtle hidden items-center gap-2 text-xs sm:flex">
            <span className="h-4 w-px bg-[var(--panel-border)]" />
            <span>{totalItems ?? totalPages} {t("pagination.items")}</span>
          </div>
        </div>

        {/* Pagination controls */}
        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-start sm:gap-1.5">
          {/* First page */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => onPageChange(1)}
            disabled={page === 1}
            className="theme-soft theme-text-secondary hidden h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 hover:text-[var(--theme-text)] disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
          >
            <FiChevronsLeft className="w-4 h-4" />
          </motion.button>

          {/* Previous */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="theme-soft theme-text-secondary flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 hover:text-[var(--theme-text)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronLeft className="w-4 h-4" />
          </motion.button>

          {/* Page numbers */}
          <div className="hidden items-center gap-1 sm:flex">
            <AnimatePresence mode="wait">
              {pageNumbers.map((pageNumber, index) => {
                if (pageNumber === "...") {
                  return (
                    <motion.div
                      key={`dots-${index}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="theme-text-subtle flex h-9 w-9 items-center justify-center"
                    >
                      <FiMoreHorizontal className="w-4 h-4" />
                    </motion.div>
                  );
                }

                const isActive = pageNumber === page;
                return (
                  <motion.button
                    key={pageNumber}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => onPageChange(pageNumber as number)}
                    className={`relative flex h-9 min-w-[36px] items-center justify-center rounded-xl px-3 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30 scale-105"
                        : "theme-soft theme-text-secondary hover:text-[var(--theme-text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activePage"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600"
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{pageNumber}</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="theme-soft theme-text flex min-w-0 flex-1 items-center justify-center rounded-xl px-3 py-2 text-sm font-semibold sm:hidden">
            {page} / {totalPages}
          </div>

          {/* Next */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            className="theme-soft theme-text-secondary flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 hover:text-[var(--theme-text)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronRight className="w-4 h-4" />
          </motion.button>

          {/* Last page */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => onPageChange(totalPages)}
            disabled={page === totalPages}
            className="theme-soft theme-text-secondary hidden h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-105 hover:text-[var(--theme-text)] disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
          >
            <FiChevronsRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Mobile page indicator */}
        <div className="theme-text-subtle flex items-center gap-2 text-xs sm:hidden">
          <span className="h-4 w-px bg-[var(--panel-border)]" />
          <span>{totalItems ?? totalPages} {t("pagination.items")}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="theme-soft relative mt-4 h-1 w-full overflow-hidden rounded-full">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(page / totalPages) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>
    </motion.div>
  );
}

export default PaginationControls;
