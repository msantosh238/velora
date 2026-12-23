// app/products/page.tsx
"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import Link from "next/link";

import { CATEGORIES, PRODUCTS } from "@/data/product";
import { useStore } from "@/stores/useStore";

import ProductList from "@/components/ProductList";
import ProductDetail from "@/components/ProductDetail";

export default function ProductsPage() {
  const [view, setView] = useState<"list" | "detail">("list");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("All");

  // Get state from store
  const wishlistSize = useStore((state) => state.wishlistItems.length);
  const cartCount = useStore((state) => state.cartCount);
  const addToCart = useStore((state) => state.addToCart);

  const openProduct = (id: string) => {
    setActiveId(id);
    setView("detail");
  };

  const goBack = () => setView("list");

  const activeProduct = useMemo(
    () => PRODUCTS.find((item) => item.id === activeId) ?? null,
    [activeId],
  );

  return (
    <div className="min-h-screen bg-[#edefea]">
      {/* ================= HEADER ================= */}
    

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-360 mx-auto px-6 py-10 lg:px-12 lg:py-15">
        {view === "list" || !activeProduct ? (
          <ProductList
            products={PRODUCTS}
            categories={CATEGORIES}
            filter={filter}
            setFilter={setFilter}
            onOpen={openProduct}
          />
        ) : (
          <ProductDetail
            key={activeProduct.id}
            product={activeProduct}
            onBack={goBack}
            onAddToCart={(qty) => {
              // Add to cart using store
              const color = activeProduct.colors[0];
              addToCart({
                id: activeProduct.id,
                name: activeProduct.name,
                price: activeProduct.price,
                size: "M", // Default size
                color: color.name,
                image: `/products/${activeProduct.id}-1.jpg`, // You'll need to adjust this
                sku: activeProduct.sku,
                quantity: qty,
              });
            }}
          />
        )}
      </div>
    </div>
  );
}
