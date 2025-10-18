export const Slider_Images = [
  {
    id: 1,
    title: "Delicious Pizza",
    subtitle: "Fresh from the oven",
    description: "Experience the best pizza in town with our special recipes",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    bgColor: "bg-gradient-to-r from-red-500 to-orange-500",
  },
  {
    id: 2,
    title: "Tasty Burgers",
    subtitle: "100% Beef",
    description: "Juicy burgers made with premium ingredients",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    bgColor: "bg-gradient-to-r from-orange-500 to-yellow-500",
  },
  {
    id: 3,
    title: "Fresh Salads",
    subtitle: "Healthy & Delicious",
    description: "Fresh vegetables and the finest ingredients",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    bgColor: "bg-gradient-to-r from-green-500 to-teal-500",
  },
];

// Featured-Products -> ((Home.tsx & Category.tsx Page 😉)
type Product = {
  id: number;
  title: string;
  description?: string;
  image?: string;
  price: number;
  options?: { title: string; additionalPrice: number }[];
};
type Products = Product[];
export const Featured_Products: Products = [
  {
    id: 1,
    title: "Margherita Pizza",
    description:
      "Classic Italian pizza with fresh mozzarella, tomatoes, and basil",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
    options: [
      { title: "Small", additionalPrice: 0 },
      { title: "Medium", additionalPrice: 3 },
      { title: "Large", additionalPrice: 6 },
    ],
  },
  {
    id: 2,
    title: "Beef Burger",
    description:
      "Juicy beef patty with cheese, lettuce, tomato, and special sauce",
    price: 9.99,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    options: [
      { title: "Single", additionalPrice: 0 },
      { title: "Double", additionalPrice: 4 },
      { title: "Triple", additionalPrice: 7 },
    ],
  },
  {
    id: 3,
    title: "Caesar Salad",
    description:
      "Fresh romaine lettuce, parmesan cheese, croutons with Caesar dressing",
    price: 7.99,
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 3 },
    ],
  },
  {
    id: 4,
    title: "Spicy Chicken Wings",
    description:
      "Crispy chicken wings tossed in our signature spicy buffalo sauce",
    price: 11.99,
    image:
      "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&q=80",
    options: [
      { title: "6 Pieces", additionalPrice: 0 },
      { title: "12 Pieces", additionalPrice: 6 },
      { title: "18 Pieces", additionalPrice: 10 },
    ],
  },
  {
    id: 5,
    title: "Pasta Carbonara",
    description: "Creamy pasta with bacon, parmesan cheese, and black pepper",
    price: 13.99,
    image:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&q=80",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "Large", additionalPrice: 4 },
    ],
  },
  {
    id: 6,
    title: "Grilled Salmon",
    description:
      "Fresh Atlantic salmon grilled to perfection with lemon butter",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "With Side Salad", additionalPrice: 3 },
      { title: "With Rice & Salad", additionalPrice: 5 },
    ],
  },
  {
    id: 7,
    title: "Grilled Salmon",
    description:
      "Fresh Atlantic salmon grilled to perfection with lemon butter",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R3JpbGxlZCUyMFNhbG1vbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
    options: [
      { title: "Regular", additionalPrice: 0 },
      { title: "With Side Salad", additionalPrice: 3 },
      { title: "With Rice & Salad", additionalPrice: 5 },
    ],
  },
];
export const Single_Product: Product = {
  id: 7,
  title: "Grilled Salmon",
  description: "Fresh Atlantic salmon grilled to perfection with lemon butter",
  price: 20,
  image:
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R3JpbGxlZCUyMFNhbG1vbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
  options: [
    { title: "Regular", additionalPrice: 0 },
    { title: "With Side Salad", additionalPrice: 3 },
    { title: "With Rice & Salad", additionalPrice: 5 },
  ],
};

// Menus
type MenuCategory = {
  id: number;
  slug: string;
  title: string;
  description?: string;
  image?: string;
};
export const Menu_Categories: MenuCategory[] = [
  {
    id: 1,
    slug: "italian-pastas",
    title: "ITALIAN PASTAS",
    description:
      "Savor the taste of perfection with our exquisite Italian handmade pasta menu.",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
  },
  {
    id: 2,
    slug: "juicy-burgers",
    title: "JUICY BURGERS",
    description:
      "Burger Bliss: Juicy patties, bold flavors, and gourmet toppings galore.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
  },
  {
    id: 3,
    slug: "cheesy-pizzas",
    title: "CHEESY PIZZAS",
    description:
      "Pizza Paradise: Irresistible slices, mouthwatering toppings, and cheesy perfection.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
  },
  {
    id: 4,
    slug: "fresh-salads",
    title: "FRESH SALADS",
    description:
      "Crisp greens, vibrant vegetables, and delicious dressings for a refreshing meal.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
  },
  {
    id: 5,
    slug: "hot-beverages",
    title: "HOT BEVERAGES",
    description:
      "Warm your soul with our premium coffee, tea, and specialty hot drinks.",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
  },
  {
    id: 6,
    slug: "sweet-desserts",
    title: "SWEET DESSERTS",
    description:
      "Indulge in our heavenly desserts, from creamy ice cream to decadent cakes.",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
  },
];
export const Menu_Colors = [
  "from-green-600 to-green-700",
  "from-gray-700 to-gray-800",
  "from-red-600 to-red-700",
  "from-emerald-600 to-emerald-700",
  "from-amber-700 to-amber-800",
  "from-pink-600 to-pink-700",
];
