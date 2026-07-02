function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-[var(--panel-border)] bg-[rgba(255,255,255,0.5)] dark:bg-white/10 ${className}`}
    />
  );
}

export function DashboardHeroSkeleton() {
  return (
    <section className="space-y-6">
      <div className="theme-panel-strong relative overflow-hidden rounded-[32px] border p-8 shadow-2xl backdrop-blur-xl">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap gap-3">
            <SkeletonBlock className="h-8 w-36 rounded-full" />
            <SkeletonBlock className="h-8 w-28 rounded-full" />
          </div>
          <SkeletonBlock className="h-12 w-3/4 max-w-xl" />
          <SkeletonBlock className="h-5 w-full max-w-2xl" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="theme-soft rounded-2xl border p-6 shadow-xl backdrop-blur-sm"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <SkeletonBlock className="h-4 w-24" />
                <SkeletonBlock className="h-10 w-16" />
              </div>
              <SkeletonBlock className="h-12 w-12" />
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between">
                <SkeletonBlock className="h-3 w-16" />
                <SkeletonBlock className="h-3 w-10" />
              </div>
              <SkeletonBlock className="h-1.5 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DashboardFiltersSkeleton() {
  return (
    <section className="theme-panel relative overflow-hidden rounded-3xl border p-6 backdrop-blur-xl shadow-2xl shadow-black/10">
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <SkeletonBlock key={index} className="h-11 w-28 rounded-xl" />
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SkeletonBlock className="h-9 w-28 rounded-full" />
          <SkeletonBlock className="h-11 w-44 rounded-xl" />
        </div>
      </div>
    </section>
  );
}

export function DoramaGridSkeleton() {
  return (
    <div className="space-y-6">
      <div className="theme-soft flex flex-wrap items-center gap-3 rounded-2xl border p-4 backdrop-blur-xl">
        <SkeletonBlock className="h-6 w-24" />
        <div className="h-6 w-px bg-[var(--panel-border)]" />
        <div className="flex flex-wrap gap-3">
          <SkeletonBlock className="h-5 w-28" />
          <SkeletonBlock className="h-5 w-28" />
          <SkeletonBlock className="h-5 w-28" />
        </div>
        <SkeletonBlock className="ml-auto h-5 w-20" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="theme-panel-strong overflow-hidden rounded-[28px] border shadow-2xl"
          >
            <SkeletonBlock className="aspect-[0.72] w-full rounded-none" />
            <div className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="w-full space-y-2">
                  <SkeletonBlock className="h-6 w-3/4" />
                  <SkeletonBlock className="h-4 w-1/3" />
                </div>
                <SkeletonBlock className="h-10 w-10 shrink-0" />
              </div>
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <div className="grid grid-cols-2 gap-3">
                <SkeletonBlock className="h-16 w-full" />
                <SkeletonBlock className="h-16 w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="theme-soft flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-4">
          <SkeletonBlock className="h-4 w-32" />
          <SkeletonBlock className="h-4 w-24" />
          <SkeletonBlock className="h-4 w-24" />
        </div>
        <SkeletonBlock className="h-4 w-24" />
      </div>
    </div>
  );
}

export function DashboardSidebarSkeleton() {
  return (
    <aside className="space-y-6">
      {Array.from({ length: 3 }).map((_, sectionIndex) => (
        <section
          key={sectionIndex}
          className="theme-panel-strong relative overflow-hidden rounded-2xl border p-6 shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-8 w-8" />
              <SkeletonBlock className="h-6 w-40" />
            </div>
            <SkeletonBlock className="h-6 w-16 rounded-full" />
          </div>
          <div className="space-y-3">
            {Array.from({ length: sectionIndex === 0 ? 4 : 4 }).map((_, itemIndex) => (
              <div key={itemIndex} className="theme-soft rounded-xl border p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <SkeletonBlock className="h-10 w-10" />
                    <div className="space-y-2">
                      <SkeletonBlock className="h-4 w-28" />
                      <SkeletonBlock className="h-3 w-20" />
                    </div>
                  </div>
                  <SkeletonBlock className="h-5 w-14" />
                </div>
                {sectionIndex > 0 ? <SkeletonBlock className="mt-3 h-3 w-full" /> : null}
              </div>
            ))}
          </div>
        </section>
      ))}
    </aside>
  );
}

export function SpotlightPanelSkeleton() {
  return (
    <section className="theme-panel-strong relative overflow-hidden rounded-3xl border p-6 shadow-2xl backdrop-blur-xl sm:p-8">
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="mb-6 flex items-center gap-3 border-b border-[var(--panel-border)] pb-4">
        <SkeletonBlock className="h-10 w-10" />
        <div className="space-y-2">
          <SkeletonBlock className="h-4 w-24" />
          <SkeletonBlock className="h-3 w-40" />
        </div>
        <SkeletonBlock className="ml-auto h-7 w-16 rounded-full" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
        <SkeletonBlock className="aspect-[0.7] w-full" />
        <div className="space-y-6">
          <div className="space-y-3">
            <SkeletonBlock className="h-10 w-2/3" />
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-5/6" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock key={index} className="h-24 w-full" />
            ))}
          </div>
          <SkeletonBlock className="h-32 w-full" />
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock key={index} className="h-20 w-full" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PaginationControlsSkeleton() {
  return (
    <div className="theme-panel-strong relative overflow-hidden rounded-2xl border p-4 shadow-2xl backdrop-blur-xl">
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-9 w-28" />
          <SkeletonBlock className="hidden h-4 w-20 sm:block" />
        </div>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 7 }).map((_, index) => (
            <SkeletonBlock key={index} className="h-9 w-9 rounded-xl" />
          ))}
        </div>
      </div>
      <SkeletonBlock className="mt-4 h-1 w-full rounded-full" />
    </div>
  );
}

export function ProfileStatsSkeleton() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {Array.from({ length: 5 }).map((_, index) => (
        <article
          key={index}
          className="theme-panel relative overflow-hidden rounded-2xl border p-5 shadow-xl backdrop-blur-sm"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              <SkeletonBlock className="h-4 w-20" />
              <SkeletonBlock className="h-10 w-16" />
            </div>
            <SkeletonBlock className="h-11 w-11 rounded-xl" />
          </div>
          <div className="mt-3">
            <SkeletonBlock className="h-1.5 w-full rounded-full" />
          </div>
          <div className="mt-3">
            <SkeletonBlock className="h-3 w-16" />
          </div>
        </article>
      ))}
    </section>
  );
}
