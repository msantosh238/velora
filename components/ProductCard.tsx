// components/ProductCard.tsx
"use client";

import { ArrowUpRight, Check, Heart, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import type { Product } from "@/types/product";
import { buildImages } from "@/utils/gallery";
import { useStore } from "@/stores/useStore";

import ImageVisual from "@/components/ImageVisual";

interface ProductCardProps {
  product: Product;
  onOpen?: (id: string) => void; // Made optional since we're using router
  delayMs?: number;
}

export default function ProductCard({
  product,
  onOpen,
  delayMs = 0,
}: ProductCardProps) {
  const router = useRouter();
  const [colorIndex, setColorIndex] = useState<number>(0);
  const [isAddingToCart, setIsAddingToCart] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");

  // Get wishlist state and actions from store
  const wishlistItems = useStore((state) => state.wishlistItems);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const addToCart = useStore((state) => state.addToCart);

  const color = product.colors[colorIndex];
  const images = useMemo(() => buildImages(color.hex), [color.hex]);
  const image = images[0];

  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  // Check if product is in wishlist
  const liked = wishlistItems.some((item) => item.id === product.id);

  const handleOpenProduct = () => {
    // Navigate to product detail page with the product ID
    router.push(`/products/${product.id}`);
  };

  const handleToggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();

    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: color.hex,
      category: product.category || "Uncategorized",
    });

    // Show toast for wishlist action
    const action = liked ? "removed from" : "added to";
    setToastMessage(`${product.name} ${action} wishlist`);
    setShowToast(true);

    // Auto-hide toast after 2.2 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();

    // Start loading state
    setIsAddingToCart(true);

    // Add to cart with default size (M) and current color
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      size: "M", // Default size
      color: color.name,
      image: color.hex,
      sku: product.sku,
      quantity: 1,
    });

    // Reset button state after animation
    setTimeout(() => {
      setIsAddingToCart(false);
    }, 600);

    // Show toast notification after a brief delay
    setTimeout(() => {
      setToastMessage(`${product.name} added to cart`);
      setShowToast(true);

      // Auto-hide toast after 2.2 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 2200);
    }, 650);
  };

  return (
    <>
      <div
        className="bg-white border border-[#e7e7e4] rounded-[18px] overflow-hidden flex flex-col opacity-0 animate-[pgUp_0.5s_ease_forwards] hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,0,0,0.08)] transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{
          animationDelay: `${delayMs}ms`,
        }}>
        <div
          className="relative aspect-square cursor-pointer group"
          onClick={handleOpenProduct}>
          <div
            key={colorIndex}
            className="w-full h-full animate-[pgFade_0.4s_ease]"
            style={{
              width: "100%",
              height: "100%",
            }}>
            <ImageVisual image={image} scale={0.85} iconSize={104} />
          </div>

          {discountPct > 0 && (
            <span className="absolute top-[18px] left-[18px] z-10 px-[10px] py-[7px] rounded-full bg-white text-[#171717] text-xs font-bold shadow-[0_4px_14px_rgba(0,0,0,0.1)]">
              -{discountPct}%
            </span>
          )}

          <button
            className={`absolute top-[18px] right-[18px] z-10 w-10 h-10 border-0 rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 hover:bg-white ${
              liked
                ? "bg-[#171717] text-white hover:text-red-500"
                : "bg-white/92 text-[#171717]"
            }`}
            onClick={handleToggleLike}
            aria-label="Save to wishlist">
            <Heart size={16} fill={liked ? "currentColor" : "none"} />
          </button>

          <div
            className="absolute left-[14px] bottom-[14px] w-[30px] h-[30px] rounded-full bg-white/92 text-[#171717] flex items-center justify-center opacity-0 translate-y-1.5 transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:opacity-100 group-hover:translate-y-0"
            onClick={handleOpenProduct}>
            <ArrowUpRight size={16} />
          </div>
        </div>

        <div className="px-4 py-[14px] pb-4 flex flex-col gap-3">
          <div className="cursor-pointer" onClick={handleOpenProduct}>
            <div className="mb-3 text-[#888] text-[11px] font-bold tracking-[0.12em] uppercase">
              {product.category}
            </div>

            <h3 className="text-base font-semibold mt-1">{product.name}</h3>

            <p className="text-[12.5px] text-[#777] mt-[3px] leading-[1.4]">
              {product.subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-[10px]">
              {product.colors.map((item, itemIndex) => (
                <button
                  key={item.id}
                  className={`w-[22px] h-[22px] p-[2px] border border-[#ddd] rounded-full bg-white cursor-pointer ${
                    itemIndex === colorIndex ? "border-[#171717]" : ""
                  }`}
                  onMouseEnter={() => setColorIndex(itemIndex)}
                  onClick={(event) => {
                    event.stopPropagation();
                    setColorIndex(itemIndex);
                  }}
                  aria-label={`Preview ${item.name}`}>
                  <span
                    className="block w-full h-full rounded-full"
                    style={{
                      background: item.hex,
                    }}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="text-[18px] font-bold tracking-[-0.04em]">
                ${product.price}
              </span>

              {product.originalPrice && (
                <span className="text-[12.5px] text-[#999] line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            className={`w-full mt-2 py-2.5 rounded-xl bg-[#1e2a22] text-white text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 hover:bg-[#2a3a30] active:scale-95 ${
              isAddingToCart ? "opacity-70 pointer-events-none" : ""
            }`}
            onClick={handleAddToCart}
            disabled={isAddingToCart}>
            {isAddingToCart ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                Add to Cart — ${product.price}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed right-6 bottom-6 z-[1000] flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1e2a22] text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)] text-xs animate-[pgToastIn_0.3s_ease,pgToastOut_0.3s_ease_1.9s_forwards] sm:right-6 sm:left-auto sm:justify-start left-4 right-4 justify-center max-w-[90vw] sm:max-w-md">
          <Check size={16} />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
