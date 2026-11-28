import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

    const variantStyles = {
      primary:
        "bg-amber-500 text-stone-950 font-semibold hover:bg-amber-400 active:bg-amber-600 shadow-sm shadow-amber-500/20 border border-amber-400/30",
      secondary:
        "bg-stone-900 text-stone-100 border border-stone-800 hover:bg-stone-850 hover:border-stone-700",
      outline:
        "bg-transparent text-amber-400 border border-amber-500/30 hover:bg-amber-500/10 hover:border-amber-400/60",
      ghost:
        "bg-transparent text-stone-300 hover:text-stone-100 hover:bg-stone-850",
    };

    const sizeStyles = {
      sm: "h-8 px-3 text-xs tracking-wide",
      md: "h-10 px-4 text-sm tracking-wide",
      lg: "h-12 px-6 text-base tracking-wide",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
