// app/forgot-password/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, ArrowLeft, Loader2, CheckCircle } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { forgotPassword, isLoading, error, clearError } = useAuthStore();

  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  // Clear error on unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await forgotPassword(email);
      setSubmittedEmail(email);
      setIsSubmitted(true);
    } catch (error) {
      // Error is handled by the store
    }
  };

  if (isSubmitted) {
    return (
      <div className=" bg-[#edefea] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] p-8 md:p-10 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle size={32} className="text-green-600" />
            </div>

            <h2 className="text-2xl font-bold text-[#1e2a22]">
              Check Your Email
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              We've sent password reset instructions to{" "}
              <strong className="text-[#1e2a22]">{submittedEmail}</strong>
            </p>
            <p className="text-xs text-gray-400 mt-4">
              If you don't see the email, check your spam folder.
            </p>

            <div className="mt-6 space-y-3">
              <Link
                href="/login"
                className="block w-full py-3 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-all font-medium hover:scale-[1.02] active:scale-[0.98]">
                Back to Sign In
              </Link>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setEmail("");
                }}
                className="text-sm text-[#1e2a22] hover:underline font-medium">
                Try another email
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className=" bg-[#edefea] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Back to Login */}
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1e2a22] transition-colors group mb-8">
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Sign In
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] p-8 md:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link
              href="/"
              className="text-2xl font-bold tracking-[-1px] text-[#1e2a22]">
              TRAILHEAD
            </Link>
            <h2 className="text-2xl font-bold text-[#1e2a22] mt-4">
              Reset Password
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Enter your email to receive reset instructions
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#1e2a22] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#d9ded2] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-all font-medium hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Reset Instructions"
              )}
            </button>

            {/* Login Link */}
            <p className="text-center text-sm text-gray-600 mt-4">
              Remember your password?{" "}
              <Link
                href="/login"
                className="text-[#1e2a22] font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
