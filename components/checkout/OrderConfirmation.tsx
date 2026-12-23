// components/checkout/OrderConfirmation.tsx
"use client";

import {
  Check,
  Package,
  MapPin,
  Clock,
  Mail,
  Phone,
  ArrowRight,
  Truck,
  Printer,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { buildImages } from "@/utils/gallery";
import ImageVisual from "@/components/ImageVisual";
import type { OrderData } from "@/app/checkout/page";

interface OrderConfirmationProps {
  orderData: OrderData;
}

export default function OrderConfirmation({
  orderData,
}: OrderConfirmationProps) {
  const {
    orderNumber,
    orderDate,
    items,
    total,
    subtotal,
    tax,
    shipping,
    shippingInfo,
    paymentMethod,
  } = orderData;

  const [isSharing, setIsSharing] = useState(false);

  const itemsWithImages = useMemo(() => {
    return items.map((item: any) => {
      const images = buildImages(item.image);

      return {
        ...item,
        imageData: images[0],
      };
    });
  }, [items]);

  const formattedDate = new Date(orderDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = new Date(orderDate).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const deliveryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const formattedDelivery = deliveryDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleShare = async () => {
    setIsSharing(true);

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Order #${orderNumber}`,
          text: `Check out my order #${orderNumber} from TRAILHEAD!`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(
          `Order #${orderNumber} from TRAILHEAD - Total: $${total.toFixed(2)}`,
        );

        alert("Order details copied to clipboard!");
      }
    } catch {
      // User cancelled or sharing failed
    } finally {
      setIsSharing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="w-full">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10">
        {/* =========================
            Success Header
        ========================== */}
        <section className="mb-8 text-center sm:mb-10">
          <div className="relative mx-auto inline-block">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-50 to-green-100 ring-4 ring-green-500/20 sm:h-20 sm:w-20 md:h-24 md:w-24">
              <Check
                size={32}
                className="text-green-600 sm:h-9 sm:w-9 md:h-10 md:w-10"
              />
            </div>

            <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-green-500 shadow-lg sm:h-8 sm:w-8">
              <span className="text-xs font-bold text-white">✓</span>
            </div>
          </div>

          <h1 className="mt-4 text-2xl font-bold leading-tight text-[#1e2a22] sm:text-3xl md:text-4xl">
            Order Confirmed! 🎉
          </h1>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
            Thank you for your purchase. We're processing your order.
          </p>

          {/* Order Number + Date */}
          <div className="mt-4 flex flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap sm:gap-3">
            <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#d9ded2] bg-gray-100 px-3 py-2 sm:px-5 sm:py-2.5">
              <Package size={15} className="flex-shrink-0 text-[#1e2a22]" />

              <span className="text-xs text-gray-600">Order #</span>

              <span className="max-w-[180px] truncate font-mono text-xs font-semibold text-[#1e2a22] sm:max-w-none sm:text-sm md:text-base">
                {orderNumber}
              </span>
            </div>

            <div className="inline-flex max-w-full items-center gap-1.5 text-xs text-gray-400 sm:text-sm">
              <Clock size={14} className="flex-shrink-0" />

              <span className="truncate">
                {formattedDate} at {formattedTime}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#d9ded2] px-4 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#1e2a22]">
              <Printer size={14} />
              Print
            </button>

            <button
              type="button"
              onClick={handleShare}
              disabled={isSharing}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#d9ded2] px-4 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#1e2a22] disabled:cursor-not-allowed disabled:opacity-50">
              <Share2 size={14} />
              {isSharing ? "Sharing..." : "Share"}
            </button>
          </div>
        </section>

        {/* =========================
            Order Status
        ========================== */}
        <section className="mb-6 rounded-2xl bg-gradient-to-r from-[#1e2a22] to-[#2a3a30] p-4 text-white sm:mb-8 sm:p-6 md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            {/* Delivery */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/10 sm:h-12 sm:w-12">
                <Truck size={20} className="text-white/80 sm:h-6 sm:w-6" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-white/70 sm:text-sm">
                  Estimated Delivery
                </p>

                <p className="mt-0.5 text-base font-semibold sm:text-lg">
                  {formattedDelivery}
                </p>
              </div>
            </div>

            {/* Status + Total */}
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 sm:gap-8 md:border-0 md:pt-0">
              <div className="min-w-0">
                <p className="text-xs text-white/70 sm:text-sm">Order Status</p>

                <p className="mt-0.5 flex items-center gap-2 text-sm font-semibold sm:text-lg">
                  <span className="h-2 w-2 flex-shrink-0 animate-pulse rounded-full bg-green-400" />
                  Processing
                </p>
              </div>

              <div className="min-w-0 text-right">
                <p className="text-xs text-white/70 sm:text-sm">Total</p>

                <p className="mt-0.5 text-lg font-bold sm:text-xl">
                  ${total.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-5 border-t border-white/10 pt-5 sm:mt-6 sm:pt-6">
            <div className="mb-2 grid grid-cols-4 gap-1 text-[9px] text-white/60 sm:text-xs">
              <span className="text-left">Order Placed</span>
              <span className="text-center">Processing</span>
              <span className="text-center">Shipped</span>
              <span className="text-right">Delivered</span>
            </div>

            <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="absolute left-0 top-0 h-full w-1/3 rounded-full bg-green-400" />
            </div>
          </div>
        </section>

        {/* =========================
            Order Details
        ========================== */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 md:grid-cols-2 md:gap-6">
          {/* Shipping */}
          <div className="rounded-xl border border-[#e7e7e4] bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5 md:p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#edefea]">
                <MapPin size={16} className="text-[#1e2a22]" />
              </div>

              <h2 className="text-sm font-semibold text-[#1e2a22] sm:text-base">
                Shipping Address
              </h2>
            </div>

            <div className="space-y-1 text-sm">
              <p className="font-medium text-[#1e2a22]">
                {shippingInfo.firstName} {shippingInfo.lastName}
              </p>

              <p className="break-words text-gray-600">
                {shippingInfo.address}
              </p>

              {shippingInfo.apartment && (
                <p className="break-words text-gray-600">
                  {shippingInfo.apartment}
                </p>
              )}

              <p className="break-words text-gray-600">
                {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
              </p>

              <p className="text-gray-600">{shippingInfo.country}</p>

              <div className="space-y-1 pt-2">
                <span className="flex min-w-0 items-start gap-1.5 text-xs text-gray-500">
                  <Mail size={12} className="mt-0.5 flex-shrink-0" />
                  <span className="break-all">{shippingInfo.email}</span>
                </span>

                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Phone size={12} className="flex-shrink-0" />
                  <span>{shippingInfo.phone}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-xl border border-[#e7e7e4] bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5 md:p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#edefea]">
                <Package size={16} className="text-[#1e2a22]" />
              </div>

              <h2 className="text-sm font-semibold text-[#1e2a22] sm:text-base">
                Payment & Summary
              </h2>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <span className="text-gray-600">Payment Method</span>

                <span className="max-w-[55%] break-words text-right font-medium text-[#1e2a22]">
                  {paymentMethod}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-600">Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="mt-3 border-t border-[#d9ded2] pt-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-bold text-[#1e2a22]">Total Paid</span>

                  <span className="text-xl font-bold text-[#1e2a22]">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================
            Items Purchased
        ========================== */}
        <section className="mb-6 sm:mb-8">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#1e2a22] sm:text-base">
              <Package size={18} />

              <span>Items Purchased</span>

              <span className="text-xs font-normal text-gray-400 sm:text-sm">
                ({items.length} items)
              </span>
            </h2>

            <button
              type="button"
              className="w-fit text-xs font-medium text-[#1e2a22] hover:underline">
              View All Details
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e7e7e4] bg-white shadow-sm">
            <div className="divide-y divide-[#edefea]">
              {itemsWithImages.map((item: any, index: number) => (
                <div
                  key={item.id}
                  className={`flex flex-col gap-3 p-3 transition-colors hover:bg-gray-50/50 sm:flex-row sm:items-center sm:gap-4 sm:p-4 ${
                    index === 0 ? "bg-gray-50/30" : ""
                  }`}>
                  {/* Image */}
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-[#edefea] bg-gray-100 sm:h-16 sm:w-16 md:h-20 md:w-20">
                    <div className="flex h-full w-full items-center justify-center">
                      <ImageVisual
                        image={item.imageData}
                        scale={0.45}
                        iconSize={50}
                      />
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#1e2a22] sm:text-base">
                      {item.name}
                    </p>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
                      <span>
                        <span className="font-medium">Size:</span> {item.size}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-gray-300" />

                      <span>
                        <span className="font-medium">Color:</span> {item.color}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-gray-300" />

                      <span>
                        <span className="font-medium">Qty:</span>{" "}
                        {item.quantity}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-xs text-gray-400">
                      {item.sku}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-3 sm:block sm:border-0 sm:pt-0 sm:text-right">
                    <span className="text-xs text-gray-400 sm:hidden">
                      Total
                    </span>

                    <div>
                      <p className="text-sm font-bold text-[#1e2a22] sm:text-base">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>

                      <p className="text-xs text-gray-400">
                        ${item.price} each
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================
            What's Next
        ========================== */}
        <section className="mb-6 rounded-xl border border-[#e7e7e4] bg-gradient-to-br from-gray-50 to-white p-4 sm:mb-8 sm:p-5 md:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#1e2a22] sm:text-base">
            <Clock size={18} />
            What's Next?
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:gap-4 md:grid-cols-3">
            {/* Step 1 */}
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                <span className="text-xs font-bold text-green-600">1</span>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1e2a22]">
                  Confirmation Email
                </p>

                <p className="mt-0.5 break-words text-xs leading-5 text-gray-500">
                  We've sent confirmation to{" "}
                  <strong>{shippingInfo.email}</strong>
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                <span className="text-xs font-bold text-blue-600">2</span>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1e2a22]">
                  Order Processing
                </p>

                <p className="mt-0.5 text-xs leading-5 text-gray-500">
                  We'll notify you when your order ships (1-2 business days)
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-100">
                <span className="text-xs font-bold text-purple-600">3</span>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-[#1e2a22]">
                  Track Your Order
                </p>

                <p className="mt-0.5 text-xs leading-5 text-gray-500">
                  Track your order anytime from your account dashboard
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================
            Action Buttons
        ========================== */}
        <section className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
          <Link
            href="/orders"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1e2a22] px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:scale-[1.02] hover:bg-[#2a3a30] active:scale-[0.98] sm:w-auto sm:px-8 sm:text-base">
            <Package size={16} />
            View My Orders
          </Link>

          <Link
            href="/products"
            className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1e2a22] px-6 py-3 text-sm font-medium text-[#1e2a22] transition-all hover:bg-[#1e2a22] hover:text-white sm:w-auto sm:px-8 sm:text-base">
            Continue Shopping
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#d9ded2] px-6 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-[#edefea] hover:text-[#1e2a22] sm:w-auto sm:px-8 sm:text-base">
            <Printer size={16} />
            Print
          </button>
        </section>

        {/* Footer Note */}
        <footer className="mt-8 text-center">
          <p className="break-words text-xs leading-5 text-gray-400">
            A confirmation email has been sent to {shippingInfo.email}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-400">
            <span>Need help?</span>

            <Link href="/contact" className="text-[#1e2a22] hover:underline">
              Contact Support
            </Link>

            <span className="hidden h-1 w-1 rounded-full bg-gray-300 xs:block" />

            <Link href="/faq" className="text-[#1e2a22] hover:underline">
              FAQ
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
