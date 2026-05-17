"use client";

import { cn } from "@/lib/utils";

interface LoadingShimmerProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

export function LoadingShimmer({
  className,
  width = "w-full",
  height = "h-4",
  rounded = "md",
}: LoadingShimmerProps) {
  const roundedClasses = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    full: "rounded-full",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-white/5",
        width,
        height,
        roundedClasses[rounded],
        className
      )}
    >
      <div
        className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)",
        }}
      />
    </div>
  );
}

export function LoadingCard() {
  return (
    <div className="glass-card p-6 space-y-4">
      <LoadingShimmer height="h-6" width="w-3/4" />
      <LoadingShimmer height="h-4" width="w-full" />
      <LoadingShimmer height="h-4" width="w-5/6" />
      <div className="flex gap-2 mt-4">
        <LoadingShimmer height="h-8" width="w-20" rounded="lg" />
        <LoadingShimmer height="h-8" width="w-20" rounded="lg" />
      </div>
    </div>
  );
}

export function LoadingGrid({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <LoadingCard key={i} />
      ))}
    </div>
  );
}

// Made with Bob
