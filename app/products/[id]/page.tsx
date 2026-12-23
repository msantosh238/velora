// app/products/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { PRODUCTS } from "@/data/product";
import { useStore } from "@/stores/useStore";
import ProductDetail from "@/components/ProductDetail";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // Get cart action from store
  const addToCart = useStore((state) => state.addToCart);
  const wishlistSize = useStore((state) => state.wishlistItems.length);
  const cartCount = useStore((state) => state.cartCount);

  // Find the product by ID
  const product = useMemo(() => {
    return PRODUCTS.find((item) => item.id === id);
  }, [id]);

  const goBack = () => {
    router.back();
  };

  // If product not found, show 404-like message
  if (!product) {
    return (
      <div className="min-h-screen bg-[#edefea] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#1e2a22] mb-4">
            Product Not Found
          </h1>
          <p className="text-[#5b675f] mb-6">
            The product you're looking for doesn't exist.
          </p>
          <Link
            href="/products"
            className="inline-block px-6 py-3 bg-[#1e2a22] text-white rounded-lg hover:bg-[#2a3a30] transition-colors">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#edefea]">
    

      {/* Product Detail Content */}
      <div className="max-w-360 mx-auto px-6 py-10 lg:px-12 lg:py-15">
        <ProductDetail
          product={product}
          onBack={goBack}
          onAddToCart={(qty) => {
            // Add to cart using the store
            const color = product.colors[0];
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              size: "M",
              color: color.name,
              image: color.hex,
              sku: product.sku,
              quantity: qty,
            });
          }}
        />
      </div>
    </div>
  );
}
