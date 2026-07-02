import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiLogOut, FiMenu, FiPlus, FiSearch, FiX, FiHome, FiUser, FiBarChart2, FiHeart } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import type { User } from "../../types/types";
import ThemeToggle from "../ThemeToggle";

interface DashboardHeaderProps {
  user: User | null;
  search?: string;
  onSearchChange?: (value: string) => void;
  onLogout: () => void;
  isLogoutSubmitting?: boolean;
  favoriteCount?: number;
  onPrimaryAction?: () => void;
}

const navItems = [
  { label: "Home", href: "/dashboard", icon: FiHome },
  { label: "Profile", href: "/profile", icon: FiUser },
  { label: "Statistics", href: "/dashboard", icon: FiBarChart2 },
  { label: "Favorites", href: "/favorites", icon: FiHeart },
];

const mobileTabItems = [
  { label: "Home", href: "/dashboard", icon: FiHome },
  { label: "Favorites", href: "/favorites", icon: FiHeart },
  { label: "Profile", href: "/profile", icon: FiUser },
];

function DashboardHeader({
  user,
  search = "",
  onSearchChange,
  onLogout,
  isLogoutSubmitting = false,
  favoriteCount = 0,
  onPrimaryAction,
}: DashboardHeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const isActive = (href: string) => {
    const [pathname, searchPart = ""] = href.split("?");
    return location.pathname === pathname && location.search === (searchPart ? `?${searchPart}` : "");
  };

  return (
    <>
      <header className="theme-panel-strong sticky top-0 z-30 mb-6 hidden border-b shadow-[0_8px_32px_rgba(2,6,23,0.18)] backdrop-blur-2xl before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-violet-500/[0.02] before:to-transparent lg:block lg:mb-8">
        <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-violet-500/25 to-transparent" />
        <div className="absolute top-0 left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-violet-400/10 to-transparent" />

        <div className="mx-auto flex w-full max-w-[1380px] items-center gap-2 px-3 py-3 sm:gap-3 sm:px-6 lg:px-8">
          {/* ---- Logo + Desktop Nav ---- */}
          <div className="flex min-w-0 flex-1 items-center gap-3 lg:gap-10">
             <Link to="/dashboard" className="group flex min-w-0 shrink items-center gap-1.5 sm:gap-2">
               <motion.img
                 src="/cinema.png"
                 alt="KDrama Diary"
                 whileHover={{ scale: 1.05 }}
                 className="h-8 w-auto shrink-0 object-contain drop-shadow-[0_0_12px_rgba(167,139,250,0.2)] sm:h-9"
               />
               <motion.span
                 whileHover={{ scale: 1.02 }}
                 className="theme-text truncate text-[1.2rem] font-semibold leading-none tracking-tight transition-colors duration-300 group-hover:text-violet-500 sm:text-[2rem]"
               >
                 KDrama
               </motion.span>
               <span className="theme-text hidden items-end gap-1 transition-colors duration-300 group-hover:text-violet-500 sm:flex">
                 <motion.span
                   whileHover={{ rotate: [0, -5, 5, -5, 0], transition: { duration: 0.4 } }}
                   className="text-[1.7rem] leading-none text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.28)] sm:text-[2.65rem]"
                   style={{ fontFamily: '"Tangerine", cursive' }}
                 >
                   List
                 </motion.span>
                 <motion.span
                   animate={{ scale: [1, 1.15, 1] }}
                   transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                   className="mb-1 text-lg leading-none text-violet-400"
                 >
                   ♥
                 </motion.span>
               </span>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={"relative isolate overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 " + (active ? "text-violet-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]" : "theme-text-muted hover:text-[var(--text-primary)]")}
                  >
                    {active && (
                      <span className="absolute inset-0 -z-10 rounded-full border border-violet-400/30 bg-gradient-to-b from-violet-500/20 to-violet-600/10" />
                    )}
                    <span className={"absolute inset-0 -z-10 rounded-full bg-white/[0.04] transition-opacity duration-300 " + (active ? "opacity-0" : "opacity-0 hover:opacity-100")} />
                    {active && (
                      <span className="absolute -bottom-px left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-400/60 to-violet-500/80" />
                    )}
                    <span className="inline-flex items-center gap-2">
                      {item.label}
                      {item.label === "Favorites" && favoriteCount > 0 ? (
                        <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-rose-200">
                          {favoriteCount}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* ---- Desktop Search ---- */}
          {onSearchChange ? (
            <label className={`group hidden min-w-[220px] items-center gap-2.5 rounded-full border px-4 py-2.5 transition-all duration-300 lg:flex lg:min-w-[260px] xl:min-w-[300px] ${
              isSearchFocused
                ? "border-violet-400/50 bg-violet-500/[0.08] shadow-[0_0_30px_rgba(139,92,246,0.12),inset_0_1px_0_rgba(139,92,246,0.1)]"
                : "theme-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            }`}>
              <FiSearch className={`shrink-0 text-sm transition-colors duration-300 ${isSearchFocused ? "text-violet-500" : "text-[var(--text-muted)]"}`} />
              <input
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search dramas..."
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="theme-text w-full bg-transparent text-sm placeholder-[var(--text-subtle)] outline-none transition-all duration-300"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="theme-text-subtle shrink-0 rounded-full p-0.5 transition-colors hover:text-[var(--text-primary)]"
                >
                  <FiX className="text-xs" />
                </button>
              )}
            </label>
          ) : null}

          {/* ---- Avatar + Logout + Mobile toggle ---- */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            {onSearchChange ? (
              <button
                type="button"
                onClick={() => setMobileSearchOpen((current) => !current)}
                className="theme-soft theme-text-muted flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-violet-400/30 hover:text-violet-500 lg:hidden"
              >
                {mobileSearchOpen ? <FiX className="h-4 w-4" /> : <FiSearch className="h-4 w-4" />}
              </button>
            ) : null}

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/profile"
                className="theme-soft group relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 hover:border-violet-400/40 hover:shadow-[0_0_24px_rgba(139,92,246,0.15)]"
              >
                <span className="absolute inset-[-2px] rounded-full bg-gradient-to-br from-violet-500/0 to-violet-500/0 opacity-0 transition-all duration-500 group-hover:from-violet-500/20 group-hover:to-violet-600/10 group-hover:opacity-100" />

                {user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.name}
                    className="relative h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <span className="theme-text relative text-xs font-bold tracking-wide">
                    {user?.name?.slice(0, 2).toUpperCase() ?? "MM"}
                  </span>
                )}
                
                {/* Online dot */}
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--input-bg)] bg-emerald-400">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                </span>
              </Link>
            </motion.div>

            <button
              type="button"
              onClick={onLogout}
              disabled={isLogoutSubmitting}
              className="theme-soft theme-text-secondary group relative hidden items-center gap-2 overflow-hidden rounded-full border px-3 py-2 text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-500 hover:shadow-[0_0_20px_rgba(244,63,94,0.08)] disabled:cursor-not-allowed disabled:opacity-60 md:inline-flex"
            >
              {isLogoutSubmitting ? (
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <FiLogOut className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
              <span>{isLogoutSubmitting ? "Logging out..." : "Logout"}</span>
            </button>

            <motion.button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="theme-soft theme-text-muted flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-violet-400/30 hover:text-violet-500 lg:hidden"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <FiX />
                  </motion.span>
                ) : (
                  <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <FiMenu />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileSearchOpen && onSearchChange ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="theme-panel-strong mx-3 mb-4 rounded-2xl border p-3 shadow-[0_20px_60px_rgba(2,6,23,0.18)] backdrop-blur-xl lg:hidden"
            
          >
            <label className="theme-panel-strong theme-text-muted flex items-center gap-2.5 rounded-xl border px-4 py-3 transition-colors focus-within:border-violet-400/30 focus-within:bg-violet-500/[0.06]">
              <FiSearch className="shrink-0 text-sm" />
              <input
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search dramas..."
                className="theme-text w-full bg-transparent text-sm placeholder-[var(--text-subtle)] outline-none"
              />
            </label>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* ---- Mobile navigation drawer ---- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="theme-overlay fixed inset-0 z-40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="theme-panel-strong fixed left-3 right-3 top-[72px] z-50 overflow-hidden rounded-2xl border shadow-[0_30px_80px_rgba(2,6,23,0.2)] backdrop-blur-xl lg:hidden sm:left-4 sm:right-4"
            >
              <div className="divide-y divide-white/[0.04] px-2 py-2">
                {navItems.map((item, index) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={"flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 " + (active ? "bg-violet-500/10 text-violet-500" : "theme-text-muted hover:bg-white/[0.04] hover:text-[var(--text-primary)]")}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="inline-flex items-center gap-2">
                          {item.label}
                          {item.label === "Favorites" && favoriteCount > 0 ? (
                            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-rose-500/20 px-1.5 py-0.5 text-[11px] font-semibold text-rose-200">
                              {favoriteCount}
                            </span>
                          ) : null}
                        </span>
                        {active && (
                          <motion.span
                            layoutId="mobileActiveNav"
                            className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="px-2 pb-1 pt-3">
                  <ThemeToggle />
                </div>

                {onSearchChange && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="px-2 pb-2 pt-3"
                  >
                    <label className="theme-soft theme-text-muted flex items-center gap-2.5 rounded-xl border px-4 py-3 transition-colors focus-within:border-violet-400/30 focus-within:bg-violet-500/[0.06]">
                      <FiSearch className="shrink-0 text-sm" />
                      <input
                        value={search}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Search dramas..."
                        className="theme-text w-full bg-transparent text-sm placeholder-[var(--text-subtle)] outline-none"
                      />
                    </label>
                  </motion.div>
                )}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="px-2 pb-2 pt-3"
                >
                  <button
                    type="button"
                    onClick={onLogout}
                    disabled={isLogoutSubmitting}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLogoutSubmitting ? (
                      <span className="h-4 w-4 rounded-full border-2 border-rose-200/40 border-t-rose-200 animate-spin" />
                    ) : (
                      <FiLogOut />
                    )}
                    {isLogoutSubmitting ? "Logging out..." : "Logout"}
                  </button>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <nav className="theme-panel-strong fixed inset-x-0 bottom-0 z-40 border-t px-3 pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] pt-2 shadow-[0_-12px_36px_rgba(2,6,23,0.18)] backdrop-blur-2xl lg:hidden">
        <div className={`mx-auto grid max-w-md gap-2 ${onPrimaryAction ? "grid-cols-5" : "grid-cols-4"}`}>
          {mobileTabItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.label}
                to={item.href}
                className={`flex min-h-[62px] flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-violet-500/15 text-violet-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    : "theme-text-muted hover:bg-white/[0.04] hover:text-[var(--text-primary)]"
                }`}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 ${active ? "text-violet-600" : ""}`} />
                  {item.label === "Favorites" && favoriteCount > 0 ? (
                    <span className="absolute -right-2 -top-2 inline-flex min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
                      {favoriteCount > 9 ? "9+" : favoriteCount}
                    </span>
                  ) : null}
                </div>
                <span>{item.label}</span>
              </Link>
            );
          })}

          {onPrimaryAction ? (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="theme-text-muted flex min-h-[62px] flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium transition-all duration-200 hover:text-[var(--text-primary)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 text-white shadow-[0_10px_24px_rgba(139,92,246,0.35)]">
                <FiPlus className="h-5 w-5" />
              </span>
              <span>Add</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((current) => !current)}
            className={`flex min-h-[62px] flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-medium transition-all duration-200 ${
              mobileMenuOpen
                ? "bg-violet-500/15 text-violet-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                : "theme-text-muted hover:bg-white/[0.04] hover:text-[var(--text-primary)]"
            }`}
          >
            <FiMenu className={`h-5 w-5 ${mobileMenuOpen ? "text-violet-600" : ""}`} />
            <span>More</span>
          </button>
        </div>
      </nav>
    </>
  );
}

export default DashboardHeader;
