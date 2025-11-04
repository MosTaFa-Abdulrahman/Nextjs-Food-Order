"use client";

import { useState, Fragment } from "react";
import Image from "next/image";

// Icons
import {
  Package,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  ChevronDown,
  Trash2,
  User,
  AlertCircle,
} from "lucide-react";

import { makeRequest } from "@/requestMethod";
import toast from "react-hot-toast";

type OrderStatus = "PENDING" | "ON_THE_WAY" | "DELIVERED" | "CANCELLED";

interface Order {
  id: string;
  createdAt: string;
  price: number;
  products: any[];
  status: OrderStatus;
  userEmail: string;
  user: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
  };
}

interface OrdersTableProps {
  orders: Order[];
  isAdmin: boolean;
}

const statusConfig = {
  PENDING: {
    label: "Pending",
    icon: Clock,
    color: "bg-yellow-100 text-yellow-800 border-yellow-300",
    dotColor: "bg-yellow-500",
  },
  ON_THE_WAY: {
    label: "On the Way",
    icon: Truck,
    color: "bg-purple-100 text-purple-800 border-purple-300",
    dotColor: "bg-purple-500",
  },
  DELIVERED: {
    label: "Delivered",
    icon: CheckCircle,
    color: "bg-green-100 text-green-800 border-green-300",
    dotColor: "bg-green-500",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: XCircle,
    color: "bg-red-100 text-red-800 border-red-300",
    dotColor: "bg-red-500",
  },
} as const;

export default function OrdersTable({
  orders: initialOrders,
  isAdmin,
}: OrdersTableProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);
  const [deletingOrder, setDeletingOrder] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStatusUpdate = async (
    orderId: string,
    newStatus: OrderStatus
  ) => {
    const previousOrders = [...orders];
    setUpdatingOrder(orderId);
    setError(null);

    // Optimistically update UI
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );

    try {
      await makeRequest.patch("/orders", {
        orderId,
        status: newStatus,
      });
      toast.success("Updated Success ✅");
    } catch (err: any) {
      console.error("Error updating order:", err);

      // Revert on error
      setOrders(previousOrders);

      const errorMessage =
        err.response?.data?.error || "Failed to update order status";
      setError(errorMessage);
      toast.error(errorMessage);

      // Clear error after 5 seconds
      setTimeout(() => setError(null), 5000);
    } finally {
      setUpdatingOrder(null);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (
      !confirm(
        "Are you sure you want to delete this order? This action cannot be undone."
      )
    ) {
      return;
    }

    const previousOrders = [...orders];
    setDeletingOrder(orderId);
    setError(null);

    // Optimistically remove from UI
    setOrders((prev) => prev.filter((order) => order.id !== orderId));

    try {
      await makeRequest.delete(`/orders?id=${orderId}`);
      toast.success("Deleted Success ✔");
    } catch (err: any) {
      console.error("Error deleting order:", err);

      // Revert on error
      setOrders(previousOrders);

      const errorMessage =
        err.response?.data?.error || "Failed to delete order";
      setError(errorMessage);

      toast.error(errorMessage);

      // Clear error after 5 seconds
      setTimeout(() => setError(null), 5000);
    } finally {
      setDeletingOrder(null);
    }
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
        <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No Orders Yet</h3>
        <p className="text-gray-600">
          {isAdmin
            ? "No orders have been placed yet."
            : "You haven't placed any orders yet. Start shopping!"}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Error Alert */}
      {error && (
        <div className="mb-4 bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-red-900 mb-1">Error</h4>
            <p className="text-sm text-red-700">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-red-400 hover:text-red-600 transition-colors"
          >
            <XCircle className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-orange-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Order ID
                </th>
                {isAdmin && (
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Customer
                  </th>
                )}
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Items
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Status
                </th>
                {isAdmin && (
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => {
                // Ensure status exists in config, fallback to PENDING
                const validStatus = (
                  statusConfig[order.status as keyof typeof statusConfig]
                    ? order.status
                    : "PENDING"
                ) as OrderStatus;
                const StatusIcon = statusConfig[validStatus].icon;
                const isExpanded = expandedOrder === order.id;
                const isBeingDeleted = deletingOrder === order.id;

                return (
                  <Fragment key={order.id}>
                    <tr
                      className={`hover:bg-orange-50 transition-colors cursor-pointer ${
                        isBeingDeleted ? "opacity-50" : ""
                      }`}
                      onClick={() =>
                        setExpandedOrder(isExpanded ? null : order.id)
                      }
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-gray-600">
                            #{order.id.slice(0, 8)}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      </td>

                      {isAdmin && (
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {order.user.image ? (
                              <Image
                                src={order.user.image}
                                alt={order.user.name || "User"}
                                width={32}
                                height={32}
                                className="rounded-full"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                                <User className="w-4 h-4 text-orange-600" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-gray-900">
                                {order.user.name || "Unknown"}
                              </p>
                              <p className="text-xs text-gray-500">
                                {order.user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                      )}

                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-900">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                          <Package className="w-3 h-3" />
                          {order.products.length}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <p className="text-lg font-bold text-gray-900">
                          ${Number(order.price).toFixed(2)}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border-2 ${statusConfig[validStatus].color}`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${statusConfig[validStatus].dotColor} animate-pulse`}
                          />
                          <StatusIcon className="w-4 h-4" />
                          {statusConfig[validStatus].label}
                        </span>
                      </td>

                      {isAdmin && (
                        <td
                          className="px-6 py-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center gap-2">
                            <select
                              value={validStatus}
                              onChange={(e) =>
                                handleStatusUpdate(
                                  order.id,
                                  e.target.value as OrderStatus
                                )
                              }
                              disabled={
                                updatingOrder === order.id || isBeingDeleted
                              }
                              className="px-3 py-2 border-2 border-gray-300 rounded-xl text-sm font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {Object.entries(statusConfig).map(
                                ([key, config]) => (
                                  <option key={key} value={key}>
                                    {config.label}
                                  </option>
                                )
                              )}
                            </select>
                            <button
                              onClick={() => handleDeleteOrder(order.id)}
                              disabled={isBeingDeleted}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              title="Delete Order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>

                    {/* Expanded Order Details */}
                    {isExpanded && (
                      <tr>
                        <td
                          colSpan={isAdmin ? 7 : 6}
                          className="px-6 py-4 bg-gray-50"
                        >
                          <div className="space-y-3">
                            <h4 className="font-semibold text-gray-900 mb-3">
                              Order Items:
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {order.products.map(
                                (product: any, index: number) => (
                                  <div
                                    key={index}
                                    className="flex items-center gap-4 bg-white rounded-xl p-4 border-2 border-gray-200"
                                  >
                                    {product.img && (
                                      <Image
                                        src={product.img}
                                        alt={product.title}
                                        width={60}
                                        height={60}
                                        className="rounded-lg object-cover"
                                      />
                                    )}
                                    <div className="flex-1">
                                      <p className="font-semibold text-gray-900">
                                        {product.title}
                                      </p>
                                      <p className="text-sm text-gray-600">
                                        Quantity: {product.quantity}
                                      </p>
                                      <p className="text-sm font-bold text-orange-600">
                                        ${Number(product.price).toFixed(2)}
                                      </p>
                                    </div>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
