// app/checkout/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Truck,
  MapPin,
  Package,
  Lock,
} from "lucide-react";
import { useStore } from "@/stores/useStore";
import { useOrderStore } from "@/stores/useOrderStore";

// Step components
import ShippingStep from "@/components/checkout/ShippingStep";
import PaymentStep from "@/components/checkout/PaymentStep";
import OrderConfirmation from "@/components/checkout/OrderConfirmation";
import { useAuthStore } from "@/stores/useAuthStore";

export type CheckoutStep = "shipping" | "payment" | "confirmation";

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  saveInfo: boolean;
}

export interface PaymentInfo {
  cardNumber: string;
  cardName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  saveCard: boolean;
}

export interface OrderData {
  orderNumber: string;
  orderDate: string;
  items: any[];
  total: number;
  subtotal: number;
  tax: number;
  shipping: number;
  shippingInfo: ShippingInfo;
  paymentMethod: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, cartCount, clearCart } = useStore();
   const { isAuthenticated, isLoading } = useAuthStore();
  const { addOrder } = useOrderStore(); // ✅ Import addOrder from order store
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping");
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  // Form states
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    saveInfo: false,
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: "",
    cardName: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    saveCard: false,
  });

  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0 && currentStep !== "confirmation") {
      router.push("/cart");
    }
  }, [cart, router, currentStep]);

  const handleShippingSubmit = (data: ShippingInfo) => {
    setShippingInfo(data);
    setCurrentStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePaymentSubmit = (data: PaymentInfo) => {
    setPaymentInfo(data);
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);

      const orderNum = "ORD-" + Date.now().toString().slice(-8);
      const orderDate = new Date().toISOString();

      // Calculate tax (example: 8%)
      const taxRate = 0.08;
      const tax = cartTotal * taxRate;
      const subtotal = cartTotal;
      const total = subtotal + tax;

      // Create order data for confirmation
      const orderData: OrderData = {
        orderNumber: orderNum,
        orderDate: orderDate,
        items: [...cart],
        total: total,
        subtotal: subtotal,
        tax: tax,
        shipping: 0,
        shippingInfo: shippingInfo,
        paymentMethod: "Credit Card",
      };

      // ✅ Save order to store using addOrder from useOrderStore
      addOrder({
        total: total,
        subtotal: subtotal,
        shipping: 0,
        tax: tax,
        items: [...cart],
        shippingAddress: {
          firstName: shippingInfo.firstName,
          lastName: shippingInfo.lastName,
          address: shippingInfo.address,
          apartment: shippingInfo.apartment || "",
          city: shippingInfo.city,
          state: shippingInfo.state,
          zipCode: shippingInfo.zipCode,
          country: shippingInfo.country,
        },
        paymentMethod: "Credit Card",
      });

      setOrderData(orderData);
      setCurrentStep("confirmation");

      // Clear cart after saving order
      clearCart();

      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 2000);
  };

  const goBack = () => {
    if (currentStep === "payment") {
      setCurrentStep("shipping");
    } else if (currentStep === "shipping") {
      router.push("/cart");
    }
  };

  // Steps configuration
  const steps = [
    { id: "shipping", label: "Shipping", icon: MapPin },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "confirmation", label: "Confirmation", icon: Check },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  // Don't render if cart is empty and not on confirmation page
  if (cart.length === 0 && currentStep !== "confirmation") {
    return null;
  }
 useEffect(() => {
   if (!isLoading) {
     // If not authenticated, redirect to login with return URL
     if (!isAuthenticated) {
       sessionStorage.setItem("returnUrl", "/checkout");
       router.push("/login?returnUrl=/checkout");
       return;
     }

     // If cart is empty, redirect to cart
     if (cart.length === 0 && currentStep !== "confirmation") {
       router.push("/cart");
     }
   }
 }, [isAuthenticated, isLoading, cart, router, currentStep]);
  return (
    <div className="min-h-screen bg-[#edefea] py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#d9ded2]">
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#1e2a22] transition-colors group">
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Cart
          </Link>

          <Link
            href="/"
            className="text-xl md:text-2xl font-bold tracking-[-1px] text-[#1e2a22]">
            TRAILHEAD
          </Link>

          <div className="w-[100px]" />
        </div>

        {/* Steps Progress */}
        <div className="mb-10 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStepIndex > index;

              return (
                <div
                  key={step.id}
                  className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-[#1e2a22] text-white ring-4 ring-[#1e2a22]/20"
                          : isCompleted
                            ? "bg-green-500 text-white"
                            : "bg-gray-200 text-gray-500"
                      }`}>
                      {isCompleted ? <Check size={18} /> : <Icon size={18} />}
                    </div>
                    <span
                      className={`text-xs font-medium mt-2 ${
                        isActive
                          ? "text-[#1e2a22]"
                          : isCompleted
                            ? "text-green-600"
                            : "text-gray-400"
                      }`}>
                      {step.label}
                    </span>
                  </div>

                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 ${
                        currentStepIndex > index
                          ? "bg-green-500"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Checkout Content */}
        <div className="max-w-6xl mx-auto">
          {currentStep === "confirmation" ? (
            <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] p-6 md:p-8">
              {orderData && <OrderConfirmation orderData={orderData} />}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] p-6 md:p-8">
                  {currentStep === "shipping" && (
                    <ShippingStep
                      initialData={shippingInfo}
                      onSubmit={handleShippingSubmit}
                      onBack={goBack}
                    />
                  )}

                  {currentStep === "payment" && (
                    <PaymentStep
                      initialData={paymentInfo}
                      onSubmit={handlePaymentSubmit}
                      onBack={goBack}
                      isProcessing={isProcessing}
                    />
                  )}
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] p-5 md:p-6 sticky top-24">
                  <h3 className="text-base md:text-lg font-bold text-[#1e2a22] mb-4 pb-3 border-b border-[#d9ded2]">
                    Order Summary
                  </h3>

                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div
                        key={`${item.id}-${item.size}`}
                        className="flex gap-3">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
                          <span className="text-xs text-gray-400 font-medium">
                            {item.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs md:text-sm font-medium text-[#1e2a22] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            Size: {item.size} · Qty: {item.quantity}
                          </p>
                          <p className="text-xs md:text-sm font-semibold text-[#1e2a22]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#d9ded2] pt-3 mt-3 space-y-1.5">
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-gray-600">Shipping</span>
                      <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-base md:text-lg font-bold pt-2 border-t border-[#d9ded2]">
                      <span className="text-[#1e2a22]">Total</span>
                      <span className="text-[#1e2a22]">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 md:mt-4 flex items-center gap-2 text-xs text-gray-400">
                    <Lock size={14} />
                    <span>Secure checkout</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
