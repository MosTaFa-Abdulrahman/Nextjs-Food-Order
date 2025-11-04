import prisma from "@/lib/prisma-client";
import { requireAdmin } from "@/lib/session";
import { NextResponse } from "next/server";

// Get All For Admin
export const GET = async () => {
  try {
    // 🧠 Check admin authentication
    await requireAdmin();

    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching Products:", error);

    // 🧱 Custom error handling for better feedback
    if (error.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (error.message === "Forbidden: Admin access required") {
      return NextResponse.json(
        { error: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: "Failed to fetch Products" },
      { status: 500 }
    );
  }
};
