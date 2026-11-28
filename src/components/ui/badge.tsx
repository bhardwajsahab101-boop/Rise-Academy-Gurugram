import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "success" | "warning" | "danger" | "neutral";
}

export function Badge({ className, variant = "neutral", children, ...props }: BadgeProps) {
  const variantStyles = {
    gold: "bg-amber-500/10 text-amber-300 border border-amber-500/30",
    success: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",
    warning: "bg-amber-500/10 text-amber-300 border border-amber-500/30",
    danger: "bg-rose-500/10 text-rose-300 border border-rose-500/30",
    neutral: "bg-stone-800/60 text-stone-300 border border-stone-700/60",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
