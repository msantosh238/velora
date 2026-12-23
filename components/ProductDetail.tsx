// components/ProductDetail.tsx
"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";

import { SIZES, ZOOM_FACTOR } from "@/data/product";
import type { CartState, Lens, Product } from "@/types/product";
import { buildImages } from "@/utils/gallery";
import { useStore } from "@/stores/useStore";

import ImageVisual from "@/components/ImageVisual";
import FullscreenViewer from "@/components/FullscreenViewer";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (qty: number) => void;
}

export default function ProductDetail({
  product,
  onBack,
  onAddToCart,
}: ProductDetailProps) {
  const [colorId, setColorId] = useState<string>(product.colors[0].id);
  const [index, setIndex] = useState<number>(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [cartState, setCartState] = useState<CartState>("idle");
  const [sizeError, setSizeError] = useState<boolean>(false);
  const [toast, setToast] = useState<boolean>(false);
  const [hovering, setHovering] = useState<boolean>(false);
  const [lens, setLens] = useState<Lens>({ left: 0, top: 0, w: 0, h: 0 });
  const [bgPos, setBgPos] = useState({ x: 0, y: 0 });

  const mainRef = useRef<HTMLDivElement>(null);

  // Get store actions
  const isInWishlist = useStore((state) => state.isInWishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const addToCartStore = useStore((state) => state.addToCart);

  const color =
    product.colors.find((item) => item.id === colorId) ?? product.colors[0];

  const images = useMemo(() => buildImages(color.hex), [color.hex]);

  // Check if product is in wishlist
  const liked = isInWishlist(product.id);

  useEffect(() => {
    setColorId(product.colors[0].id);
    setIndex(0);
    setSize(null);
    setQty(1);

    window.scrollTo({
      top: 0,
      behavior: "instant" in window ? "instant" : "auto",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    setIndex(0);
  }, [colorId]);

  const changeIndex = (direction: number) => {
    setIndex(
      (current) => (current + direction + images.length) % images.length,
    );
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = mainRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const lensWidth = rect.width / ZOOM_FACTOR;
    const lensHeight = rect.height / ZOOM_FACTOR;

    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    x = Math.max(lensWidth / 2, Math.min(x, rect.width - lensWidth / 2));
    y = Math.max(lensHeight / 2, Math.min(y, rect.height - lensHeight / 2));

    setLens({
      left: x - lensWidth / 2,
      top: y - lensHeight / 2,
      w: lensWidth,
      h: lensHeight,
    });

    const px = ((x - lensWidth / 2) / (rect.width - lensWidth)) * 100;
    const py = ((y - lensHeight / 2) / (rect.height - lensHeight)) * 100;

    setBgPos({
      x: Number.isFinite(px) ? px : 0,
      y: Number.isFinite(py) ? py : 0,
    });
  };

  const handleToggleLike = () => {
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: color.hex, // Store the hex color instead of a URL
      category: product.category || "Uncategorized",
    });
  };

  const handleAddToCart = () => {
    if (!size) {
      setSizeError(true);
      window.setTimeout(() => setSizeError(false), 550);
      return;
    }

    setCartState("adding");

    // Add to cart using Zustand store
    addToCartStore({
      id: product.id,
      name: product.name,
      price: product.price,
      size: size,
      color: color.name,
      image: color.hex, // Store the hex color instead of a URL
      sku: product.sku,
      quantity: qty,
    });

    // Call the parent's onAddToCart for backward compatibility
    onAddToCart(qty);

    setTimeout(() => {
      setCartState("added");
      setToast(true);
      setTimeout(() => setToast(false), 2200);
      setTimeout(() => setCartState("idle"), 1500);
    }, 650);
  };

  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="animate-[pgFade_0.4s_ease]">
      {/* Back Button */}
      <button
        className="inline-flex items-center gap-1.5 bg-transparent border-none text-[var(--pg-muted)] text-sm cursor-pointer mb-5 p-0 transition-colors duration-150 hover:text-[var(--pg-text)]"
        onClick={onBack}>
        <ChevronLeft size={16} /> Back to products
      </button>

      {/* Product Layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.65fr)] lg:gap-18">
        {/* =========================
            PRODUCT GALLERY
        ========================== */}
        <div className="min-w-0">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[82px_minmax(0,1fr)] sm:gap-4.5">
            {/* Thumbnails */}
            <div className="flex flex-row gap-3 overflow-x-auto sm:flex-col sm:overflow-x-visible order-2 sm:order-1 pb-1 sm:pb-0">
              {images.map((image, imageIndex) => (
                <button
                  key={image.label}
                  className={`flex-shrink-0 w-[68px] h-[68px] sm:w-[82px] sm:h-[82px] p-0 border rounded-xl overflow-hidden bg-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 ${
                    imageIndex === index
                      ? "border-2 border-[var(--pg-dark)]"
                      : "border-[var(--pg-border)]"
                  }`}
                  onClick={() => setIndex(imageIndex)}
                  aria-label={`View ${image.label}`}>
                  <ImageVisual image={image} scale={0.35} iconSize={44} />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="relative min-w-0 order-1 sm:order-2">
              <div
                className="relative w-full aspect-square overflow-hidden rounded-[20px] bg-gray-200 cursor-zoom-in"
                ref={mainRef}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                onMouseMove={handleMouseMove}
                onClick={() => setFullscreen(true)}>
                <div
                  key={index}
                  className="w-full h-full animate-[pgFade_0.4s_ease]">
                  <ImageVisual image={images[index]} />
                </div>

                {/* Discount Badge */}
                {discountPct > 0 && (
                  <span className="absolute top-4.5 left-4.5 z-10 px-2.5 py-1.5 rounded-full bg-white text-[var(--pg-text)] text-xs font-bold shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
                    -{discountPct}%
                  </span>
                )}

                {/* Like Button */}
                <button
                  className={`absolute top-[18px] right-[18px] z-10 w-10 h-10 border-0 rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 hover:bg-white ${
                    liked
                      ? "bg-[#171717] text-white hover:text-red-500"
                      : "bg-white/92 text-[#171717]"
                  }`}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleToggleLike();
                  }}
                  aria-label="Save to wishlist">
                  <Heart size={17} />
                </button>

                {/* Expand Button */}
                <button
                  className="absolute right-4.5 bottom-4.5 z-10 w-10 h-10 border-0 rounded-full flex items-center justify-center bg-white/92 text-[var(--pg-text)] cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:scale-105 hover:bg-white"
                  onClick={(event) => {
                    event.stopPropagation();
                    setFullscreen(true);
                  }}
                  aria-label="Open fullscreen">
                  <Expand size={16} />
                </button>

                {/* Navigation Arrows */}
                <button
                  className="absolute top-1/2 left-4.5 -translate-y-1/2 z-10 w-11 h-11 border-0 rounded-full flex items-center justify-center bg-white/90 text-[var(--pg-text)] cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:scale-105"
                  onClick={(event) => {
                    event.stopPropagation();
                    changeIndex(-1);
                  }}
                  aria-label="Previous image">
                  <ChevronLeft size={22} />
                </button>

                <button
                  className="absolute top-1/2 right-4.5 -translate-y-1/2 z-10 w-11 h-11 border-0 rounded-full flex items-center justify-center bg-white/90 text-[var(--pg-text)] cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:scale-105"
                  onClick={(event) => {
                    event.stopPropagation();
                    changeIndex(1);
                  }}
                  aria-label="Next image">
                  <ChevronRight size={22} />
                </button>

                {/* Zoom Lens */}
                {hovering && (
                  <div
                    className="absolute z-8 border border-white/90 bg-white/8 shadow-[0_0_0_9999px_rgba(0,0,0,0.06)] pointer-events-none"
                    style={{
                      left: lens.left,
                      top: lens.top,
                      width: lens.w,
                      height: lens.h,
                    }}
                  />
                )}
              </div>

              {/* Zoom Panel */}
              <div
                className={`absolute top-0 left-[calc(100%+18px)] w-[380px] h-[380px] overflow-hidden rounded-[18px] border border-[var(--pg-border)] bg-white shadow-[0_18px_50px_rgba(0,0,0,0.15)] opacity-0 invisible pointer-events-none transition-opacity duration-200 ease-[visibility_0.2s_ease] z-50 ${
                  hovering ? "opacity-100 visible" : ""
                } hidden xl:block`}>
                {hovering && mainRef.current && (
                  <div
                    className="absolute top-0 left-0 will-change-transform"
                    style={{
                      width:
                        mainRef.current.getBoundingClientRect().width *
                        ZOOM_FACTOR,
                      height:
                        mainRef.current.getBoundingClientRect().height *
                        ZOOM_FACTOR,
                      transform: `
                        translate(
                          ${
                            -(bgPos.x / 100) *
                            (mainRef.current.getBoundingClientRect().width *
                              ZOOM_FACTOR -
                              380)
                          }px,
                          ${
                            -(bgPos.y / 100) *
                            (mainRef.current.getBoundingClientRect().height *
                              ZOOM_FACTOR -
                              380)
                          }px
                        )
                      `,
                    }}>
                    <ImageVisual
                      image={images[index]}
                      scale={ZOOM_FACTOR}
                      iconSize={132}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            PRODUCT INFORMATION
        ========================== */}
        <div className="min-w-0 pt-2">
          {/* SKU */}
          <div className="animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.02s]">
            <div className="mb-3 text-[#888] text-xs font-bold tracking-[0.12em] uppercase">
              {product.sku}
            </div>

            <h1 className="m-0 text-[clamp(34px,4vw,56px)] leading-[0.98] tracking-[-0.055em] font-bold">
              {product.name}
            </h1>

            <p className="mt-3.5 text-[#737373] text-sm leading-6">
              {product.subtitle}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2.5 mt-5.5 animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.08s]">
            <div className="flex gap-0.5 text-[#c79a3b]">
              {[0, 1, 2, 3, 4].map((starIndex) => (
                <Star
                  key={starIndex}
                  size={15}
                  fill={
                    starIndex < Math.round(product.rating) ? "#C79A3B" : "none"
                  }
                  strokeWidth={1.4}
                />
              ))}
            </div>

            <span className="text-[#686868] text-xs">
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-6 animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.14s]">
            <span className="text-3xl font-bold tracking-[-0.04em]">
              ${product.price}
            </span>

            {product.originalPrice && (
              <>
                <span className="text-[#999] text-base line-through">
                  ${product.originalPrice}
                </span>

                <span className="px-2 py-1.5 rounded-md bg-[#edf3ed] text-[#47614d] text-xs font-bold">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="max-w-[570px] mt-6 text-[#656565] text-sm leading-7 animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.2s]">
            {product.description}
          </p>

          {/* Colors */}
          <div className="animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.26s]">
            <div className="flex items-center justify-between mt-7 text-[#333] text-xs font-bold">
              <span>Color — {color.name}</span>
            </div>

            <div className="flex items-center gap-2.5 mt-2.5">
              {product.colors.map((item) => (
                <button
                  key={item.id}
                  className={`w-[38px] h-[38px] p-1 border rounded-full bg-white cursor-pointer ${
                    item.id === colorId
                      ? "border-[var(--pg-dark)]"
                      : "border-[#ddd]"
                  }`}
                  onClick={() => setColorId(item.id)}
                  aria-label={`Select ${item.name}`}>
                  <span
                    className="block w-full h-full rounded-full"
                    style={{ background: item.hex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.32s]">
            <div className="flex items-center justify-between mt-7 text-[#333] text-xs font-bold">
              <span>Size{size ? ` — US ${size}` : ""}</span>

              <span className="text-[#777] text-xs font-medium underline cursor-pointer">
                Size guide
              </span>
            </div>

            <div
              className={`grid grid-cols-3 gap-2 mt-2.5 sm:grid-cols-4 lg:grid-cols-5 ${
                sizeError ? "animate-[pgShake_0.35s_ease]" : ""
              }`}>
              {SIZES.map((item) => (
                <button
                  key={item.value}
                  className={`h-[42px] border rounded-[9px] cursor-pointer transition-all duration-200 hover:border-[#555] ${
                    size === item.value
                      ? "border-[var(--pg-dark)] bg-[var(--pg-dark)] text-white"
                      : "border-[#ddd] bg-white text-[#222] "
                  } ${
                    !item.available &&
                    "text-[#aaa] bg-[linear-gradient(to_bottom_right,transparent_48%,#ccc_49%,#ccc_51%,transparent_52%)] cursor-not-allowed"
                  }`}
                  disabled={!item.available}
                  onClick={() => {
                    setSize(item.value);
                    setSizeError(false);
                  }}>
                  {item.value}
                </button>
              ))}
            </div>

            {sizeError && (
              <div className="text-[#a33a3a] text-xs mt-2">
                Pick a size before adding to bag.
              </div>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mt-7 animate-[pgSlideUp_0.5s_ease_both] [animation-delay:0.38s]">
            <div className="text-[#333] text-xs font-bold min-w-[60px]">
              Qty
            </div>

            <div className="flex items-center h-[42px] overflow-hidden border border-[#ddd] rounded-[9px] bg-white">
              <button
                className="w-10 h-full border-0 bg-transparent text-[#333] cursor-pointer flex items-center justify-center hover:bg-[#f4f4f4] disabled:text-[#bbb] disabled:cursor-not-allowed"
                onClick={() => setQty((current) => Math.max(1, current - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity">
                <Minus size={14} />
              </button>

              <span className="w-[38px] text-center text-xs font-semibold">
                {qty}
              </span>

              <button
                className="w-10 h-full border-0 bg-transparent text-[#333] cursor-pointer flex items-center justify-center hover:bg-[#f4f4f4] disabled:text-[#bbb] disabled:cursor-not-allowed"
                onClick={() => setQty((current) => Math.min(5, current + 1))}
                disabled={qty >= 5}
                aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            className={`relative w-full min-h-[56px] mt-7.5 border-0 rounded-xl text-white flex items-center justify-center gap-2 text-sm font-bold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#292929] disabled:cursor-wait ${
              cartState === "added" ? "bg-[#4d6654]" : "bg-[var(--pg-dark)]"
            }`}
            style={{ animationDelay: "0.44s" }}
            onClick={handleAddToCart}
            disabled={cartState === "adding"}>
            {cartState === "idle" && (
              <>
                <ShoppingBag size={18} />
                Add to bag — ${(product.price * qty).toFixed(0)}
              </>
            )}

            {cartState === "adding" && (
              <span className="w-[19px] h-[19px] border-2 border-white/30 border-t-white rounded-full animate-[pgSpin_0.7s_linear_infinite]" />
            )}

            {cartState === "added" && (
              <span className="flex items-center gap-2 animate-[pgPop_0.3s_ease]">
                <Check size={18} />
                Added to bag
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Fullscreen Viewer */}
      {fullscreen && (
        <FullscreenViewer
          images={images}
          index={index}
          setIndex={setIndex}
          onClose={() => setFullscreen(false)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-6 bottom-6 z-[1000] flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--pg-dark)] text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)] text-xs animate-[pgToastIn_0.3s_ease,pgToastOut_0.3s_ease_1.9s_forwards] sm:right-6 sm:left-auto sm:justify-start left-4 right-4 justify-center">
          <Check size={16} />
          {qty} × US {size} added to your bag
        </div>
      )}

    
    </div>
  );
}
