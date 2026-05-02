import Skeleton, { SkeletonCard } from "@/components/Skeleton";

export default function RootLoading() {
  return (
    <div className="space-y-8 md:space-y-10 lg:space-y-12">
      <header className="space-y-3">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-9 w-2/3 max-w-md" />
        <div className="space-y-2 max-w-3xl pt-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
        </div>
      </header>

      <section>
        <Skeleton className="h-3 w-32 mb-3" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-lg border border-graphite-700 bg-graphite-900/60 p-4 min-h-[96px] flex flex-col justify-between"
            >
              <Skeleton className="h-3 w-3/4" />
              <div className="space-y-1">
                <Skeleton className="h-6 w-12" />
                <Skeleton className="h-2 w-16" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <Skeleton className="h-3 w-24 mb-3" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
