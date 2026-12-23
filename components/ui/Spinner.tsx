// components/ui/Spinner.tsx
"use client";

import { cn } from "@/utils/cn";

interface SpinnerProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: "primary" | "white" | "gray";
  className?: string;
}

export function Spinner({
  size = "md",
  color = "primary",
  className,
}: SpinnerProps) {
  const sizeMap = {
    xs: "w-4 h-4 border-2",
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
    xl: "w-16 h-16 border-4",
  };

  const colorMap = {
    primary: "border-[#1e2a22] border-t-transparent",
    white: "border-white border-t-transparent",
    gray: "border-gray-400 border-t-transparent",
  };

  return (
    <div
      className={cn(
        "rounded-full animate-spin",
        sizeMap[size],
        colorMap[color],
        className,
      )}
    />
  );
}
