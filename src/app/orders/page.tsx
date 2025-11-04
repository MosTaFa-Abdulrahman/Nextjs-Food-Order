import { redirect } from "next/navigation";

// Components
import OrdersTable from "@/components/orders/OrdersTable";

//  Sessions
import prisma from "@/lib/prisma-client";
import { getCurrentUser } from "@/lib/session";

type OrderStatus = "PENDING" | "ON_THE_WAY" | "DELIVERED" | "CANCELLED";

interface SerializedOrder {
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

async function Orders() {
  // Get authenticated user
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?callbackUrl=/orders");
  }

  // Fetch orders based on user role
  const rawOrders = await prisma.order.findMany({
    where: user.isAdmin ? {} : { userEmail: user.email },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Serialize orders - convert Decimal to number and Date to string
  const orders: SerializedOrder[] = rawOrders.map((order) => ({
    id: order.id,
    createdAt: order.createdAt.toISOString(),
    price: Number(order.price), // Convert Decimal to number
    products: order.products,
    status: (order.status || "PENDING") as OrderStatus, // Ensure valid status
    userEmail: order.userEmail,
    user: order.user,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {user.isAdmin ? "All Orders" : "My Orders"}
              </h1>
              <p className="text-gray-600">
                {user.isAdmin
                  ? "Manage all customer orders"
                  : "Track your order history and status"}
              </p>
            </div>
            <div className="bg-white rounded-2xl px-6 py-3 shadow-lg border-2 border-orange-200">
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-3xl font-bold text-orange-600">
                {orders.length}
              </p>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <OrdersTable orders={orders} isAdmin={user.isAdmin} />
      </div>
    </div>
  );
}

export default Orders;
