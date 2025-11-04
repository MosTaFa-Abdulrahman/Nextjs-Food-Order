"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Icons
import {
  Menu,
  X,
  ShoppingCart,
  Phone,
  Package,
  Home,
  UtensilsCrossed,
  Mail,
  Clock,
  LogIn,
  LogOut,
  User,
  ChevronDown,
  ShoppingBasketIcon,
} from "lucide-react";

// Next-Auth
import { useSession, signOut } from "next-auth/react";

// Zustand
import { useCartStore } from "@/store/store";
import Image from "next/image";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount] = useState(3);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Next-Auth
  const { data: session, status } = useSession();
  const currentUser = session?.user;

  // Zustand
  const { totalItems } = useCartStore();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".user-menu")) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* Desktop & Mobile Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-white border-b-4 border-red-500"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left Navigation - Desktop */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link
                href="/"
                className="group flex items-center space-x-2 text-gray-700 hover:text-red-500 font-medium transition-colors"
              >
                <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Home</span>
              </Link>
              <Link
                href="/menus"
                className="group flex items-center space-x-2 text-gray-700 hover:text-red-500 font-medium transition-colors"
              >
                <UtensilsCrossed className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Menu</span>
              </Link>
              <Link
                href="/contact"
                className="group flex items-center space-x-2 text-gray-700 hover:text-red-500 font-medium transition-colors"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Contact</span>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-red-500 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

            {/* Logo - Center */}
            <Link
              href="/"
              className="absolute left-1/2 transform -translate-x-1/2 lg:static lg:transform-none"
            >
              <h1 className="text-3xl lg:text-4xl font-bold text-red-500 tracking-tight hover:scale-105 transition-transform">
                ELBASHA
              </h1>
            </Link>

            {/* Right Navigation - Desktop */}
            <div className="hidden lg:flex items-center space-x-6">
              {/* Phone Button */}
              <a
                href="tel:01150336189"
                className="group flex items-center space-x-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white px-5 py-2.5 rounded-full font-medium hover:from-orange-500 hover:to-orange-600 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
              >
                <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span>01150336189</span>
              </a>

              {/* User Menu or Login */}
              {currentUser ? (
                <div className="relative user-menu">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="group flex items-center space-x-2 text-gray-700 hover:text-red-500 font-medium transition-colors"
                  >
                    {currentUser.image ? (
                      <img
                        src={currentUser.image}
                        alt={currentUser.name || "User"}
                        className="w-8 h-8 rounded-full border-2 border-gray-300 group-hover:border-red-500 transition-colors"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                        {currentUser.name?.charAt(0) ||
                          currentUser.email?.charAt(0) ||
                          "U"}
                      </div>
                    )}
                    <span>{currentUser.name || "Account"}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        userMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">
                          {currentUser.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {currentUser.email}
                        </p>
                      </div>

                      <Link
                        href="/orders"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Package className="w-4 h-4" />
                        <span>Orders</span>
                      </Link>
                      {currentUser.isAdmin && (
                        <Link
                          href="/products"
                          className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <ShoppingBasketIcon className="w-4 h-4" />
                          <span>Products</span>
                        </Link>
                      )}

                      <Link
                        href="/profile"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        <span>Profile</span>
                      </Link>

                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors w-full"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="group flex items-center space-x-2 text-gray-700 hover:text-red-500 font-medium transition-colors"
                >
                  <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Login</span>
                </Link>
              )}

              {/* Cart */}
              {currentUser && (
                <Link
                  href="/cart"
                  className="group relative flex items-center space-x-2 text-gray-700 hover:text-red-500 transition-colors"
                >
                  <div className="relative">
                    <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    {totalItems > 0 ? (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                        {totalItems}
                      </span>
                    ) : (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                        0
                      </span>
                    )}
                  </div>
                  <span className="font-medium">Cart</span>
                </Link>
              )}
            </div>

            {/* Mobile Cart Icon Only */}
            {currentUser && (
              <Link href="/cart" className="lg:hidden relative p-2">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-20"></div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-80 bg-gradient-to-br from-red-500 to-red-600 z-50 lg:hidden transform transition-transform duration-300 ease-out ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/20">
            <h2 className="text-2xl font-bold text-white">ELBASHA</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User Info Section - Mobile */}
          {currentUser && (
            <div className="px-6 py-4 border-b border-white/20 bg-white/10">
              <div className="flex items-center space-x-3">
                {currentUser.image ? (
                  <img
                    src={currentUser.image}
                    alt={currentUser.name || "User"}
                    className="w-12 h-12 rounded-full border-2 border-white"
                  />
                ) : (
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-red-500 font-bold text-lg">
                    {currentUser.name?.charAt(0) ||
                      currentUser.email?.charAt(0) ||
                      "U"}
                  </div>
                )}
                <div>
                  <p className="text-white font-semibold">
                    {currentUser.name || "User"}
                  </p>
                  <p className="text-white/80 text-sm truncate">
                    {currentUser.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Menu Content */}
          <nav className="flex-1 px-6 py-8 space-y-2 overflow-y-auto">
            <Link
              href="/"
              className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium">Home</span>
            </Link>

            <Link
              href="/menus"
              className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <UtensilsCrossed className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium">Menu</span>
            </Link>

            {currentUser?.isAdmin && (
              <Link
                href="/products"
                className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShoppingBasketIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Products</span>
              </Link>
            )}

            {currentUser ? (
              <>
                <Link
                  href="/orders"
                  className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Package className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium">Orders</span>
                </Link>

                <Link
                  href="/profile"
                  className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium">Profile</span>
                </Link>

                <Link
                  href="/cart"
                  className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="relative">
                    <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-white text-red-500 text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </div>
                  <span className="text-lg font-medium">
                    Cart ({cartCount})
                  </span>
                </Link>

                <div className="pt-4 mt-4 border-t border-white/20">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group w-full"
                  >
                    <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="text-lg font-medium">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <LogIn className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Login</span>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Footer */}
          <div className="px-6 py-6 border-t border-white/20">
            <a
              href="tel:01150336189"
              className="flex items-center justify-center space-x-3 bg-white text-red-500 px-6 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              <span>01150336189</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
