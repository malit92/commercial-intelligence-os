import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent-teal text-navy-950 border border-accent-teal hover:bg-accent-teal/90 hover:border-accent-teal/90 font-medium",
  secondary:
    "bg-transparent border border-accent-teal/40 text-accent-teal hover:bg-accent-teal/10 hover:border-accent-teal/60",
  ghost:
    "bg-graphite-800/60 border border-graphite-700 text-slate-300 hover:bg-graphite-700 hover:text-slate-100 hover:border-graphite-600",
  danger:
    "bg-transparent border border-accent-red/40 text-accent-red hover:bg-accent-red/10 hover:border-accent-red/60",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: never;
  };

type LinkProps = CommonProps &
  Omit<ComponentProps<typeof Link>, "className" | "children"> & {
    href: string;
  };

export default function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "secondary",
    size = "md",
    className,
    children,
    ...rest
  } = props;
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if ("href" in rest && rest.href) {
    return (
      <Link className={classes} {...(rest as ComponentProps<typeof Link>)}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}
