import type { GalleryImage } from "@/types/product";
import { VIEW_META } from "@/data/product";

export function shade(hex: string, percent: number): string {
  const num = Number.parseInt(hex.slice(1), 16);

  let r = (num >> 16) + Math.round(2.55 * percent);

  let g = ((num >> 8) & 0x00ff) + Math.round(2.55 * percent);

  let b = (num & 0x0000ff) + Math.round(2.55 * percent);

  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));

  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function buildImages(hex: string): GalleryImage[] {
  return VIEW_META.map((view, index) => ({
    label: view.label,
    Icon: view.Icon,
    from: shade(hex, 18 - index * 3),
    to: shade(hex, -18 + index * 2),
    angle: 120 + index * 15,
  }));
}
