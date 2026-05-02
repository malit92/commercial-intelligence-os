import { cn } from "@/lib/cn";

interface Props {
  className?: string;
  width?: string;
  height?: string;
  rounded?: "sm" | "md" | "lg" | "full";
  ariaLabel?: string;
}

const roundedMap = {
  sm: "rounded",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export default function Skeleton({
  className,
  width,
  height,
  rounded = "md",
  ariaLabel = "Loading",
}: Props) {
  return (
    <span
      role="status"
      aria-label={ariaLabel}
      aria-busy="true"
      className={cn("skeleton block", roundedMap[rounded], className)}
      style={{ width, height }}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)} role="status" aria-label="Loading text">
      {Array.from({ length: lines }).map((_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="skeleton block h-3"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-graphite-700 bg-graphite-900/60 p-5",
        className
      )}
      role="status"
      aria-label="Loading card"
    >
      <Skeleton className="h-4 w-2/3 mb-3" />
      <SkeletonText lines={3} />
      <div className="mt-4 flex gap-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  );
}
