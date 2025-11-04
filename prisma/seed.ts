// This is Command: npx tsx prisma/seed.ts

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // Get the user first (make sure they exist)
  const userId = "f5a0faa4-0254-46df-9d01-bd6dff4f6818";
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    console.error("❌ User not found! Please make sure the user exists.");
    return;
  }

  console.log(`✅ Found user: ${user.email}`);

  // Clear existing data (optional - comment out if you want to keep existing data)
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  console.log("🗑️  Cleared existing data");

  // Seed Categories
  const categories = [
    {
      slug: "italian-pastas",
      title: "ITALIAN PASTAS",
      description:
        "Savor the taste of perfection with our exquisite Italian handmade pasta menu.",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
    },
    {
      slug: "juicy-burgers",
      title: "JUICY BURGERS",
      description:
        "Burger Bliss: Juicy patties, bold flavors, and gourmet toppings galore.",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    },
    {
      slug: "cheesy-pizzas",
      title: "CHEESY PIZZAS",
      description:
        "Pizza Paradise: Irresistible slices, mouthwatering toppings, and cheesy perfection.",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    },
    {
      slug: "fresh-salads",
      title: "FRESH SALADS",
      description:
        "Crisp greens, vibrant vegetables, and delicious dressings for a refreshing meal.",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    },
    {
      slug: "hot-beverages",
      title: "HOT BEVERAGES",
      description:
        "Warm your soul with our premium coffee, tea, and specialty hot drinks.",
      image:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
    },
    {
      slug: "sweet-desserts",
      title: "SWEET DESSERTS",
      description:
        "Indulge in our heavenly desserts, from creamy ice cream to decadent cakes.",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
    },
  ];

  for (const category of categories) {
    await prisma.category.create({
      data: category,
    });
  }
  console.log("✅ Categories seeded");

  // Seed Products
  const products = [
    {
      title: "Margherita Pizza",
      description:
        "Classic Italian pizza with fresh mozzarella, tomatoes, and basil",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
      isFeatured: true,
      catSlug: "cheesy-pizzas",
      options: [
        { title: "Small", additionalPrice: 0 },
        { title: "Medium", additionalPrice: 3 },
        { title: "Large", additionalPrice: 6 },
      ],
    },
    {
      title: "Beef Burger",
      description:
        "Juicy beef patty with cheese, lettuce, tomato, and special sauce",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
      isFeatured: true,
      catSlug: "juicy-burgers",
      options: [
        { title: "Single", additionalPrice: 0 },
        { title: "Double", additionalPrice: 4 },
        { title: "Triple", additionalPrice: 7 },
      ],
    },
    {
      title: "Caesar Salad",
      description:
        "Fresh romaine lettuce, parmesan cheese, croutons with Caesar dressing",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80",
      isFeatured: true,
      catSlug: "fresh-salads",
      options: [
        { title: "Regular", additionalPrice: 0 },
        { title: "Large", additionalPrice: 3 },
      ],
    },
    {
      title: "Spicy Chicken Wings",
      description:
        "Crispy chicken wings tossed in our signature spicy buffalo sauce",
      price: 11.99,
      image:
        "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&q=80",
      isFeatured: true,
      catSlug: "cheesy-pizzas",
      options: [
        { title: "6 Pieces", additionalPrice: 0 },
        { title: "12 Pieces", additionalPrice: 6 },
        { title: "18 Pieces", additionalPrice: 10 },
      ],
    },
    {
      title: "Pasta Carbonara",
      description: "Creamy pasta with bacon, parmesan cheese, and black pepper",
      price: 13.99,
      image:
        "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80",
      isFeatured: true,
      catSlug: "italian-pastas",
      options: [
        { title: "Regular", additionalPrice: 0 },
        { title: "Large", additionalPrice: 4 },
      ],
    },
    {
      title: "Grilled Salmon",
      description:
        "Fresh Atlantic salmon grilled to perfection with lemon butter",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80",
      isFeatured: true,
      catSlug: "fresh-salads",
      options: [
        { title: "Regular", additionalPrice: 0 },
        { title: "With Side Salad", additionalPrice: 3 },
        { title: "With Rice & Salad", additionalPrice: 5 },
      ],
    },
    {
      title: "Premium Grilled Salmon",
      description:
        "Fresh Atlantic salmon grilled to perfection with lemon butter",
      price: 20,
      image:
        "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R3JpbGxlZCUyMFNhbG1vbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
      isFeatured: false,
      catSlug: "fresh-salads",
      options: [
        { title: "Regular", additionalPrice: 0 },
        { title: "With Side Salad", additionalPrice: 3 },
        { title: "With Rice & Salad", additionalPrice: 5 },
      ],
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }
  console.log("✅ Products seeded");

  // Seed Orders for the user
  const orders = [
    {
      userEmail: user.email!,
      price: 38.97,
      status: "DELIVERED",
      createdAt: new Date("2024-10-15T14:30:00"),
      products: [
        {
          id: "1",
          title: "Margherita Pizza",
          img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
          price: 15.99,
          quantity: 1,
          optionTitle: "Medium",
        },
        {
          id: "2",
          title: "Beef Burger",
          img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
          price: 13.99,
          quantity: 1,
          optionTitle: "Double",
        },
        {
          id: "3",
          title: "Caesar Salad",
          img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80",
          price: 8.99,
          quantity: 1,
          optionTitle: "Large",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 24.98,
      status: "ON_THE_WAY",
      createdAt: new Date("2024-11-01T10:15:00"),
      products: [
        {
          id: "4",
          title: "Pasta Carbonara",
          img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80",
          price: 13.99,
          quantity: 1,
          optionTitle: "Regular",
        },
        {
          id: "5",
          title: "Caesar Salad",
          img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80",
          price: 10.99,
          quantity: 1,
          optionTitle: "Large",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 44.97,
      status: "PREPARING",
      createdAt: new Date("2024-11-03T18:45:00"),
      products: [
        {
          id: "6",
          title: "Grilled Salmon",
          img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80",
          price: 23.99,
          quantity: 1,
          optionTitle: "With Rice & Salad",
        },
        {
          id: "7",
          title: "Spicy Chicken Wings",
          img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&q=80",
          price: 17.99,
          quantity: 1,
          optionTitle: "12 Pieces",
        },
        {
          id: "8",
          title: "Caesar Salad",
          img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80",
          price: 2.99,
          quantity: 1,
          optionTitle: "Regular",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 19.98,
      status: "PENDING",
      createdAt: new Date("2024-11-04T09:20:00"),
      products: [
        {
          id: "9",
          title: "Beef Burger",
          img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
          price: 9.99,
          quantity: 2,
          optionTitle: "Single",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 56.95,
      status: "DELIVERED",
      createdAt: new Date("2024-10-20T16:00:00"),
      products: [
        {
          id: "10",
          title: "Margherita Pizza",
          img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
          price: 18.99,
          quantity: 1,
          optionTitle: "Large",
        },
        {
          id: "11",
          title: "Spicy Chicken Wings",
          img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&q=80",
          price: 17.99,
          quantity: 1,
          optionTitle: "12 Pieces",
        },
        {
          id: "12",
          title: "Premium Grilled Salmon",
          img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80",
          price: 19.97,
          quantity: 1,
          optionTitle: "Regular",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 31.98,
      status: "CANCELLED",
      createdAt: new Date("2024-10-28T12:30:00"),
      products: [
        {
          id: "13",
          title: "Pasta Carbonara",
          img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80",
          price: 17.99,
          quantity: 1,
          optionTitle: "Large",
        },
        {
          id: "14",
          title: "Beef Burger",
          img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
          price: 13.99,
          quantity: 1,
          optionTitle: "Double",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 67.94,
      status: "PREPARING",
      createdAt: new Date("2024-11-04T11:00:00"),
      products: [
        {
          id: "15",
          title: "Grilled Salmon",
          img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80",
          price: 23.99,
          quantity: 2,
          optionTitle: "With Rice & Salad",
        },
        {
          id: "16",
          title: "Caesar Salad",
          img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80",
          price: 10.99,
          quantity: 1,
          optionTitle: "Large",
        },
        {
          id: "17",
          title: "Margherita Pizza",
          img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
          price: 8.97,
          quantity: 1,
          optionTitle: "Small",
        },
      ],
    },
    {
      userEmail: user.email!,
      price: 41.96,
      status: "PENDING",
      createdAt: new Date(),
      products: [
        {
          id: "18",
          title: "Spicy Chicken Wings",
          img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&q=80",
          price: 21.99,
          quantity: 1,
          optionTitle: "18 Pieces",
        },
        {
          id: "19",
          title: "Premium Grilled Salmon",
          img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80",
          price: 19.97,
          quantity: 1,
          optionTitle: "Regular",
        },
      ],
    },
  ];

  for (const order of orders) {
    await prisma.order.create({
      data: order,
    });
  }
  console.log("✅ Orders seeded");

  console.log("🎉 Database seeding completed successfully!");
  console.log(`📊 Summary:`);
  console.log(`   - ${categories.length} Categories`);
  console.log(`   - ${products.length} Products`);
  console.log(`   - ${orders.length} Orders for ${user.email}`);
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
