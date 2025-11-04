// ********************** ((Product)) ****************************** //
export type ProductType = {
  id: number;
  title: string;
  description?: string;
  image: string;
  price: number;
  options?: { title: string; additionalPrice: number }[];
};

// ********************** ((Category)) ****************************** //
export type MenuCategoryType = {
  id: number;
  slug: string;
  title: string;
  description?: string;
  image?: string;
};

// ********************** ((Auth)) ****************************** //
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      image: string;
      isAdmin: boolean;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    image: string;
    isAdmin: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    email: string;
    name: string;
    picture: string;
    isAdmin: boolean;
  }
}

// ********************** ((Orders)) ****************************** //
export type OrderStatus = "PENDING" | "ON_THE_WAY" | "DELIVERED" | "CANCELLED";

export interface OrderProduct {
  id: string;
  title: string;
  img: string;
  price: number;
  quantity: number;
  optionTitle: string;
}

export interface OrderUser {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
}

export interface Order {
  id: string;
  createdAt: string;
  price: number;
  products: OrderProduct[];
  status: OrderStatus;
  intent_id: string | null;
  userEmail: string;
  user: OrderUser;
}

// ********************** ((Cart)) ****************************** //
export type CartItemType = {
  id: string;
  title: string;
  img?: string;
  price: number;
  optionTitle?: string;
  quantity: number;
};

export type CartType = {
  products: CartItemType[];
  totalItems: number;
  totalPrice: number;
};

export type ActionTypes = {
  addToCart: (item: CartItemType) => void;
  removeFromCart: (item: CartItemType) => void;
};
