import { ArrowRight, Truck, Trash } from "lucide-react";
import Image from "next/image";

function Cart() {
  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex flex-col text-red-500 lg:flex-row">
      {/* PRODUCTS CONTAINER */}
      <div className="h-1/2 p-4 flex flex-col justify-center overflow-y-auto lg:h-full lg:w-2/3 2xl:w-1/2 lg:px-20 xl:px-40">
        {/* Section Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600">3 items in your cart</p>
        </div>

        {/* SINGLE ITEM */}
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80"
              alt="Margherita Pizza"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 mx-4">
            <h2 className="uppercase text-lg font-bold text-gray-900">
              Margherita Pizza
            </h2>
            <span className="text-sm text-gray-600">Large</span>
          </div>
          <div className="text-right">
            <h3 className="font-bold text-xl text-gray-900">$25.98</h3>
            <p className="text-xs text-gray-500">$12.99 × 2</p>
          </div>
          <button className="ml-4 p-2 hover:bg-red-100 rounded-full transition-colors">
            <Trash className="w-5 h-5 cursor-pointer" />
          </button>
        </div>

        {/* SINGLE ITEM */}
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80"
              alt="Beef Burger"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 mx-4">
            <h2 className="uppercase text-lg font-bold text-gray-900">
              Beef Burger
            </h2>
            <span className="text-sm text-gray-600">Double</span>
          </div>
          <div className="text-right">
            <h3 className="font-bold text-xl text-gray-900">$13.99</h3>
            <p className="text-xs text-gray-500">$13.99 × 1</p>
          </div>
          <button className="ml-4 p-2 hover:bg-red-100 rounded-full transition-colors">
            <Trash className="w-5 h-5 cursor-pointer" />
          </button>
        </div>

        {/* SINGLE ITEM */}
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80"
              alt="Pasta Carbonara"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 mx-4">
            <h2 className="uppercase text-lg font-bold text-gray-900">
              Pasta Carbonara
            </h2>
            <span className="text-sm text-gray-600">Large</span>
          </div>
          <div className="text-right">
            <h3 className="font-bold text-xl text-gray-900">$17.99</h3>
            <p className="text-xs text-gray-500">$17.99 × 1</p>
          </div>
          <button className="ml-4 p-2 hover:bg-red-100 rounded-full transition-colors">
            <Trash className="w-5 h-5 cursor-pointer" />
          </button>
        </div>

        {/* Continue Shopping Link */}
        <div className="mt-4">
          <a
            href="/menus"
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-600 font-semibold transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            <span>Continue Shopping</span>
          </a>
        </div>
      </div>

      {/* PAYMENT CONTAINER */}
      <div className="h-1/2 p-4 bg-gradient-to-br from-red-50 to-orange-50 flex flex-col gap-4 justify-center lg:h-full lg:w-1/3 2xl:w-1/2 lg:px-20 xl:px-40 2xl:text-xl 2xl:gap-6">
        {/* Order Summary Header */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Order Summary</h2>
        </div>

        {/* Price Breakdown */}
        <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
          <div className="flex justify-between text-gray-700">
            <span>Subtotal (3 items)</span>
            <span className="font-semibold">$57.96</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Service Cost</span>
            <span className="font-semibold">$0.00</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span className="text-gray-700">Delivery Cost</span>
            </div>
            <span className="text-green-500 font-bold">FREE!</span>
          </div>
          <hr className="my-4 border-gray-200" />
          <div className="flex justify-between items-center">
            <span className="text-gray-900 font-semibold">
              TOTAL (INCL. VAT)
            </span>
            <span className="text-2xl font-bold text-gray-900">$57.96</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 w-full flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer">
          <span>Checkout</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mt-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span>Secure Checkout</span>
        </div>
      </div>
    </div>
  );
}

export default Cart;
