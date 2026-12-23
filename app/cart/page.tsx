"use client";

import { useStore } from "@/stores/useStore";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { buildImages } from "@/utils/gallery";
import ImageVisual from "@/components/ImageVisual";
import { useAuthStore } from "@/stores/useAuthStore";

export default function CartPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      sessionStorage.setItem("returnUrl", "/checkout");
      router.push("/login?returnUrl=/checkout");
    } else {
      router.push("/checkout");
    }
  };

  const {
    cart,
    cartTotal,
    cartCount,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useStore();

  const itemsWithImages = useMemo(() => {
    return cart.map((item) => {
      const images = buildImages(item.image);

      return {
        ...item,
        imageData: images[0],
        category: "Product",
      };
    });
  }, [cart]);

  const handleProductClick = (id: string) => {
    router.push(`/products/${id}`);
  };

  // Empty Cart
  if (cart.length === 0) {
    return (
      <main className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10">
          <div className="mx-auto w-full max-w-md text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 sm:mb-6 sm:h-20 sm:w-20">
              <ShoppingBag
                size={32}
                className="text-gray-400 sm:h-10 sm:w-10"
              />
            </div>

            <h2 className="text-xl font-bold leading-tight text-[#1e2a22] sm:text-2xl">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-600 sm:mt-3">
              Looks like you haven't added any items to your cart yet. Start
              shopping to fill it up!
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#1e2a22] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#2a3a30] sm:mt-7 sm:w-auto sm:px-8">
              Start Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10">
        {/* Page Header */}
        <div className="mb-7 flex flex-col gap-4 border-b border-[#d9ded2] pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1e2a22] sm:text-3xl md:text-4xl">
              Shopping Cart
            </h1>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="inline-flex w-fit items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-red-500">
            <Trash2 size={15} />
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Cart Items */}
          <div className="min-w-0 lg:col-span-2">
            {/* Desktop Column Header */}
            <div className="mb-4 hidden grid-cols-[1fr_120px_80px] gap-4 border-b border-[#d9ded2] px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 md:grid">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
            </div>

            {itemsWithImages.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="group mb-4 overflow-hidden rounded-2xl border border-[#e7e7e4] bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-4 md:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-5 md:gap-6">
                  {/* Product Image */}
                  <div
                    className="group relative h-56 w-full flex-shrink-0 cursor-pointer overflow-hidden rounded-xl bg-gray-100 sm:h-36 sm:w-36 md:h-32 md:w-32"
                    onClick={() => handleProductClick(item.id)}>
                    <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                      <ImageVisual
                        image={item.imageData}
                        scale={0.5}
                        iconSize={65}
                      />
                    </div>

                    {/* Quick View */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/5">
                      <span className="rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                        View Product
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                    <div className="min-w-0">
                      <div
                        className="group inline-block cursor-pointer"
                        onClick={() => handleProductClick(item.id)}>
                        <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#888] sm:text-[11px]">
                          {item.category || "Product"}
                        </div>

                        <h3 className="text-base font-semibold leading-snug text-[#1e2a22] transition-colors group-hover:text-[#2a3a30] sm:text-lg">
                          {item.name}
                        </h3>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-gray-600 sm:text-sm">
                          Size: <span className="font-medium">{item.size}</span>
                        </span>

                        <span className="h-1 w-1 rounded-full bg-gray-300" />

                        <span className="text-xs text-gray-600 sm:text-sm">
                          Color:{" "}
                          <span className="font-medium">{item.color}</span>
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-gray-400">{item.sku}</p>

                      {/* Mobile Price */}
                      <div className="mt-3 sm:hidden">
                        <p className="text-lg font-bold text-[#1e2a22]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>

                        <p className="text-xs text-gray-400">
                          ${item.price} each
                        </p>
                      </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex w-full items-center justify-between gap-3 sm:items-end md:flex-col md:items-end">
                      {/* Quantity */}
                      <div className="flex items-center overflow-hidden rounded-xl border border-[#d9ded2] bg-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.size,
                              item.quantity - 1,
                            )
                          }
                          className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-[#edefea] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
                          disabled={item.quantity <= 1}>
                          <Minus size={14} className="text-[#1e2a22]" />
                        </button>

                        <span className="flex min-w-[34px] items-center justify-center px-1 text-sm font-semibold text-[#1e2a22]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.size,
                              item.quantity + 1,
                            )
                          }
                          className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-[#edefea] sm:h-9 sm:w-9">
                          <Plus size={14} className="text-[#1e2a22]" />
                        </button>
                      </div>

                      {/* Desktop Price */}
                      <div className="hidden md:block">
                        <p className="text-lg font-bold text-[#1e2a22]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>

                        <p className="text-right text-xs text-gray-400">
                          ${item.price} each
                        </p>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.size)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 md:mt-1">
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <Link
              href="/products"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-[#1e2a22]">
              <ArrowLeft
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="min-w-0 lg:col-span-1">
            <div className="rounded-2xl border border-[#e7e7e4] bg-white p-4 shadow-sm sm:p-5 md:p-6 lg:sticky lg:top-24">
              <h2 className="mb-5 border-b border-[#d9ded2] pb-4 text-lg font-bold text-[#1e2a22] sm:text-xl">
                Order Summary
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-600">Subtotal</span>

                  <span className="font-medium text-[#1e2a22]">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-600">Shipping</span>

                  <span className="font-medium text-green-600">Free</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-600">Tax</span>

                  <span className="text-right text-xs text-gray-400 sm:text-sm">
                    Calculated at checkout
                  </span>
                </div>

                <div className="mt-4 border-t border-[#d9ded2] pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-base font-semibold text-[#1e2a22]">
                      Total
                    </span>

                    <span className="text-xl font-bold text-[#1e2a22] sm:text-2xl">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {cartCount} {cartCount === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>

              {/* Checkout */}
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-6 min-h-12 w-full rounded-xl bg-[#1e2a22] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.01] hover:bg-[#2a3a30] active:scale-[0.99] sm:text-base">
                Proceed to Checkout
              </button>

              {/* Security */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center">
                <span className="text-xs text-gray-400">Secure checkout</span>

                <span className="h-1 w-1 rounded-full bg-gray-300" />

                <span className="text-xs text-gray-400">SSL encrypted</span>
              </div>

              {/* Payment Methods */}
              <div className="mt-4 flex flex-col items-center justify-center gap-2 border-t border-[#d9ded2] pt-4 sm:flex-row">
                <span className="text-xs text-gray-400">We accept</span>

                <div className="flex flex-wrap justify-center gap-1.5">
                  <span className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-400">
                    Visa
                  </span>

                  <span className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-400">
                    MC
                  </span>

                  <span className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-400">
                    Amex
                  </span>

                  <span className="rounded bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-400">
                    PP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
