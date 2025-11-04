import prisma from "@/lib/prisma-client";
import { requireAdmin } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

// Get Single Product
export const GET = async (
  req: NextRequest,
  { params }: { params: { id: string } }
) => {
  const { id } = params;

  try {
    const product = await prisma.product.findUnique({
      where: {
        id: id,
      },
    });

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    console.error("Error fetching Product:", error);
    return NextResponse.json(
      { error: "Failed to fetch Product" },
      { status: 500 }
    );
  }
};

// Update Product (Admin Only)
export const PUT = async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  try {
    // Check if user is admin
    await requireAdmin();

    const { id } = await params;
    const body = await req.json();
    const { title, description, image, price, catSlug, isFeatured, options } =
      body;

    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Update product
    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(image !== undefined && { image }),
        ...(price && { price }),
        ...(catSlug && { catSlug }),
        ...(isFeatured !== undefined && { isFeatured }),
        ...(options && { options }),
      },
    });

    return NextResponse.json(product, { status: 200 });
  } catch (error: any) {
    console.error("Error updating product:", error);

    if (
      error.message === "Unauthorized" ||
      error.message === "Forbidden: Admin access required"
    ) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
};

// Delete Product (Admin Only)
export const DELETE = async (
  req: Request,
  { params }: { params: { id: string } }
) => {
  try {
    // Check if user is admin
    await requireAdmin();

    const { id } = await params;

    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Delete product
    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Product deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error deleting product:", error);

    if (
      error.message === "Unauthorized" ||
      error.message === "Forbidden: Admin access required"
    ) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
};
