import Image from "next/image";

// Icons
import { Flame } from "lucide-react";

// Components
import Price from "@/components/product/Price";

// Actions
import { getSingleProduct } from "@/actions/actions";
import { ProductType } from "@/types/types";

async function Product({ params }: { params: { id: string } }) {
  const { id } = await params;

  const singleProduct: ProductType = await getSingleProduct(id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-6 lg:p-12">
            {/* Image Container */}
            <div className="relative">
              <div className="sticky top-8">
                {/* Main Image */}
                <div className="relative w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-gray-100">
                  {singleProduct.image && (
                    <Image
                      src={singleProduct?.image}
                      alt={singleProduct.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  )}

                  {/* Popular Badge */}
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <Flame className="w-4 h-4" />
                    <span className="font-semibold text-sm">Popular</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Container */}
            <div className="flex flex-col gap-6 lg:gap-8">
              {/* Title */}
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                {singleProduct.title}
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-600 leading-relaxed">
                {singleProduct.description}
              </p>

              {/* Divider */}
              <div className="border-t border-gray-200"></div>

              {/* Price Component */}
              <Price
                price={singleProduct.price}
                product={singleProduct}
                options={singleProduct.options}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
