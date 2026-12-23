// components/ProductList.tsx
"use client";

import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

interface ProductListProps {
  products: Product[];
  categories: string[];
  filter: string;
  setFilter: (category: string) => void;
  onOpen: (id: string) => void;
}

export default function ProductList({
  products,
  categories,
  filter,
  setFilter,
  onOpen,
}: ProductListProps) {
  const filtered =
    filter === "All"
      ? products
      : products.filter((item) => item.category === filter);

  return (
    <div className="animate-[pgFade_0.4s_ease]" key={filter}>
      {/* Hero Section */}
      <div className="max-w-160 mb-6.5">
        <div className="mb-3 text-[#888] text-[11px] font-bold tracking-[0.12em] uppercase">
          New arrivals · Fall trail collection
        </div>

        <h1 className="text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.12] tracking-[-0.03em] mt-2">
          Gear built to leave the pavement
        </h1>

        <p className="text-[#777] text-[15px] mt-[10px] leading-[1.55]">
          Six shoes, one philosophy: grip when it&apos;s wet, cushion when
          it&apos;s long, and a fit that disappears once you&apos;re moving.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 flex-wrap mb-[22px]">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-full border text-[13px] cursor-pointer transition-all duration-150 hover:border-[#999] ${
              filter === category
                ? "bg-[#171717] text-white border-[#171717]"
                : "bg-white text-[#171717] border-[#e7e7e4]"
            }`}
            onClick={() => setFilter(category)}>
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
  {filtered.map((product, index) => (
    <ProductCard
      key={product.id}
      product={product}
      onOpen={onOpen}
      delayMs={index * 45}
    />
  ))}


        {filtered.length === 0 && (
          <div className="col-span-full text-center text-[#777] py-10">
            No products in this category yet.
          </div>
        )}
      </div>
    </div>
  );
}
