import type { CSSProperties } from "react";

import type { GalleryImage } from "@/types/product";

interface ImageVisualProps {
  image: GalleryImage;
  scale?: number;
  iconSize?: number;
}

export default function ImageVisual({
  image,
  scale = 1,
  iconSize = 132,
}: ImageVisualProps) {
  const { Icon } = image;

  const style: CSSProperties = {
    background: `linear-gradient(
      ${image.angle}deg,
      ${image.from} 0%,
      ${image.to} 100%
    )`,
  };

  return (
    <div
      className="relative w-full h-full min-h-full flex items-center justify-center overflow-hidden"
      style={style}>
      <div
        className="absolute inset-0 opacity-12 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, #fff 0, transparent 35%),
            radial-gradient(circle at 80% 70%, #000 0, transparent 40%)
          `,
        }}
      />

      <Icon
        strokeWidth={1.1}
        className="relative z-2 text-white/92 drop-shadow-[0_16px_30px_rgba(0,0,0,0.18)]"
        style={{
          width: iconSize * scale,
          height: iconSize * scale,
        }}
      />

      <span
        className="absolute bottom-4.5 left-4.5 z-3 text-white/85 font-semibold tracking-[0.02em]"
        style={{
          fontSize: 12 * scale,
        }}>
        {image.label}
      </span>
    </div>
  );
}
