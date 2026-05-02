import Skeleton, { SkeletonCard } from "@/components/Skeleton";

export default function BriefsIndexLoading() {
  return (
    <div className="space-y-8 md:space-y-10">
      <header className="space-y-2">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-8 w-64" />
        <div className="space-y-1.5 max-w-3xl pt-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
