"use client";

import { useState, useEffect } from "react";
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
} from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount] = useState(3);
  const currentUser = true; // Change based on your auth state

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

              {/* Orders or Login */}
              {currentUser ? (
                <Link
                  href="/orders"
                  className="group flex items-center space-x-2 text-gray-700 hover:text-red-500 font-medium transition-colors"
                >
                  <Package className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Orders</span>
                </Link>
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
              <Link
                href="/cart"
                className="group relative flex items-center space-x-2 text-gray-700 hover:text-red-500 transition-colors"
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="font-medium">Cart</span>
              </Link>
            </div>

            {/* Mobile Cart Icon Only */}
            <Link href="/cart" className="lg:hidden relative p-2">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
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

            <Link
              href="/working-hours"
              className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Clock className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium">Working Hours</span>
            </Link>

            <Link
              href="/contact"
              className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium">Contact</span>
            </Link>

            {currentUser ? (
              <Link
                href="/orders"
                className="flex items-center space-x-4 text-white hover:bg-white/10 px-4 py-4 rounded-lg transition-all group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Package className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-lg font-medium">Orders</span>
              </Link>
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
              <span className="text-lg font-medium">Cart ({cartCount})</span>
            </Link>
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
