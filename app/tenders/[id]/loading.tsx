import Skeleton, { SkeletonText } from "@/components/Skeleton";

export default function TenderDetailLoading() {
  return (
    <div className="space-y-8 md:space-y-10">
      <Skeleton className="h-3 w-40" />

      <header className="space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-8 w-3/4" />
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-graphite-800 bg-graphite-900/30 p-3"
          >
            <Skeleton className="h-2 w-20 mb-2" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ))}
      </section>

      <section>
        <Skeleton className="h-3 w-32 mb-2" />
        <SkeletonText lines={3} />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-5 space-y-3">
          <Skeleton className="h-3 w-1/2" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-5">
          <Skeleton className="h-3 w-32 mb-3" />
          <SkeletonText lines={3} />
        </div>
      </section>
    </div>
  );
}
