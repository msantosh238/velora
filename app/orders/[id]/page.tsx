// app/orders/[id]/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ShoppingBag,
  Calendar,
  Printer,
  Download,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useOrderStore } from "@/stores/useOrderStore";
import { buildImages } from "@/utils/gallery";
import ImageVisual from "@/components/ImageVisual";

const statusConfig = {
  delivered: {
    color: "text-green-600 bg-green-50 border-green-200",
    icon: CheckCircle,
    label: "Delivered",
  },
  shipped: {
    color: "text-blue-600 bg-blue-50 border-blue-200",
    icon: Truck,
    label: "Shipped",
  },
  processing: {
    color: "text-yellow-600 bg-yellow-50 border-yellow-200",
    icon: Clock,
    label: "Processing",
  },
  cancelled: {
    color: "text-red-600 bg-red-50 border-red-200",
    icon: XCircle,
    label: "Cancelled",
  },
};

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.id as string;
  const { isAuthenticated, isLoading } = useAuthStore();
  const { orders } = useOrderStore();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (orders.length > 0 && orderId) {
      const foundOrder = orders.find((o) => o.id === orderId);
      if (foundOrder) {
        // Build images for items
        const orderWithImages = {
          ...foundOrder,
          items: foundOrder.items.map((item: any) => ({
            ...item,
            imageData: buildImages(item.image)[0],
          })),
        };
        setOrder(orderWithImages);
      } else {
        router.push("/orders");
      }
    }
  }, [orders, orderId, router]);

  const handleProductClick = (productId: string) => {
    router.push(`/products/${productId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#edefea] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#1e2a22]/20 border-t-[#1e2a22] rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#edefea] flex items-center justify-center">
        <div className="text-center">
          <Package size={48} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-bold text-[#1e2a22]">Order not found</h2>
          <Link
            href="/orders"
            className="text-[#1e2a22] hover:underline mt-2 inline-block">
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const status = statusConfig[order.status as keyof typeof statusConfig];
  const StatusIcon = status.icon;
  const itemCount = order.items.reduce(
    (sum: number, item: any) => sum + item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#edefea] py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#d9ded2]">
          <Link
            href="/orders"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#1e2a22] transition-colors group">
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Orders
          </Link>

          <Link
            href="/"
            className="text-xl md:text-2xl font-bold tracking-[-1px] text-[#1e2a22]">
            TRAILHEAD
          </Link>

          <button
            onClick={() => window.print()}
            className="text-sm text-gray-500 hover:text-[#1e2a22] transition-colors flex items-center gap-1">
            <Printer size={16} />
            Print
          </button>
        </div>

        {/* Order Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] overflow-hidden">
          {/* Order Header */}
          <div className="px-6 py-6 md:px-8 md:py-8 border-b border-[#d9ded2]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-[#1e2a22]">
                    Order #{order.orderNumber}
                  </h1>
                  <div
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${status.color}`}>
                    <StatusIcon size={14} className="inline mr-1" />
                    {status.label}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(order.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span>{itemCount} items</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
              {order.status === "processing" && (
                <button className="px-4 py-2 bg-[#1e2a22] text-white rounded-lg text-sm font-medium hover:bg-[#2a3a30] transition-colors">
                  Cancel Order
                </button>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8">
            {/* Order Status Timeline */}
            <div className="mb-8">
              <h3 className="text-sm font-medium text-[#1e2a22] mb-4">
                Order Status
              </h3>
              <div className="flex items-center gap-2">
                {["processing", "shipped", "delivered"].map(
                  (statusKey, index) => {
                    const isActive = order.status === statusKey;
                    const isCompleted =
                      ["delivered", "shipped"].includes(statusKey) &&
                      ["shipped", "delivered"].includes(order.status) &&
                      index <=
                        ["processing", "shipped", "delivered"].indexOf(
                          order.status,
                        );
                    const statusInfo =
                      statusConfig[statusKey as keyof typeof statusConfig];

                    return (
                      <div key={statusKey} className="flex-1 flex items-center">
                        <div className="flex flex-col items-center flex-1">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              isActive || isCompleted
                                ? "bg-[#1e2a22] text-white"
                                : "bg-gray-200 text-gray-400"
                            }`}>
                            {isCompleted ? (
                              <CheckCircle size={18} />
                            ) : (
                              <statusInfo.icon size={18} />
                            )}
                          </div>
                          <span
                            className={`text-xs mt-1 ${
                              isActive
                                ? "text-[#1e2a22] font-medium"
                                : "text-gray-400"
                            }`}>
                            {statusInfo.label}
                          </span>
                        </div>
                        {index < 2 && (
                          <div
                            className={`flex-1 h-0.5 mx-2 ${
                              index <
                              ["processing", "shipped", "delivered"].indexOf(
                                order.status,
                              )
                                ? "bg-[#1e2a22]"
                                : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            </div>

            {/* Order Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Shipping Address */}
              <div className="bg-gray-50 rounded-xl p-5 border border-[#d9ded2]">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={18} className="text-[#1e2a22]" />
                  <h3 className="font-semibold text-[#1e2a22]">
                    Shipping Address
                  </h3>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-[#1e2a22]">
                    {order.shippingAddress.firstName}{" "}
                    {order.shippingAddress.lastName}
                  </p>
                  <p className="text-gray-600">
                    {order.shippingAddress.address}
                  </p>
                  {order.shippingAddress.apartment && (
                    <p className="text-gray-600">
                      {order.shippingAddress.apartment}
                    </p>
                  )}
                  <p className="text-gray-600">
                    {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                    {order.shippingAddress.zipCode}
                  </p>
                  <p className="text-gray-600">
                    {order.shippingAddress.country}
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-gray-50 rounded-xl p-5 border border-[#d9ded2]">
                <div className="flex items-center gap-2 mb-3">
                  <CreditCard size={18} className="text-[#1e2a22]" />
                  <h3 className="font-semibold text-[#1e2a22]">
                    Payment Method
                  </h3>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-[#1e2a22]">
                    {order.paymentMethod}
                  </p>
                  <p className="text-gray-600">
                    Total: ${order.total.toFixed(2)}
                  </p>
                  {order.estimatedDelivery && (
                    <p className="text-gray-600 text-xs">
                      Estimated delivery:{" "}
                      {new Date(order.estimatedDelivery).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="mb-8">
              <h3 className="font-semibold text-[#1e2a22] mb-4 flex items-center gap-2">
                <ShoppingBag size={18} />
                Items ({itemCount})
              </h3>
              <div className="bg-gray-50 rounded-xl border border-[#d9ded2] divide-y divide-[#d9ded2] overflow-hidden">
                {order.items.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 hover:bg-white/50 transition-colors cursor-pointer group"
                    onClick={() => handleProductClick(item.id)}>
                    {/* Product Image - Clickable */}
                    <div className="w-14 h-14 rounded-lg bg-white border border-[#d9ded2] overflow-hidden flex-shrink-0 group-hover:border-[#1e2a22] transition-colors">
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageVisual
                          image={item.imageData}
                          scale={0.4}
                          iconSize={50}
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#1e2a22] group-hover:text-[#1e2a22]/70 transition-colors">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Size: {item.size} · Color: {item.color} · Qty:{" "}
                        {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#1e2a22]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-400">
                        ${item.price} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 rounded-xl p-5 border border-[#d9ded2] mb-8">
              <h3 className="font-semibold text-[#1e2a22] mb-3">
                Order Summary
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-[#d9ded2] pt-2 mt-2">
                  <div className="flex justify-between font-bold">
                    <span className="text-[#1e2a22]">Total</span>
                    <span className="text-lg text-[#1e2a22]">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 rounded-xl border border-[#d9ded2] text-[#1e2a22] hover:bg-[#edefea] transition-colors font-medium text-sm flex items-center gap-2">
                <Printer size={16} />
                Print Order
              </button>
              {order.status === "delivered" && (
                <button className="px-6 py-2.5 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-colors font-medium text-sm flex items-center gap-2">
                  <Download size={16} />
                  Download Invoice
                </button>
              )}
              <Link
                href="/products"
                className="px-6 py-2.5 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-colors font-medium text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
