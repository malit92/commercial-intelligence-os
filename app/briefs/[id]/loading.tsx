import Skeleton, { SkeletonText } from "@/components/Skeleton";

export default function BriefDetailLoading() {
  return (
    <div className="space-y-8 md:space-y-10">
      <Skeleton className="h-3 w-40" />

      <header className="border-b border-graphite-700 pb-6 space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-5 w-40" />
        </div>
        <Skeleton className="h-8 w-3/4" />
      </header>

      <div className="rounded-lg border border-accent-blue/40 bg-accent-blue/5 p-5">
        <Skeleton className="h-3 w-32 mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      <section>
        <Skeleton className="h-3 w-16 mb-2" />
        <SkeletonText lines={2} />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-3 py-1.5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 flex-1" />
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-5 space-y-2">
          <Skeleton className="h-3 w-24 mb-1" />
          <SkeletonText lines={4} />
        </div>
        <div className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-5 space-y-2">
          <Skeleton className="h-3 w-24 mb-1" />
          <SkeletonText lines={4} />
        </div>
      </section>
    </div>
  );
}
