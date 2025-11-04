import { NextResponse } from "next/server";
import prisma from "@/lib/prisma-client";
import { requireAdmin } from "@/lib/session";

// Get All For Specific ((Category-Slug))
export const GET = async (req: Request) => {
  try {
    const { searchParams } = new URL(req.url);
    const cat = searchParams.get("cat");

    const products = await prisma.product.findMany({
      where: {
        ...(cat ? { catSlug: cat } : { isFeatured: true }),
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("Error fetching Products:", error);
    return NextResponse.json(
      { error: "Failed to fetch Products" },
      { status: 500 }
    );
  }
};

// Create New Product (Admin Only)
export const POST = async (req: Request) => {
  try {
    // Check if user is admin
    await requireAdmin();

    const body = await req.json();
    const { title, description, image, price, catSlug, isFeatured, options } =
      body;

    // Validate required fields
    if (!title || !description || !price || !catSlug) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create product
    const product = await prisma.product.create({
      data: {
        title,
        description,
        image,
        price,
        catSlug,
        isFeatured: isFeatured || false,
        options: options || [],
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error("Error creating product:", error);

    if (
      error.message === "Unauthorized" ||
      error.message === "Forbidden: Admin access required"
    ) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
};
