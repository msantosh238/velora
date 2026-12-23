"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";

import type { GalleryImage } from "@/types/product";
import ImageVisual from "@/components/ImageVisual";

interface FullscreenViewerProps {
  images: GalleryImage[];
  index: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
}

export default function FullscreenViewer({
  images,
  index,
  setIndex,
  onClose,
}: FullscreenViewerProps) {
  const [zoomed, setZoomed] = useState<boolean>(false);

  const [pan, setPan] = useState({
    x: 0,
    y: 0,
  });

  const dragging = useRef<boolean>(false);

  const last = useRef({
    x: 0,
    y: 0,
  });

  const go = useCallback(
    (direction: number) => {
      setZoomed(false);

      setPan({
        x: 0,
        y: 0,
      });

      setIndex((current) => {
        return (current + direction + images.length) % images.length;
      });
    },
    [images.length, setIndex],
  );

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        go(-1);
      }

      if (event.key === "ArrowRight") {
        go(1);
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyboard);

      document.body.style.overflow = "";
    };
  }, [go, onClose]);

  const clampPan = (x: number, y: number) => {
    const max = 140;

    return {
      x: Math.max(-max, Math.min(max, x)),
      y: Math.max(-max, Math.min(max, y)),
    };
  };

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (!zoomed) {
      return;
    }

    dragging.current = true;

    last.current = {
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!dragging.current) {
      return;
    }

    const dx = event.clientX - last.current.x;

    const dy = event.clientY - last.current.y;

    last.current = {
      x: event.clientX,
      y: event.clientY,
    };

    setPan((current) => clampPan(current.x + dx, current.y + dy));
  };

  const stopDragging = () => {
    dragging.current = false;
  };

  const toggleZoom = () => {
    setZoomed((current) => !current);

    setPan({
      x: 0,
      y: 0,
    });
  };

  const image = images[index];

  return (
    <div
      className="fixed inset-0 z-[2000] bg-[rgba(10,10,10,0.96)] flex items-center justify-center"
      onClick={onClose}>
      {/* Top Bar */}
      <div
        className="absolute top-5 left-6 right-6 z-20 flex items-center justify-between"
        onClick={(event) => event.stopPropagation()}>
        <span className="text-[rgba(255,255,255,0.75)] text-[13px]">
          {index + 1} / {images.length}
        </span>

        <div className="flex gap-2">
          <button
            className="w-[42px] h-[42px] border-0 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/20 hover:scale-105"
            onClick={toggleZoom}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}>
            {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>

          <button
            className="w-[42px] h-[42px] border-0 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/20 hover:scale-105"
            onClick={onClose}
            aria-label="Close">
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        className="absolute top-1/2 z-20 -translate-y-1/2 w-12 h-12 border-0 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-white/20 left-[28px]"
        onClick={(event) => {
          event.stopPropagation();
          go(-1);
        }}
        aria-label="Previous image">
        <ChevronLeft size={26} />
      </button>

      <button
        className="absolute top-1/2 z-20 -translate-y-1/2 w-12 h-12 border-0 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-white/20 right-[28px]"
        onClick={(event) => {
          event.stopPropagation();
          go(1);
        }}
        aria-label="Next image">
        <ChevronRight size={26} />
      </button>

      {/* Main Image Stage */}
      <div
        className="w-[min(78vw,900px)] h-[min(78vh,760px)] flex items-center justify-center overflow-hidden"
        onClick={(event) => event.stopPropagation()}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}>
        <div
          className={`w-[min(650px,65vw)] aspect-square rounded-[20px] overflow-hidden transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            zoomed ? "transition-none" : ""
          }`}
          style={{
            transform: `
              scale(${zoomed ? 2 : 1})
              translate(
                ${pan.x / 2}px,
                ${pan.y / 2}px
              )
            `,
            cursor: zoomed ? "grab" : "zoom-in",
          }}
          onClick={toggleZoom}>
          <ImageVisual image={image} scale={1.6} iconSize={170} />
        </div>
      </div>

      {/* Thumbnails */}
      <div
        className="absolute left-1/2 bottom-6 -translate-x-1/2 flex gap-2 max-w-[calc(100vw-30px)] overflow-x-auto p-1"
        onClick={(event) => event.stopPropagation()}>
        {images.map((item, itemIndex) => (
          <button
            key={item.label}
            className={`flex-shrink-0 w-[58px] h-[58px] p-0 border rounded-lg overflow-hidden cursor-pointer transition-all duration-200 ${
              itemIndex === index
                ? "border-2 border-white opacity-100"
                : "border-white/20 opacity-55 hover:opacity-80"
            }`}
            onClick={() => {
              setZoomed(false);

              setPan({
                x: 0,
                y: 0,
              });

              setIndex(itemIndex);
            }}>
            <ImageVisual image={item} scale={0.4} iconSize={60} />
          </button>
        ))}
      </div>
    </div>
  );
}
