"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Save, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { makeRequest } from "@/requestMethod";

type Option = {
  title: string;
  additionalPrice: number;
};

type Product = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  price: number;
  catSlug: string;
  isFeatured: boolean;
  options: Option[];
};

type Category = {
  id: string;
  slug: string;
  title: string;
};

type FormData = {
  title: string;
  description: string;
  image: string;
  price: string;
  catSlug: string;
  isFeatured: boolean;
  options: Option[];
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    image: "",
    price: "",
    catSlug: "",
    isFeatured: false,
    options: [],
  });

  // Fetch products and categories
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const { data: productsData } = await makeRequest.get("products/all");
      const { data: categoriesData } = await makeRequest.get("categories");

      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to fetch data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Open modal for adding new product
  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      title: "",
      description: "",
      image: "",
      price: "",
      catSlug: categories[0]?.slug || "",
      isFeatured: false,
      options: [],
    });
    setIsModalOpen(true);
  };

  // Open modal for editing product
  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      image: product.image || "",
      price: product.price.toString(),
      catSlug: product.catSlug,
      isFeatured: product.isFeatured,
      options: product.options || [],
    });
    setIsModalOpen(true);
  };

  // Delete product
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      await makeRequest.delete(`products/${id}`);

      setProducts(products.filter((p) => p.id !== id));
      toast.success("Product deleted successfully!");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to delete product");
      console.error(error);
    }
  };

  // Submit form (add or update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
      };

      let savedProduct;

      if (editingProduct) {
        // Update existing product
        const { data } = await makeRequest.put(
          `products/${editingProduct.id}`,
          payload
        );
        savedProduct = data;
        setProducts(
          products.map((p) => (p.id === savedProduct.id ? savedProduct : p))
        );
        toast.success("Product updated successfully!");
      } else {
        // Create new product
        const { data } = await makeRequest.post("products", payload);
        savedProduct = data;
        setProducts([...products, savedProduct]);
        toast.success("Product added successfully!");
      }

      setIsModalOpen(false);
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to save product");
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  // Add option
  const addOption = () => {
    setFormData({
      ...formData,
      options: [...formData.options, { title: "", additionalPrice: 0 }],
    });
  };

  // Remove option
  const removeOption = (index: number) => {
    setFormData({
      ...formData,
      options: formData.options.filter((_, i) => i !== index),
    });
  };

  // Update option
  const updateOption = (
    index: number,
    field: "title" | "additionalPrice",
    value: string | number
  ) => {
    const updatedOptions = [...formData.options];
    updatedOptions[index] = {
      ...updatedOptions[index],
      [field]:
        field === "additionalPrice" ? parseFloat(value as string) || 0 : value,
    };
    setFormData({ ...formData, options: updatedOptions });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-red-500 mx-auto mb-4" />
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Products Management
            </h1>
            <p className="text-gray-600 mt-1">
              {products.length} products total
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No products found. Add your first product!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all transform hover:scale-[1.02]"
              >
                <div className="relative h-48 bg-gray-200">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                  {product.isFeatured && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                      Featured
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl font-bold text-red-500">
                      ${Number(product.price).toFixed(2)}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                      {product.catSlug}
                    </span>
                  </div>
                  {product.options && product.options.length > 0 && (
                    <div className="mb-3 pb-3 border-b border-gray-100">
                      <p className="text-xs text-gray-500 font-semibold mb-2">
                        Options:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {product.options.map((opt, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium"
                          >
                            {opt.title}{" "}
                            {opt.additionalPrice > 0 &&
                              `(+$${opt.additionalPrice})`}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center justify-center bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center rounded-t-2xl">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="e.g., Margherita Pizza"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Describe your product..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Image URL */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  />
                  {formData.image && (
                    <div className="mt-3 relative h-32 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={formData.image}
                        alt="Preview"
                        fill
                        className="object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Price and Category */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Price ($) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      placeholder="0.00"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.catSlug}
                      onChange={(e) =>
                        setFormData({ ...formData, catSlug: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.slug}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Featured */}
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onChange={(e) =>
                      setFormData({ ...formData, isFeatured: e.target.checked })
                    }
                    className="w-5 h-5 text-red-500 focus:ring-red-500 rounded cursor-pointer"
                  />
                  <label
                    htmlFor="isFeatured"
                    className="text-sm font-semibold text-gray-700 cursor-pointer"
                  >
                    Mark as Featured Product
                  </label>
                </div>

                {/* Options */}
                <div className="border-t pt-5">
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      Product Options (Size, Variants, etc.)
                    </label>
                    <button
                      type="button"
                      onClick={addOption}
                      className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 font-semibold transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Option
                    </button>
                  </div>

                  {formData.options.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">
                      No options added yet
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {formData.options.map((option, index) => (
                        <div
                          key={index}
                          className="flex gap-2 items-start p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex-1">
                            <input
                              type="text"
                              placeholder="Option name (e.g., Small, Medium, Large)"
                              value={option.title}
                              onChange={(e) =>
                                updateOption(index, "title", e.target.value)
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent mb-2"
                            />
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              placeholder="Additional price"
                              value={option.additionalPrice}
                              onChange={(e) =>
                                updateOption(
                                  index,
                                  "additionalPrice",
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeOption(index)}
                            className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors mt-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    disabled={submitting}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {editingProduct ? "Updating..." : "Creating..."}
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        {editingProduct ? "Update Product" : "Create Product"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
