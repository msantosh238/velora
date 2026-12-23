// app/profile/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  X,
  ArrowLeft,
  Loader2,
  CheckCircle,
  Package,
  Heart,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateUser, logout, isAuthenticated, isLoading } =
    useAuthStore();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Initialize form data when user loads
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phone: user.phone || "",
        email: user.email || "",
      });
    }
  }, [user]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);
    setSaveSuccess(false);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Update user in store
      updateUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
      });

      setSaveSuccess(true);
      setIsEditing(false);

      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setError("Failed to update profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    // Reset form data to current user data
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        phone: user.phone || "",
        email: user.email || "",
      });
    }
    setIsEditing(false);
    setError(null);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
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

          <div className="w-[100px]" />
        </div>

        {/* Profile Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e7e7e4] overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-[#1e2a22] to-[#2a3a30] px-6 py-8 md:px-8 md:py-10">
            <div className="flex items-center gap-4 md:gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 text-white flex items-center justify-center text-2xl md:text-3xl font-bold border-2 border-white/20">
                {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
              </div>
              <div className="text-white">
                <h1 className="text-xl md:text-2xl font-bold">
                  {user?.firstName} {user?.lastName}
                </h1>
                <p className="text-white/70 text-sm">{user?.email}</p>
                <p className="text-white/50 text-xs mt-1 flex items-center gap-2">
                  <span>
                    Member since{" "}
                    {new Date(user?.createdAt || "").toLocaleDateString()}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span>{user?.phone || "No phone number"}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="p-6 md:p-8">
            {saveSuccess && (
              <div className="mb-4 p-3 rounded-xl bg-green-50 border border-green-200 text-green-600 text-sm flex items-center gap-2 animate-[pgPop_0.3s_ease]">
                <CheckCircle size={16} />
                Profile updated successfully!
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-4">
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium text-[#1e2a22] mb-1.5">
                  First Name
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${
                      isEditing
                        ? "border-[#d9ded2]"
                        : "border-[#edefea] bg-gray-50"
                    } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm ${
                      !isEditing && "text-gray-500"
                    }`}
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium text-[#1e2a22] mb-1.5">
                  Last Name
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${
                      isEditing
                        ? "border-[#d9ded2]"
                        : "border-[#edefea] bg-gray-50"
                    } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm ${
                      !isEditing && "text-gray-500"
                    }`}
                  />
                </div>
              </div>

              {/* Email (Read-only) */}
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
                    name="email"
                    value={formData.email}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#edefea] bg-gray-50 text-gray-500 text-sm cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Email cannot be changed
                </p>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-[#1e2a22] mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${
                      isEditing
                        ? "border-[#d9ded2]"
                        : "border-[#edefea] bg-gray-50"
                    } focus:outline-none focus:ring-2 focus:ring-[#1e2a22]/20 focus:border-[#1e2a22] transition-colors text-sm ${
                      !isEditing && "text-gray-500"
                    }`}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#d9ded2]">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="flex-1 px-6 py-2.5 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-all font-medium hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                      {isSaving ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save size={18} />
                          Save Changes
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-2.5 rounded-xl border border-[#d9ded2] text-[#1e2a22] hover:bg-[#edefea] transition-colors font-medium flex items-center justify-center gap-2">
                      <X size={18} />
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#1e2a22] text-white hover:bg-[#2a3a30] transition-all font-medium hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2">
                    <Edit2 size={18} />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-6 border-t border-[#d9ded2]">
              <h3 className="text-sm font-medium text-[#1e2a22] mb-3">
                Quick Actions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/orders"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-[#1e2a22] hover:bg-[#edefea] rounded-xl transition-colors border border-[#d9ded2]">
                  <Package size={18} />
                  <div>
                    <p className="font-medium">My Orders</p>
                    <p className="text-xs text-gray-500">
                      View your order history
                    </p>
                  </div>
                </Link>
                <Link
                  href="/wishlist"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-[#1e2a22] hover:bg-[#edefea] rounded-xl transition-colors border border-[#d9ded2]">
                  <Heart size={18} />
                  <div>
                    <p className="font-medium">Wishlist</p>
                    <p className="text-xs text-gray-500">
                      View your saved items
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Sign Out */}
            <div className="mt-6 pt-6 border-t border-[#d9ded2]">
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 transition-colors">
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 md:p-8 shadow-xl animate-[pgPop_0.3s_ease]">
            <h3 className="text-xl font-bold text-[#1e2a22] mb-2">Sign Out</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to sign out? You'll need to sign in again to
              access your account.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#d9ded2] text-[#1e2a22] hover:bg-[#edefea] transition-colors font-medium">
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-colors font-medium">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add pop animation if not in global styles */}
      <style jsx>{`
        @keyframes pgPop {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
