// app/orders/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  ChevronDown,
  ChevronUp,
  Calendar,
  MapPin,
  CreditCard,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  ShoppingBag,
  Filter,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useOrderStore } from "@/stores/useOrderStore";
import { buildImages } from "@/utils/gallery";
import ImageVisual from "@/components/ImageVisual";

// Status configurations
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

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();
  const { orders } = useOrderStore();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  const toggleOrder = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status === filter);

  const getStatusConfig = (status: keyof typeof statusConfig) => {
    return statusConfig[status];
  };

  const getOrderCounts = () => {
    const counts: Record<string, number> = { all: orders.length };
    Object.keys(statusConfig).forEach((key) => {
      counts[key] = orders.filter((order) => order.status === key).length;
    });
    return counts;
  };

  // Build images for order items
  const ordersWithImages = useMemo(() => {
    return filteredOrders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({
        ...item,
        imageData: buildImages(item.image)[0],
      })),
    }));
  }, [filteredOrders]);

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

  const orderCounts = getOrderCounts();

  return (
    <div className="min-h-screen bg-[#edefea] py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#d9ded2]">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#1e2a22] transition-colors group">
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Home
          </Link>

          <Link
            href="/"
            className="text-xl md:text-2xl font-bold tracking-[-1px] text-[#1e2a22]">
            TRAILHEAD
          </Link>

          <Link
            href="/profile"
            className="text-sm text-gray-500 hover:text-[#1e2a22] transition-colors">
            My Profile
          </Link>
        </div>

        {/* Orders Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] overflow-hidden">
          {/* Header with Stats */}
          <div className="px-6 py-6 md:px-8 md:py-8 border-b border-[#d9ded2]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#1e2a22] flex items-center gap-3">
                  <Package size={24} />
                  My Orders
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  {orders.length} total orders
                </p>
              </div>

              {/* Mobile Filter */}
              <div className="sm:hidden">
                <button
                  onClick={() => setShowFilterMenu(!showFilterMenu)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#d9ded2] text-sm text-[#1e2a22] hover:bg-[#edefea] transition-colors w-full justify-center">
                  <Filter size={16} />
                  Filter: {filter === "all" ? "All Orders" : filter}
                </button>
                {showFilterMenu && (
                  <div className="mt-2 bg-white rounded-xl border border-[#d9ded2] shadow-lg p-2">
                    {[
                      "all",
                      "processing",
                      "shipped",
                      "delivered",
                      "cancelled",
                    ].map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          setFilter(status);
                          setShowFilterMenu(false);
                        }}
                        className={`w-full px-4 py-2 rounded-lg text-sm text-left transition-colors capitalize ${
                          filter === status
                            ? "bg-[#1e2a22] text-white"
                            : "hover:bg-[#edefea] text-gray-600"
                        }`}>
                        {status} ({orderCounts[status] || 0})
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Desktop Filters */}
              <div className="hidden sm:flex gap-2 flex-wrap">
                {["all", "processing", "shipped", "delivered", "cancelled"].map(
                  (status) => {
                    const count = orderCounts[status] || 0;
                    return (
                      <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize flex items-center gap-1.5 ${
                          filter === status
                            ? "bg-[#1e2a22] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}>
                        {status}
                        <span
                          className={`text-[10px] ${
                            filter === status
                              ? "text-white/70"
                              : "text-gray-400"
                          }`}>
                          ({count})
                        </span>
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          {/* Orders List */}
          <div className="p-4 md:p-6">
            {ordersWithImages.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  <Package size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-[#1e2a22]">
                  No orders found
                </h3>
                <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">
                  {filter !== "all"
                    ? `You don't have any ${filter} orders. Try a different filter.`
                    : "You haven't placed any orders yet. Start shopping to see your orders here."}
                </p>
                {filter !== "all" && (
                  <button
                    onClick={() => setFilter("all")}
                    className="mt-4 text-sm text-[#1e2a22] hover:underline font-medium">
                    View all orders
                  </button>
                )}
                {filter === "all" && (
                  <Link
                    href="/products"
                    className="inline-block mt-4 px-6 py-2.5 bg-[#1e2a22] text-white rounded-xl hover:bg-[#2a3a30] transition-colors text-sm font-medium">
                    Start Shopping
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {ordersWithImages.map((order) => {
                  const status = getStatusConfig(order.status);
                  const StatusIcon = status.icon;
                  const isExpanded = expandedOrder === order.id;
                  const itemCount = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0,
                  );

                  return (
                    <div
                      key={order.id}
                      className="border border-[#d9ded2] rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                      {/* Order Header - Clickable */}
                      <div
                        className="px-4 py-4 md:px-6 cursor-pointer hover:bg-[#edefea]/30 transition-colors"
                        onClick={() => toggleOrder(order.id)}>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className={`p-2 rounded-lg ${status.color}`}>
                              <StatusIcon size={16} />
                            </div>
                            <div>
                              <p className="font-medium text-[#1e2a22] text-sm">
                                #{order.orderNumber}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Calendar size={12} />
                                  {new Date(order.date).toLocaleDateString(
                                    "en-US",
                                    {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    },
                                  )}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-gray-300" />
                                <span className="capitalize">
                                  {status.label}
                                </span>
                                <span className="w-1 h-1 rounded-full bg-gray-300" />
                                <span>{itemCount} items</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 md:gap-4">
                            <span className="font-bold text-[#1e2a22] text-base md:text-lg">
                              ${order.total.toFixed(2)}
                            </span>
                            <span className="text-gray-400">
                              {isExpanded ? (
                                <ChevronUp size={18} />
                              ) : (
                                <ChevronDown size={18} />
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Order Details - Expanded */}
                      {isExpanded && (
                        <div className="px-4 py-4 md:px-6 border-t border-[#d9ded2] bg-gray-50/50">
                          {/* Items */}
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-[#1e2a22] mb-3 flex items-center gap-2">
                              <ShoppingBag size={14} />
                              Items ({itemCount})
                            </h4>
                            <div className="space-y-2">
                              {order.items.map((item) => (
                                <div
                                  key={item.id}
                                  className="flex items-center gap-4 bg-white p-3 rounded-lg border border-[#d9ded2] hover:border-[#d9ded2]/80 transition-colors cursor-pointer group"
                                  onClick={() => handleProductClick(item.id)}>
                                  {/* Product Image - Clickable */}
                                  <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-[#d9ded2] group-hover:border-[#1e2a22] transition-colors">
                                    <div className="w-full h-full flex items-center justify-center">
                                      <ImageVisual
                                        image={item.imageData}
                                        scale={0.4}
                                        iconSize={45}
                                      />
                                    </div>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium text-[#1e2a22] text-sm group-hover:text-[#1e2a22]/70 transition-colors">
                                      {item.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      Size: {item.size} · Color: {item.color} ·
                                      Qty: {item.quantity}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-semibold text-[#1e2a22] text-sm">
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

                          {/* Shipping Address */}
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-[#1e2a22] mb-2 flex items-center gap-2">
                              <MapPin size={14} />
                              Shipping Address
                            </h4>
                            <div className="bg-white p-3 rounded-lg border border-[#d9ded2] text-sm">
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
                                {order.shippingAddress.city},{" "}
                                {order.shippingAddress.state}{" "}
                                {order.shippingAddress.zipCode}
                              </p>
                              <p className="text-gray-600">
                                {order.shippingAddress.country}
                              </p>
                            </div>
                          </div>

                          {/* Order Summary */}
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-[#1e2a22] mb-2 flex items-center gap-2">
                              <CreditCard size={14} />
                              Order Summary
                            </h4>
                            <div className="bg-white p-3 rounded-lg border border-[#d9ded2] text-sm">
                              <div className="space-y-1">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">
                                    Subtotal
                                  </span>
                                  <span>${order.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">
                                    Shipping
                                  </span>
                                  <span className="text-green-600">Free</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Tax</span>
                                  <span>${order.tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-[#d9ded2] pt-2 mt-2">
                                  <div className="flex justify-between font-bold">
                                    <span>Total</span>
                                    <span>${order.total.toFixed(2)}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Order Actions */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#d9ded2]">
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <CreditCard size={12} />
                                {order.paymentMethod}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-gray-300" />
                              <span>Order #{order.orderNumber}</span>
                            </div>
                            <div className="flex gap-2">
                              <Link
                                href={`/orders/${order.id}`}
                                className="px-3 py-1.5 text-xs font-medium bg-[#1e2a22] text-white rounded-lg hover:bg-[#2a3a30] transition-colors flex items-center gap-1">
                                <Eye size={14} />
                                View Details
                              </Link>
                              {order.status === "delivered" && (
                                <button
                                  onClick={() => {
                                    // Add items to cart
                                    alert(`Reorder ${order.orderNumber}`);
                                  }}
                                  className="px-3 py-1.5 text-xs font-medium border border-[#d9ded2] text-[#1e2a22] rounded-lg hover:bg-[#edefea] transition-colors">
                                  Reorder
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
