"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// Icons
import { Clock, ShoppingCart, Flame, Sparkles, ArrowRight } from "lucide-react";

export default function Offer() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    hours: 9,
    minutes: 7,
    seconds: 56,
  });

  // Only run timer on client side to Solve -> ((Hydration Problem 🤞))
  useEffect(() => {
    setMounted(true);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!mounted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mounted]);

  const formatTime = (num: number) => String(num).padStart(2, "0");

  return (
    <section className="relative bg-black text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-red-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-orange-500 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Particles - Only render on client */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-red-500/20 border border-red-500 text-red-500 px-4 py-2 rounded-full backdrop-blur-sm">
              <Flame className="w-5 h-5 animate-pulse" />
              <span className="font-bold text-sm">LIMITED TIME OFFER</span>
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>

            {/* Title */}
            <div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                Delicious Burger
                <br />
                <span className="text-yellow-400">& French Fry</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto lg:mx-0">
              Progressively simplify effective e-toilers and process-centric
              methods of empowerment. Quickly pontificate parallel.
            </p>

            {/* Countdown Timer */}
            <div className="flex items-center justify-center lg:justify-start space-x-4">
              <Clock className="w-6 h-6 text-yellow-400 animate-pulse" />
              <div className="flex items-center space-x-2 md:space-x-3">
                {/* Hours */}
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black px-4 py-3 md:px-6 md:py-4 rounded-lg shadow-lg">
                  <span className="text-3xl md:text-4xl font-bold">
                    {formatTime(timeLeft.hours)}
                  </span>
                </div>
                <span className="text-2xl md:text-3xl font-bold text-yellow-400">
                  :
                </span>

                {/* Minutes */}
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black px-4 py-3 md:px-6 md:py-4 rounded-lg shadow-lg">
                  <span className="text-3xl md:text-4xl font-bold">
                    {formatTime(timeLeft.minutes)}
                  </span>
                </div>
                <span className="text-2xl md:text-3xl font-bold text-yellow-400">
                  :
                </span>

                {/* Seconds */}
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black px-4 py-3 md:px-6 md:py-4 rounded-lg shadow-lg animate-pulse">
                  <span className="text-3xl md:text-4xl font-bold">
                    {formatTime(timeLeft.seconds)}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Button */}
            <div>
              <Link
                href="/menus"
                className="group inline-flex items-center space-x-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-red-500/50 transition-all transform hover:scale-105"
              >
                <ShoppingCart className="w-5 h-5 group-hover:animate-bounce" />
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-300">Fresh Ingredients</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-300">Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-300">Best Quality</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            {/* Glow Effect Behind Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/30 to-orange-500/30 blur-3xl rounded-full"></div>

            {/* Main Image */}
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
              <Image
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"
                alt="Delicious Burger & French Fry"
                width={600}
                height={600}
                className="w-full h-auto drop-shadow-2xl"
                priority
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full shadow-2xl animate-bounce">
              <div className="text-center">
                <p className="text-xs font-semibold">SAVE UP TO</p>
                <p className="text-2xl font-bold">30%</p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-red-500/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute top-1/4 -right-8 w-16 h-16 bg-yellow-500/20 rounded-full blur-xl animate-pulse delay-500"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  );
}
