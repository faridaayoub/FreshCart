import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTag } from "@fortawesome/free-solid-svg-icons";
import { getAllBrands } from "@/features/brands/server/brands.actions";

export default async function BrandsScreen() {
  const response = await getAllBrands();
  const brands = response?.data ?? [];

  return (
    <>
      {/* Header */}
      <div className="bg-linear-to-r from-purple-600 to-purple-500 py-16">
        <div className="container mx-auto px-4">
          <nav className="text-white/80 text-sm mb-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            / <span className="text-white font-medium">Brands</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon icon={faTag} className="text-white text-2xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white">Top Brands</h1>
              <p className="text-white/80 mt-2">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="bg-gray-50 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
            {brands.map((brand: any) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`} // ✅ IMPORTANT
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition p-6 text-center"
              >
                <div className="mx-auto w-full max-w-40 aspect-square rounded-2xl bg-gray-50 border border-gray-100 grid place-items-center overflow-hidden">
                  <div className="relative w-32 h-32 mx-auto">
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                <h3 className="mt-6 text-sm font-semibold text-gray-900">
                  {brand.name}
                </h3>

                <p className="mt-2 text-sm text-purple-600 opacity-0 group-hover:opacity-100 transition">
                  View Products →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}