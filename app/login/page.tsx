// app/login/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, ArrowLeft, Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { Loading } from "@/components/ui/Loading";
import { PageLoading } from "@/components/ui/PageLoading";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/";

  const { login, isLoading, error, isAuthenticated, clearError } =
    useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      // Check if there's a saved return URL
      const savedReturnUrl = sessionStorage.getItem("returnUrl");
      if (savedReturnUrl) {
        sessionStorage.removeItem("returnUrl");
        router.push(savedReturnUrl);
      } else {
        router.push(returnUrl || "/");
      }
    }
  }, [isAuthenticated, router, returnUrl]);

  // Clear error on unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await login(email, password);
      // The useEffect will handle the redirect
    } catch (error) {
      // Error is handled by the store
    }
  };

  return (
    <div className=" bg-[#edefea] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1e2a22] transition-colors group mb-4">
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] p-8 md:p-10">
          <div className="text-center mb-8">
            <Link
              href="/"
              className="text-2xl font-bold tracking-[-1px] text-[#1e2a22]">
              TRAILHEAD
            </Link>
            <h2 className="text-2xl font-bold text-[#1e2a22] mt-4">
              Welcome Back
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Sign in to your account
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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

            <div>
              <label className="block text-sm font-medium text-[#1e2a22] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-12 py-2.5 rounded-xl border border-[#d9ded2] focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#d9ded2] text-[#1e2a22] focus:ring-[#1e2a22]/20"
                />
                Remember me
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-[#1e2a22] hover:underline font-medium">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-all font-medium hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="text-[#1e2a22] font-medium hover:underline">
                Create one
              </Link>
            </p>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-[#d9ded2]">
            <p className="text-xs text-gray-500 text-center">
              Demo credentials:{" "}
              <span className="font-mono">demo@trailhead.com</span> /{" "}
              <span className="font-mono">password123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoading text="Please wait..." />}>
      <LoginForm />
    </Suspense>
  );
}
