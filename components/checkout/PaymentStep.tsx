// components/checkout/PaymentStep.tsx
"use client";

import { useState } from "react";
import { CreditCard, Lock, Calendar, User } from "lucide-react";
import type { PaymentInfo } from "@/app/checkout/page";

interface PaymentStepProps {
  initialData: PaymentInfo;
  onSubmit: (data: PaymentInfo) => void;
  onBack: () => void;
  isProcessing: boolean;
}

export default function PaymentStep({
  initialData,
  onSubmit,
  onBack,
  isProcessing,
}: PaymentStepProps) {
  const [formData, setFormData] = useState<PaymentInfo>(initialData);
  const [errors, setErrors] = useState<Partial<PaymentInfo>>({});

  const validate = (): boolean => {
    const newErrors: Partial<PaymentInfo> = {};

    const cleanCard = formData.cardNumber.replace(/\s/g, "");

    if (!cleanCard) {
      newErrors.cardNumber = "Card number is required";
    } else if (!/^\d{16}$/.test(cleanCard)) {
      newErrors.cardNumber = "Please enter a valid 16-digit card number";
    }

    if (!formData.cardName.trim()) {
      newErrors.cardName = "Name on card is required";
    }

    if (!formData.expiryMonth) {
      newErrors.expiryMonth = "Month is required";
    } else if (
      parseInt(formData.expiryMonth) < 1 ||
      parseInt(formData.expiryMonth) > 12
    ) {
      newErrors.expiryMonth = "Invalid month";
    }

    if (!formData.expiryYear) {
      newErrors.expiryYear = "Year is required";
    } else if (parseInt(formData.expiryYear) < new Date().getFullYear()) {
      newErrors.expiryYear = "Year must be current or future";
    }

    if (!formData.cvv) {
      newErrors.cvv = "CVV is required";
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = "Please enter a valid CVV";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    const checked = (e.target as HTMLInputElement).checked;

    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
        .slice(0, 19);
    }

    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : formattedValue,
    }));

    if (errors[name as keyof PaymentInfo]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-0">
      {/* Header */}
      <div className="mb-5 flex items-center gap-3 sm:mb-6">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#1e2a22] text-white sm:h-10 sm:w-10">
          <CreditCard size={18} className="sm:h-5 sm:w-5" />
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold leading-tight text-[#1e2a22] sm:text-xl md:text-2xl">
            Payment Method
          </h2>

          <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
            Enter your payment details
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-4 sm:space-y-5">
        {/* Card Number */}
        <div className="w-full">
          <label
            htmlFor="cardNumber"
            className="mb-1.5 block text-xs font-medium text-[#1e2a22] sm:text-sm">
            Card Number *
          </label>

          <div className="relative">
            <CreditCard
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              id="cardNumber"
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="4242 4242 4242 4242"
              inputMode="numeric"
              autoComplete="cc-number"
              maxLength={19}
              className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm font-mono transition-colors focus:border-[#1e2a22] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 sm:h-12 ${
                errors.cardNumber ? "border-red-500" : "border-[#d9ded2]"
              }`}
            />
          </div>

          {errors.cardNumber && (
            <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>
          )}
        </div>

        {/* Name on Card */}
        <div className="w-full">
          <label
            htmlFor="cardName"
            className="mb-1.5 block text-xs font-medium text-[#1e2a22] sm:text-sm">
            Name on Card *
          </label>

          <div className="relative">
            <User
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              id="cardName"
              type="text"
              name="cardName"
              value={formData.cardName}
              onChange={handleChange}
              placeholder="John Doe"
              autoComplete="cc-name"
              className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm transition-colors focus:border-[#1e2a22] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 sm:h-12 ${
                errors.cardName ? "border-red-500" : "border-[#d9ded2]"
              }`}
            />
          </div>

          {errors.cardName && (
            <p className="mt-1 text-xs text-red-500">{errors.cardName}</p>
          )}
        </div>

        {/* Expiry + CVV */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Expiry */}
          <div className="min-w-0">
            <label
              htmlFor="expiryMonth"
              className="mb-1.5 block text-xs font-medium text-[#1e2a22] sm:text-sm">
              Expiry Date *
            </label>

            <div className="relative">
              {/* <Calendar
                size={16}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400"
              /> */}

              <div className="flex  min-w-0 gap-2 ">
                <select
                  id="expiryMonth"
                  name="expiryMonth"
                  value={formData.expiryMonth}
                  onChange={handleChange}
                  autoComplete="cc-exp-month"
                  className={`h-11 min-w-0 flex-1 rounded-xl border bg-white px-2 text-sm transition-colors focus:border-[#1e2a22] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 sm:h-12 ${
                    errors.expiryMonth ? "border-red-500" : "border-[#d9ded2]"
                  }`}>
                  <option value="">MM</option>

                  {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                    <option key={month} value={String(month).padStart(2, "0")}>
                      {String(month).padStart(2, "0")}
                    </option>
                  ))}
                </select>

                <select
                  id="expiryYear"
                  name="expiryYear"
                  value={formData.expiryYear}
                  onChange={handleChange}
                  autoComplete="cc-exp-year"
                  className={`h-11 min-w-0 flex-1 rounded-xl border bg-white px-2 text-sm transition-colors focus:border-[#1e2a22] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 sm:h-12 ${
                    errors.expiryYear ? "border-red-500" : "border-[#d9ded2]"
                  }`}>
                  <option value="">YYYY</option>

                  {Array.from(
                    { length: 10 },
                    (_, i) => new Date().getFullYear() + i,
                  ).map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(errors.expiryMonth || errors.expiryYear) && (
              <p className="mt-1 text-xs text-red-500">
                {errors.expiryMonth || errors.expiryYear}
              </p>
            )}
          </div>

          {/* CVV */}
          <div className="min-w-0">
            <label
              htmlFor="cvv"
              className="mb-1.5 block text-xs font-medium text-[#1e2a22] sm:text-sm">
              CVV *
            </label>

            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="cvv"
                type="password"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="123"
                inputMode="numeric"
                autoComplete="cc-csc"
                maxLength={4}
                className={`h-11 w-full rounded-xl border bg-white pl-9 pr-3 text-sm font-mono transition-colors focus:border-[#1e2a22] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 sm:h-12 ${
                  errors.cvv ? "border-red-500" : "border-[#d9ded2]"
                }`}
              />
            </div>

            {errors.cvv && (
              <p className="mt-1 text-xs text-red-500">{errors.cvv}</p>
            )}
          </div>
        </div>

        {/* Save Card */}
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            name="saveCard"
            id="saveCard"
            checked={formData.saveCard}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-[#d9ded2] text-[#1e2a22] focus:ring-[#1e2a22]/20"
          />

          <label
            htmlFor="saveCard"
            className="cursor-pointer text-xs leading-5 text-gray-600 sm:text-sm">
            Save this card for future purchases
          </label>
        </div>

        {/* Security Notice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[#d9ded2] bg-gray-50 p-3 sm:gap-3 sm:p-4">
          <Lock size={16} className="mt-0.5 flex-shrink-0 text-gray-400" />

          <p className="text-[11px] leading-relaxed text-gray-500 sm:text-xs">
            Your payment information is secure. We use industry-standard
            encryption to protect your data and never store your full card
            details.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:pt-4">
          <button
            type="button"
            onClick={onBack}
            disabled={isProcessing}
            className="min-h-11 w-full rounded-xl border border-[#d9ded2] px-5 py-3 text-sm font-medium text-[#1e2a22] transition-colors hover:bg-[#edefea] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[150px] sm:px-6">
            Back to Shipping
          </button>

          <button
            type="submit"
            disabled={isProcessing}
            className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1e2a22] px-5 py-3 text-sm font-medium text-white transition-all hover:bg-[#2a3a30] active:scale-[0.98] sm:flex-1 sm:px-6 ${
              isProcessing
                ? "cursor-not-allowed opacity-70"
                : "hover:scale-[1.01]"
            }`}>
            {isProcessing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Processing...
              </>
            ) : (
              "Place Order"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
