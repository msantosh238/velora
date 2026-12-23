// components/checkout/ShippingStep.tsx
"use client";

import { useState } from "react";
import { Truck, Mail, Phone, MapPin, User } from "lucide-react";
import type { ShippingInfo } from "@/app/checkout/page";

interface ShippingStepProps {
  initialData: ShippingInfo;
  onSubmit: (data: ShippingInfo) => void;
  onBack: () => void;
}

export default function ShippingStep({
  initialData,
  onSubmit,
  onBack,
}: ShippingStepProps) {
  const [formData, setFormData] = useState<ShippingInfo>(initialData);
  const [errors, setErrors] = useState<Partial<ShippingInfo>>({});

  const validate = (): boolean => {
    const newErrors: Partial<ShippingInfo> = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s\-+()]{10,}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
      newErrors.zipCode = "Please enter a valid ZIP code";
    }
    if (!formData.country.trim()) newErrors.country = "Country is required";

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

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof ShippingInfo]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-[#1e2a22] text-white flex items-center justify-center flex-shrink-0">
          <Truck size={20} />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-[#1e2a22]">
            Shipping Address
          </h2>
          <p className="text-xs md:text-sm text-gray-500">
            Enter your shipping details
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
        {/* Name Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              First Name *
            </label>
            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`w-full pl-9 pr-3 py-2 md:py-2.5 rounded-xl border ${
                  errors.firstName ? "border-red-500" : "border-[#d9ded2]"
                } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
                placeholder="John"
              />
            </div>
            {errors.firstName && (
              <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              Last Name *
            </label>
            <div className="relative">
              <User
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full pl-9 pr-3 py-2 md:py-2.5 rounded-xl border ${
                  errors.lastName ? "border-red-500" : "border-[#d9ded2]"
                } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
                placeholder="Doe"
              />
            </div>
            {errors.lastName && (
              <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full pl-9 pr-3 py-2 md:py-2.5 rounded-xl border ${
                  errors.email ? "border-red-500" : "border-[#d9ded2]"
                } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
                placeholder="john@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              Phone Number *
            </label>
            <div className="relative">
              <Phone
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full pl-9 pr-3 py-2 md:py-2.5 rounded-xl border ${
                  errors.phone ? "border-red-500" : "border-[#d9ded2]"
                } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
                placeholder="(555) 123-4567"
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
            Street Address *
          </label>
          <div className="relative">
            <MapPin
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`w-full pl-9 pr-3 py-2 md:py-2.5 rounded-xl border ${
                errors.address ? "border-red-500" : "border-[#d9ded2]"
              } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
              placeholder="123 Main St"
            />
          </div>
          {errors.address && (
            <p className="text-xs text-red-500 mt-1">{errors.address}</p>
          )}
        </div>

        {/* Apartment */}
        <div>
          <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
            Apartment, Suite, etc. (Optional)
          </label>
          <input
            type="text"
            name="apartment"
            value={formData.apartment}
            onChange={handleChange}
            className="w-full px-3 py-2 md:py-2.5 rounded-xl border border-[#d9ded2] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm"
            placeholder="Apt 4B"
          />
        </div>

        {/* City, State, ZIP */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              City *
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={`w-full px-3 py-2 md:py-2.5 rounded-xl border ${
                errors.city ? "border-red-500" : "border-[#d9ded2]"
              } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
              placeholder="New York"
            />
            {errors.city && (
              <p className="text-xs text-red-500 mt-1">{errors.city}</p>
            )}
          </div>

          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              State *
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className={`w-full px-3 py-2 md:py-2.5 rounded-xl border ${
                errors.state ? "border-red-500" : "border-[#d9ded2]"
              } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
              placeholder="NY"
            />
            {errors.state && (
              <p className="text-xs text-red-500 mt-1">{errors.state}</p>
            )}
          </div>

          <div>
            <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
              ZIP Code *
            </label>
            <input
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              className={`w-full px-3 py-2 md:py-2.5 rounded-xl border ${
                errors.zipCode ? "border-red-500" : "border-[#d9ded2]"
              } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm`}
              placeholder="10001"
            />
            {errors.zipCode && (
              <p className="text-xs text-red-500 mt-1">{errors.zipCode}</p>
            )}
          </div>
        </div>

        {/* Country */}
        <div>
          <label className="block text-xs md:text-sm font-medium text-[#1e2a22] mb-1.5">
            Country *
          </label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className={`w-full px-3 py-2 md:py-2.5 rounded-xl border ${
              errors.country ? "border-red-500" : "border-[#d9ded2]"
            } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors bg-white text-sm`}>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="DE">Germany</option>
            <option value="FR">France</option>
            <option value="AU">Australia</option>
          </select>
          {errors.country && (
            <p className="text-xs text-red-500 mt-1">{errors.country}</p>
          )}
        </div>

        {/* Save Info */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="saveInfo"
            id="saveInfo"
            checked={formData.saveInfo}
            onChange={handleChange}
            className="w-4 h-4 rounded border-[#d9ded2] text-[#1e2a22] focus:ring-[#1e2a22]/20"
          />
          <label
            htmlFor="saveInfo"
            className="text-xs md:text-sm text-gray-600 cursor-pointer">
            Save this information for next time
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 md:py-3 rounded-xl border border-[#d9ded2] text-[#1e2a22] hover:bg-[#edefea] transition-colors font-medium text-sm order-2 sm:order-1">
            Back to Cart
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-2.5 md:py-3 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-all font-medium hover:scale-[1.02] active:scale-[0.98] order-1 sm:order-2 text-sm">
            Continue to Payment
          </button>
        </div>
      </form>
    </div>
  );
}
