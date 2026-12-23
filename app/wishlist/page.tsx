// app/wishlist/page.tsx
"use client";

import { useStore } from "@/stores/useStore";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { buildImages } from "@/utils/gallery";
import ImageVisual from "@/components/ImageVisual";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/product";

export default function WishlistPage() {
  const router = useRouter();
  const { wishlistItems, removeFromWishlist, addToCart } = useStore();

  const itemsWithImages = useMemo(() => {
    return wishlistItems.map((item) => {
      const images = buildImages(item.image);

      return {
        ...item,
        imageData: images[0],
      };
    });
  }, [wishlistItems]);

  const openProduct = (id: string) => {
    router.push(`/products/${id}`);
  };

  // Empty wishlist
  if (wishlistItems.length === 0) {
    return (
      <main className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10">
          <div className="mx-auto w-full max-w-md text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 sm:mb-6 sm:h-20 sm:w-20">
              <Heart size={30} className="text-gray-400 sm:h-9 sm:w-9" />
            </div>

            <h2 className="text-xl font-bold leading-tight text-[#1e2a22] sm:text-2xl">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-600 sm:mt-3">
              Save your favorite products here and come back to them whenever
              you're ready.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#1e2a22] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2a3a30] sm:mt-7 sm:w-auto sm:px-7">
              Browse Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 md:px-8 lg:px-10">
        {/* Header */}
        <header className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold leading-tight text-[#1e2a22] sm:text-3xl md:text-4xl">
              My Wishlist
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {wishlistItems.length}{" "}
              {wishlistItems.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex w-fit text-sm font-medium text-[#1e2a22] transition-colors hover:underline">
            Continue Shopping
          </Link>
        </header>

        {/* Wishlist Grid */}
        <div
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            sm:gap-5
            lg:grid-cols-3
            lg:gap-6
            xl:grid-cols-4
          ">
          {wishlistItems.map((item, index) => {
            const product = PRODUCTS.find((p) => p.id === item.id);

            // Fallback if product doesn't exist
            if (!product) {
              return (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-[18px] border border-[#e7e7e4] bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.03]">
                      <ImageVisual
                        image={
                          itemsWithImages.find((i) => i.id === item.id)
                            ?.imageData ?? buildImages(item.image)[0]
                        }
                        scale={0.62}
                        iconSize={70}
                      />
                    </div>

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition-all hover:bg-white sm:right-4 sm:top-4 sm:h-10 sm:w-10">
                      <Heart
                        size={17}
                        fill="currentColor"
                        className="text-[#1e2a22] sm:h-[19px] sm:w-[19px]"
                      />
                    </button>

                    {/* Saved Badge */}
                    <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
                      <span className="rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-[#1e2a22] shadow-sm sm:px-3 sm:py-1.5 sm:text-[10px]">
                        Saved
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#888] sm:text-[11px]">
                      {item.category}
                    </span>

                    <h3 className="mt-1.5 min-h-[48px] line-clamp-2 text-base font-semibold leading-snug text-[#1e2a22] sm:mt-2 sm:min-h-[52px] sm:text-lg">
                      {item.name}
                    </h3>

                    <div className="mt-4 flex flex-col gap-3 sm:mt-5">
                      <span className="text-lg font-bold text-[#1e2a22] sm:text-xl">
                        ${item.price}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            size: "M",
                            color: "Default",
                            image: item.image,
                            sku: `SKU-${item.id}`,
                            quantity: 1,
                          });

                          removeFromWishlist(item.id);
                        }}
                        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1e2a22] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2a3a30]">
                        <ShoppingBag size={16} />
                        Add to Cart
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromWishlist(item.id)}
                      className="mt-2 w-full py-2 text-xs font-medium text-gray-500 transition-colors hover:text-red-500 sm:mt-3">
                      Remove from wishlist
                    </button>
                  </div>
                </article>
              );
            }

            // Normal ProductCard
            return (
              <ProductCard
                key={item.id}
                product={product}
                onOpen={openProduct}
                delayMs={index * 45}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
}
