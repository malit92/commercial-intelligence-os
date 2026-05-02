import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Accent = "neutral" | "teal" | "blue" | "amber" | "red";
type Padding = "sm" | "md" | "lg";

const accentBorder: Record<Accent, string> = {
  neutral: "border-graphite-700",
  teal: "border-accent-teal/40",
  blue: "border-accent-blue/40",
  amber: "border-accent-amber/40",
  red: "border-accent-red/40",
};

const paddingMap: Record<Padding, string> = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

interface Props {
  accent?: Accent;
  padding?: Padding;
  className?: string;
  children: ReactNode;
}

export default function Card({
  accent = "neutral",
  padding = "md",
  className,
  children,
}: Props) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-graphite-900/60",
        accentBorder[accent],
        paddingMap[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardLabel({ children }: { children: ReactNode }) {
  return (
    <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">
      {children}
    </div>
  );
}
