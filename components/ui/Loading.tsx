// components/ui/Loading.tsx
"use client";

import { Loader2, Package, ShoppingBag, Heart } from "lucide-react";
import { cn } from "@/utils/cn";

export type LoadingSize = "xs" | "sm" | "md" | "lg" | "xl";
export type LoadingVariant =
  | "spinner"
  | "dots"
  | "skeleton"
  | "page"
  | "overlay";
export type LoadingColor = "primary" | "white" | "gray";

interface LoadingProps {
  size?: LoadingSize;
  variant?: LoadingVariant;
  color?: LoadingColor;
  className?: string;
  text?: string;
  fullScreen?: boolean;
  transparent?: boolean;
}

const sizeMap: Record<LoadingSize, string> = {
  xs: "w-4 h-4",
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-12 h-12",
  xl: "w-16 h-16",
};

const colorMap: Record<LoadingColor, string> = {
  primary: "border-[#1e2a22] text-[#1e2a22]",
  white: "border-white text-white",
  gray: "border-gray-400 text-gray-400",
};

const textColorMap: Record<LoadingColor, string> = {
  primary: "text-[#1e2a22]",
  white: "text-white",
  gray: "text-gray-500",
};

export function Loading({
  size = "md",
  variant = "spinner",
  color = "primary",
  className,
  text,
  fullScreen = false,
  transparent = false,
}: LoadingProps) {
  const sizeClass = sizeMap[size];
  const colorClass = colorMap[color];
  const textColor = textColorMap[color];

  // Page Loader
  if (variant === "page") {
    return (
      <div
        className={cn(
          "min-h-screen flex flex-col items-center justify-center",
          transparent ? "bg-transparent" : "bg-[#edefea]",
          fullScreen && "fixed inset-0 z-50",
          className,
        )}>
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div
              className={cn(
                "animate-spin rounded-full border-4 border-t-transparent",
                sizeClass,
                colorClass,
              )}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Package
                className={cn(
                  "animate-pulse",
                  size === "xl" ? "w-6 h-6" : "w-4 h-4",
                  textColor,
                )}
              />
            </div>
          </div>
          {text && (
            <p className={cn("text-sm font-medium animate-pulse", textColor)}>
              {text}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Overlay Loader
  if (variant === "overlay") {
    return (
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50",
          className,
        )}>
        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "animate-spin rounded-full border-4 border-t-transparent",
              sizeClass,
              colorClass,
            )}
          />
          {text && (
            <p className={cn("text-sm font-medium", textColor)}>{text}</p>
          )}
        </div>
      </div>
    );
  }

  // Dots Loader
  if (variant === "dots") {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded-full animate-bounce",
              size === "xs"
                ? "w-1.5 h-1.5"
                : size === "sm"
                  ? "w-2 h-2"
                  : size === "md"
                    ? "w-3 h-3"
                    : size === "lg"
                      ? "w-4 h-4"
                      : "w-5 h-5",
              color === "primary"
                ? "bg-[#1e2a22]"
                : color === "white"
                  ? "bg-white"
                  : "bg-gray-400",
            )}
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
        {text && <span className={cn("text-sm ml-2", textColor)}>{text}</span>}
      </div>
    );
  }

  // Skeleton Loader
  if (variant === "skeleton") {
    return (
      <div className={cn("animate-pulse space-y-3", className)}>
        <div
          className={cn(
            "bg-gray-200 rounded-lg",
            size === "xs"
              ? "h-4 w-16"
              : size === "sm"
                ? "h-6 w-24"
                : size === "md"
                  ? "h-8 w-32"
                  : size === "lg"
                    ? "h-12 w-48"
                    : "h-16 w-64",
          )}
        />
        <div className="space-y-2">
          <div className="h-2 bg-gray-200 rounded w-3/4" />
          <div className="h-2 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    );
  }

  // Default Spinner
  return (
    <div className={cn("flex items-center justify-center gap-3", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-4 border-t-transparent",
          sizeClass,
          colorClass,
        )}
      />
      {text && (
        <span className={cn("text-sm font-medium", textColor)}>{text}</span>
      )}
    </div>
  );
}

// Button Loading
export function ButtonLoading({
  text = "Loading...",
  size = "sm",
  color = "white",
}: {
  text?: string;
  size?: LoadingSize;
  color?: LoadingColor;
}) {
  return (
    <span className="flex items-center gap-2">
      <Loader2
        className={cn(
          "animate-spin",
          size === "xs"
            ? "w-3 h-3"
            : size === "sm"
              ? "w-4 h-4"
              : size === "md"
                ? "w-5 h-5"
                : "w-6 h-6",
          color === "white" ? "text-white" : "text-[#1e2a22]",
        )}
      />
      {text}
    </span>
  );
}

// Card Loading Skeleton
export function CardSkeleton({ count = 1 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-[#e7e7e4] rounded-[18px] overflow-hidden animate-pulse">
          <div className="aspect-square bg-gray-200" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-200 rounded w-1/2" />
            <div className="h-6 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 bg-gray-200 rounded w-1/3" />
              <div className="h-8 bg-gray-200 rounded w-1/3" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Product Detail Skeleton
export function ProductDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-32 mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="aspect-square bg-gray-200 rounded-2xl" />
        </div>
        <div className="space-y-6">
          <div>
            <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
            <div className="h-10 bg-gray-200 rounded w-3/4" />
            <div className="h-6 bg-gray-200 rounded w-full mt-2" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-32" />
            <div className="h-6 bg-gray-200 rounded w-24" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-24" />
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 bg-gray-200 rounded-full" />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-24" />
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-10 bg-gray-200 rounded" />
              ))}
            </div>
          </div>
          <div className="h-12 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// Cart Skeleton
export function CartSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between items-center mb-8">
        <div className="h-8 bg-gray-200 rounded w-48" />
        <div className="h-6 bg-gray-200 rounded w-24" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white border border-[#e7e7e4] rounded-[18px] p-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-gray-200 rounded-lg" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="flex gap-2">
                      <div className="w-24 h-8 bg-gray-200 rounded" />
                    </div>
                    <div className="h-6 bg-gray-200 rounded w-16" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#e7e7e4] rounded-[18px] p-6">
            <div className="h-6 bg-gray-200 rounded w-32 mb-4" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-20" />
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-20" />
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <div className="h-6 bg-gray-200 rounded w-20" />
                  <div className="h-6 bg-gray-200 rounded w-24" />
                </div>
              </div>
            </div>
            <div className="h-12 bg-gray-200 rounded-xl mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Checkout Skeleton
export function CheckoutSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between items-center mb-8">
        <div className="h-8 bg-gray-200 rounded w-32" />
        <div className="h-8 bg-gray-200 rounded w-24" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-[#e7e7e4] p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full" />
              <div>
                <div className="h-6 bg-gray-200 rounded w-48" />
                <div className="h-4 bg-gray-200 rounded w-32" />
              </div>
            </div>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-24" />
                  <div className="h-10 bg-gray-200 rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-[#e7e7e4] p-6">
            <div className="h-6 bg-gray-200 rounded w-32 mb-4" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded" />
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
