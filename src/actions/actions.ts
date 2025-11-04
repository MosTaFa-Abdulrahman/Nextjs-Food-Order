import { makeRequest } from "@/requestMethod";

// Get All Categories
export const getAllCategories = async () => {
  const { data } = await makeRequest.get("categories");

  if (!data) throw new Error("Error Get All Categories 😥");

  return data;
};

// Get All Products For Category
export const getAllProductsForCategory = async (category?: string) => {
  const url = category ? `products?cat=${category}` : "products";
  const { data } = await makeRequest.get(url);

  if (!data) throw new Error("Error Get All Products 😥");

  return data;
};

// Get Single Product
export const getSingleProduct = async (id: string) => {
  const { data } = await makeRequest.get(`products/${id}`);

  if (!data) throw new Error("Error Get All Product 😥");

  return data;
};
