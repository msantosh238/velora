// components/ui/PageLoading.tsx
"use client";

import { Package } from "lucide-react";
import { cn } from "@/utils/cn";

interface PageLoadingProps {
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

export function PageLoading({
  text = "Loading...",
  fullScreen = true,
  className,
}: PageLoadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center bg-[#edefea]",
        fullScreen && "min-h-screen",
        className,
      )}>
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-[#1e2a22]/20 border-t-[#1e2a22] animate-spin" />
        <Package className="absolute inset-0 m-auto w-5 h-5 text-[#1e2a22] animate-pulse" />
      </div>
      <p className="mt-4 text-sm text-gray-500 animate-pulse">{text}</p>
    </div>
  );
}
