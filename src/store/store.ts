import { create } from "zustand";
import { persist } from "zustand/middleware";

// Type
import { ActionTypes, CartType } from "@/types/types";

const INITIAL_STATE = {
  products: [],
  totalItems: 0,
  totalPrice: 0,
};

export const useCartStore = create(
  persist<CartType & ActionTypes>(
    (set, get) => ({
      products: INITIAL_STATE.products,
      totalItems: INITIAL_STATE.totalItems,
      totalPrice: INITIAL_STATE.totalPrice,

      addToCart(item) {
        const products = get().products;
        // Find product with same id AND same option
        const productInState = products.find(
          (product) =>
            product.id === item.id && product.optionTitle === item.optionTitle
        );

        if (productInState) {
          // Same product with same option exists, update quantity and price
          const updatedProducts = products.map((product) =>
            product.id === productInState.id &&
            product.optionTitle === productInState.optionTitle
              ? {
                  ...product,
                  quantity: item.quantity + product.quantity,
                  price: item.price + product.price,
                }
              : product
          );
          set((state) => ({
            products: updatedProducts,
            totalItems: state.totalItems, // Keep same count
            totalPrice: state.totalPrice + item.price,
          }));
        } else {
          // New product or different option, add as new item
          set((state) => ({
            products: [...state.products, item],
            totalItems: state.totalItems + 1, // Increment by 1
            totalPrice: state.totalPrice + item.price,
          }));
        }
      },

      removeFromCart(item) {
        set((state) => ({
          products: state.products.filter(
            (product) =>
              !(
                product.id === item.id &&
                product.optionTitle === item.optionTitle
              )
          ),
          totalItems: state.totalItems - 1, // Decrement by 1
          totalPrice: state.totalPrice - item.price,
        }));
      },
    }),
    { name: "cart", skipHydration: true }
  )
);
