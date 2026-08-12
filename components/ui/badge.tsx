import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./button";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-cyan-600/20 text-cyan-400 border-cyan-500/30",
        secondary:
          "border-transparent bg-slate-800 text-slate-300",
        destructive:
          "border-transparent bg-red-600/20 text-red-400 border-red-500/30",
        outline: "text-slate-300 border-slate-700",
        critical:
          "border-red-500/40 bg-red-500/10 text-red-400 animate-pulse",
        high: "border-orange-500/40 bg-orange-500/10 text-orange-400",
        medium: "border-amber-500/40 bg-amber-500/10 text-amber-400",
        low: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
        pqc: "border-cyan-500/50 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 shadow-sm shadow-cyan-500/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  variant?:
    | "default"
    | "secondary"
    | "destructive"
    | "outline"
    | "critical"
    | "high"
    | "medium"
    | "low"
    | "pqc"
    | (string & {})
    | null;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const validVariants = ["default", "secondary", "destructive", "outline", "critical", "high", "medium", "low", "pqc"];
  const safeVariant = validVariants.includes(String(variant))
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? (variant as any)
    : "default";

  return (
    <div className={cn(badgeVariants({ variant: safeVariant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
