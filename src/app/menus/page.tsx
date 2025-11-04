import Image from "next/image";
import Link from "next/link";

// Icons
import { UtensilsCrossed, ChefHat, ArrowRight, Sparkles } from "lucide-react";

// Dummy-Data
import { Menu_Colors as colors } from "../../dummyData";

// Actions && Types
import { getAllCategories } from "@/actions/actions";
import { MenuCategoryType } from "@/types/types";

async function Menus() {
  const menuCategories: MenuCategoryType = await getAllCategories();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-500 to-orange-500 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <ChefHat className="w-5 h-5" />
              <span className="font-semibold">Explore Our Menu</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              Our Food <span className="text-yellow-300">Menu</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Discover a world of flavors with our carefully crafted dishes,
              made with love and the finest ingredients
            </p>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {menuCategories?.map((category, index) => (
              <Link
                key={category.id}
                href={`/menus/${category.slug}`}
                className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Card Container */}
                <div
                  className={`bg-gradient-to-br ${
                    colors[index % colors.length]
                  } text-white relative h-[400px] md:h-[450px] flex flex-col`}
                >
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm p-3 rounded-full z-10">
                    <UtensilsCrossed className="w-8 h-8" />
                  </div>

                  {/* Sparkle Effect */}
                  <div className="absolute top-4 right-4 z-10">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>

                  {/* Content Section */}
                  <div className="relative z-10 p-6 md:p-8 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                        {category.title}
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed text-white/90">
                        {category.description}
                      </p>
                    </div>

                    {/* View Menu Button */}
                    <div className="mt-6">
                      <div className="inline-flex items-center space-x-2 text-white font-semibold group-hover:space-x-4 transition-all">
                        <span>View Menu</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Image Section */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/10 z-10"></div>
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Menus;
