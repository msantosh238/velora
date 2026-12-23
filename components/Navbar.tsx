// components/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { megaMenuData } from "@/utils/nav";
import { useStore } from "@/stores/useStore";
import { useAuthStore } from "@/stores/useAuthStore";

const navItems = ["WOMEN", "MEN", "GIFTS", "LEATHER", "SALE"];

type MenuItem = {
  title: string;
  columns: {
    heading?: string;
    items: string[];
  }[];
  promo?: {
    image: string;
    title: string;
    description: string;
    links: string[];
  };
};

interface NavbarProps {
  onCategoryChange?: (category: string) => void;
  activeCategory?: string;
}

export default function Navbar({ onCategoryChange }: NavbarProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
const { user, isAuthenticated, logout } = useAuthStore();
const [showUserMenu, setShowUserMenu] = useState(false);
  // Get state from store
  const wishlistSize = useStore((state) => state.wishlistItems.length);
  const cartCount = useStore((state) => state.cartCount);

  const handleMouseEnter = (item: string) => {
    setActiveMenu(item);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileCategory(null);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#edefea]/85 backdrop-blur-sm border-b border-[#d9ded2]">
      {/* ================= DESKTOP NAV ================= */}
      <div className="hidden lg:block">
        <div className="px-8 xl:px-16">
          <div className="mx-auto flex h-22 max-w-360 px-8 lg:px-12 items-center">
            {/* Logo */}
            <div className="w-45 shrink-0">
              <a
                href="/"
                className="text-[26px] font-bold tracking-[-1px] text-[#1e2a22]">
                TRAILHEAD
              </a>
            </div>

            {/* Main Navigation */}
            <nav className="flex h-full flex-1 items-center justify-center gap-8 xl:gap-11">
              {navItems.map((item) => (
                <div
                  key={item}
                  className="flex h-full items-center"
                  onMouseEnter={() => handleMouseEnter(item)}>
                  <button
                    className={`relative flex h-full items-center text-[13px] font-medium tracking-[0.08em] transition-colors duration-200 ${
                      activeMenu === item
                        ? "text-[#1e2a22]"
                        : "text-[#1e2a22]/70"
                    }`}>
                    {item}

                    {/* Active underline */}
                    <span
                      className={`absolute bottom-6.5 left-0 h-[1.5px] bg-[#1e2a22] transition-all duration-200 ${
                        activeMenu === item ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex w-45 shrink-0 items-center justify-end gap-5 text-[#1e2a22]">
              <Link
                href="/wishlist"
                className="relative hover:text-[#1e2a22]/60">
                <Heart
                  size={20}
                  strokeWidth={1.5}
                  fill={wishlistSize > 0 ? "currentColor" : "none"}
                />
                {wishlistSize > 0 && (
                  <span className="absolute -top-2 -right-2.5 text-[10px] font-bold text-[#1e2a22]">
                    {wishlistSize}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="relative hover:text-[#1e2a22]/60">
                <ShoppingBag size={19} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 text-[10px] font-bold text-[#1e2a22]">
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 text-[13px] font-medium hover:text-[#1e2a22]/60 transition-colors">
                    <span className="w-8 h-8 rounded-full bg-[#1e2a22] text-white flex items-center justify-center text-xs font-bold">
                      {user?.firstName?.charAt(0) ||
                        user?.email?.charAt(0) ||
                        "U"}
                    </span>
                    <ChevronDown
                      size={14}
                      className={showUserMenu ? "rotate-180" : ""}
                    />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-[#d9ded2] py-1 z-50">
                      <div className="px-4 py-3 border-b border-[#d9ded2]">
                        <p className="text-sm font-medium text-[#1e2a22]">
                          {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user?.email}
                        </p>
                      </div>
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm hover:bg-[#edefea] transition-colors">
                        My Profile
                      </Link>
                      <Link
                        href="/orders"
                        className="block px-4 py-2 text-sm hover:bg-[#edefea] transition-colors">
                        My Orders
                      </Link>
                      <Link
                        href="/wishlist"
                        className="block px-4 py-2 text-sm hover:bg-[#edefea] transition-colors">
                        Wishlist
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-[#edefea] transition-colors border-t border-[#d9ded2]">
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="text-[13px] hover:text-[#1e2a22]/60 transition-colors">
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ================= MEGA MENU ================= */}
        {activeMenu && megaMenuData[activeMenu] && (
          <div
            className="absolute left-0 top-[88px] w-full border-t border-[#d9ded2] bg-white shadow-[0_15px_30px_rgba(0,0,0,0.04)]"
            onMouseEnter={() => setActiveMenu(activeMenu)}
            onMouseLeave={handleMouseLeave}>
            <MegaMenu data={megaMenuData[activeMenu]} />
          </div>
        )}
      </div>

      {/* ================= MOBILE NAV ================= */}
      <div className="lg:hidden">
        <div className="flex h-[68px] items-center justify-between px-5">
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="p-1 text-[#1e2a22] hover:text-[#1e2a22]/60">
            <Menu size={23} strokeWidth={1.5} />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-[24px] font-bold text-[#1e2a22] no-underline">
            TRAILHEAD
          </Link>

          {/* Right icons */}
          <div className="flex items-center gap-4 text-[#1e2a22]">
            {/* <Link href="/search" className="hover:text-[#1e2a22]/60">
              <Search size={20} strokeWidth={1.5} />
            </Link> */}

            <Link href="/wishlist" className="relative hover:text-[#1e2a22]/60">
              <Heart
                size={20}
                strokeWidth={1.5}
                fill={wishlistSize > 0 ? "currentColor" : "none"}
              />
              {wishlistSize > 0 && (
                <span className="absolute -top-2 -right-2.5 text-[10px] font-bold text-[#1e2a22]">
                  {wishlistSize}
                </span>
              )}
            </Link>

            <Link href="/cart" className="relative hover:text-[#1e2a22]/60">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 text-[10px] font-bold text-[#1e2a22]">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 bg-white animate-[slideIn_0.3s_ease]">
            {/* Mobile Header */}
            <div className="flex h-[68px] items-center justify-between border-b border-[#d9ded2] px-5">
              <button
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="text-[#1e2a22] hover:text-[#1e2a22]/60">
                <X size={24} strokeWidth={1.5} />
              </button>

              <Link
                href="/"
                className="text-[24px] font-bold text-[#1e2a22] no-underline"
                onClick={closeMobileMenu}>
                TRAILHEAD
              </Link>

              <Link
                href="/cart"
                className="relative text-[#1e2a22] hover:text-[#1e2a22]/60"
                onClick={closeMobileMenu}>
                <ShoppingBag size={21} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 text-[10px] font-bold text-[#1e2a22]">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Categories */}
            <div className="h-[calc(100vh-68px)] overflow-y-auto px-5 bg-white">
              {navItems.map((item) => {
                const isOpen = mobileCategory === item;

                return (
                  <div key={item} className="border-b border-[#d9ded2]">
                    <button
                      onClick={() => setMobileCategory(isOpen ? null : item)}
                      className="flex w-full items-center justify-between py-5 text-left text-[14px] font-medium tracking-[0.08em] text-[#1e2a22] hover:text-[#1e2a22]/70 transition-colors">
                      {item}

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && megaMenuData[item] && (
                      <MobileMegaMenu data={megaMenuData[item]} />
                    )}
                  </div>
                );
              })}

              {/* Mobile Footer Links */}
              <div className="flex flex-col gap-5 py-7 text-sm text-[#1e2a22]">
                <Link
                  href="/wishlist"
                  className="flex items-center gap-3 hover:text-[#1e2a22]/60 transition-colors"
                  onClick={closeMobileMenu}>
                  <Heart size={18} strokeWidth={1.5} />
                  Wishlist
                  {wishlistSize > 0 && (
                    <span className="text-xs text-[#1e2a22]/60">
                      ({wishlistSize})
                    </span>
                  )}
                </Link>

                <Link
                  href="/cart"
                  className="flex items-center gap-3 hover:text-[#1e2a22]/60 transition-colors"
                  onClick={closeMobileMenu}>
                  <ShoppingBag size={18} strokeWidth={1.5} />
                  Cart
                  {cartCount > 0 && (
                    <span className="text-xs text-[#1e2a22]/60">
                      ({cartCount} items)
                    </span>
                  )}
                </Link>

                <div className="flex flex-col gap-5 py-7 text-sm text-[#1e2a22]">
                  {isAuthenticated ? (
                    <>
                      <div className="flex items-center gap-3 pb-3 border-b border-[#d9ded2]">
                        <span className="w-10 h-10 rounded-full bg-[#1e2a22] text-white flex items-center justify-center text-sm font-bold">
                          {user?.firstName?.charAt(0) ||
                            user?.email?.charAt(0) ||
                            "U"}
                        </span>
                        <div>
                          <p className="font-medium">
                            {user?.firstName} {user?.lastName}
                          </p>
                          <p className="text-xs text-gray-500">{user?.email}</p>
                        </div>
                      </div>
                      <Link href="/profile" onClick={closeMobileMenu}>
                        My Profile
                      </Link>
                      <Link href="/orders" onClick={closeMobileMenu}>
                        My Orders
                      </Link>
                      <Link href="/wishlist" onClick={closeMobileMenu}>
                        Wishlist
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          closeMobileMenu();
                        }}
                        className="text-red-600 text-left hover:text-red-700 transition-colors">
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link href="/login" onClick={closeMobileMenu}>
                        Sign in
                      </Link>
                      <Link href="/register" onClick={closeMobileMenu}>
                        Create Account
                      </Link>
                      <Link href="/wishlist" onClick={closeMobileMenu}>
                        Wishlist
                      </Link>
                      <Link href="#" onClick={closeMobileMenu}>
                        Store Locator
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile slide-in animation */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </header>
  );
}

/* =========================================================
   DESKTOP MEGA MENU
========================================================= */

function MegaMenu({ data }: { data: MenuItem }) {
  return (
    <div className="mx-auto max-w-[1800px] px-8 py-12 xl:px-16">
      <div className="grid grid-cols-[1.05fr_1.05fr_1.05fr_280px] gap-10 xl:gap-16">
        {/* First column */}
        <div>
          {data.columns.slice(0, 2).map((column, index) => (
            <MenuColumn key={`${column.heading}-${index}`} column={column} />
          ))}
        </div>

        {/* Second column */}
        <div>
          {data.columns.slice(2, 5).map((column, index) => (
            <MenuColumn key={`${column.heading}-${index}`} column={column} />
          ))}
        </div>

        {/* Third column */}
        <div>
          {data.columns.slice(5).map((column, index) => (
            <MenuColumn key={`${column.heading}-${index}`} column={column} />
          ))}
        </div>

        {/* Promo */}
        {data.promo && <PromoCard promo={data.promo} />}
      </div>
    </div>
  );
}

/* =========================================================
   MENU COLUMN
========================================================= */

function MenuColumn({
  column,
}: {
  column: {
    heading?: string;
    items: string[];
  };
}) {
  if (!column.heading) return null;

  return (
    <div className="mb-6">
      <h3 className="mb-3 text-[15px] font-normal tracking-[0.18em] text-[#1e2a22]">
        {column.heading}
      </h3>

      {column.items.length > 0 && (
        <div className="flex flex-col gap-2.25">
          {column.items.map((item) => (
            <a
              href="#"
              key={item}
              className="group flex items-center text-[13px] text-[#1e2a22]/80 transition-colors hover:text-[#1e2a22]">
              {item}

              <ChevronRight
                size={13}
                className="ml-1 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   PROMO CARD
========================================================= */

function PromoCard({ promo }: { promo: NonNullable<MenuItem["promo"]> }) {
  return (
    <div>
      <div className="aspect-4/3 overflow-hidden rounded-lg">
        <img
          src={promo.image}
          alt={promo.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      <h3 className="mt-6 font-serif text-[20px] text-[#1e2a22]">
        {promo.title}
      </h3>

      <p className="mt-1 max-w-62.5 text-[13px] leading-5 text-[#1e2a22]/70">
        {promo.description}
      </p>

      <div className="mt-6 flex flex-col gap-4">
        {promo.links.map((link) => (
          <a
            href="#"
            key={link}
            className="group flex items-center gap-3 text-[12px] font-medium text-[#1e2a22]">
            {link}

            <ChevronRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MOBILE MEGA MENU
========================================================= */

function MobileMegaMenu({ data }: { data: MenuItem }) {
  return (
    <div className="pb-5 pl-2">
      {data.columns.map((column, index) => (
        <div key={`${column.heading}-${index}`} className="mb-6">
          <h3 className="mb-3 text-[13px] tracking-[0.15em] text-[#1e2a22]">
            {column.heading}
          </h3>

          {column.items.length > 0 && (
            <div className="flex flex-col gap-3">
              {column.items.map((item) => (
                <a
                  href="#"
                  key={item}
                  className="text-[14px] text-[#1e2a22]/70 hover:text-[#1e2a22] transition-colors">
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}

      {data.promo && (
        <div className="mt-6">
          <img
            src={data.promo.image}
            alt={data.promo.title}
            className="aspect-4/3 w-full rounded-lg object-cover"
          />

          <h3 className="mt-4 font-serif text-xl text-[#1e2a22]">
            {data.promo.title}
          </h3>

          <p className="mt-1 text-sm leading-5 text-[#1e2a22]/70">
            {data.promo.description}
          </p>
        </div>
      )}
    </div>
  );
}
