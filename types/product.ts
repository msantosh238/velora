import type { LucideIcon } from "lucide-react";

export interface ViewMeta {
  label: string;
  Icon: LucideIcon;
}

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface SizeOption {
  value: string;
  available: boolean;
}

export interface GalleryImage {
  label: string;
  Icon: LucideIcon;
  from: string;
  to: string;
  angle: number;
}

// A single catalog product. Every product carries its own color
// options so the gallery can be rebuilt per-color on the detail page.
export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviews: number;
  sku: string;
  description: string;
  colors: ColorOption[];
}

export type CartState = "idle" | "adding" | "added";

export interface Point {
  x: number;
  y: number;
}

export interface Lens {
  left: number;
  top: number;
  w: number;
  h: number;
}
