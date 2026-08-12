import * as React from "react";
import { cn } from "./button";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-slate-800/80 border border-slate-700/40",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
