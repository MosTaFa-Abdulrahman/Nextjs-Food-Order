"use client";

import { useEffect, useState } from "react";

// Icons
import { ShoppingCart, Plus, Minus, Check } from "lucide-react";

// Zustand
import { useCartStore } from "@/store/store";
import toast from "react-hot-toast";

// Types
import { ProductType } from "@/types/types";
type Props = {
  price: number;
  id: string;
  product: ProductType;
  options?: { title: string; additionalPrice: number }[];
};

function Price({ price, product, options }: Props) {
  const [total, setTotal] = useState(price);
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);

  // Zustand
  const { addToCart } = useCartStore();
  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    // Ensure price is a valid number
    const basePrice = Number(price) || 0;

    // Calculate additional price safely
    const additionalPrice =
      options &&
      options[selected] &&
      typeof options[selected].additionalPrice === "number"
        ? Number(options[selected].additionalPrice)
        : 0;

    const calculatedTotal = quantity * (basePrice + additionalPrice);

    // Only update if it's a valid number
    if (!isNaN(calculatedTotal)) {
      setTotal(calculatedTotal);
    }
  }, [quantity, selected, options, price]);

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => (prev < 9 ? prev + 1 : 9));
  };

  // Handle Add
  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      img: product.image,
      price: total,
      ...(product.options?.length && {
        optionTitle: product.options[selected].title,
      }),
      quantity: quantity,
    });

    toast.success("Added Success 🤘");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Price Display */}
      <div className="flex items-baseline gap-2">
        <h2 className="text-4xl font-bold text-gray-900">
          $
          {typeof total === "number" && !isNaN(total)
            ? total.toFixed(2)
            : "0.00"}
        </h2>
        {options && options[selected]?.additionalPrice > 0 && (
          <span className="text-sm text-gray-500">
            (${Number(price).toFixed(2)} + $
            {Number(options[selected].additionalPrice).toFixed(2)}) × {quantity}
          </span>
        )}
      </div>

      {/* Options Container */}
      {options && options.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Select Size
          </h3>
          <div className="flex flex-wrap gap-3">
            {options.map((option, index) => (
              <button
                key={option.title}
                className={`relative min-w-[6rem] px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                  selected === index
                    ? "bg-red-500 text-white shadow-lg ring-2 ring-red-500 ring-offset-2"
                    : "bg-white text-red-500 ring-2 ring-red-200 hover:ring-red-400"
                }`}
                onClick={() => setSelected(index)}
              >
                <span className="flex items-center justify-center gap-2">
                  {option.title}
                  {selected === index && <Check className="w-4 h-4" />}
                </span>
                {option.additionalPrice > 0 && (
                  <span className="block text-xs mt-1 opacity-90">
                    +${Number(option.additionalPrice).toFixed(2)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity and Add Button Container */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        {/* Quantity Selector */}
        <div className="flex items-center justify-between bg-white rounded-lg ring-2 ring-red-500 px-4 py-3 min-w-[200px]">
          <span
            className="font-semibold text-gray-700"
            style={{ marginRight: "5px" }}
          >
            Quantity
          </span>
          <div className="flex gap-4 items-center">
            <button
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-500 hover:bg-red-500 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-lg w-8 text-center">
              {quantity}
            </span>
            <button
              onClick={handleIncrease}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-500 hover:bg-red-500 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={quantity >= 9}
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          className="flex-1 sm:min-w-[240px] flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-8 rounded-lg ring-2 ring-red-500 hover:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl uppercase tracking-wide cursor-pointer"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}

export default Price;
