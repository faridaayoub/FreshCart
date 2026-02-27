import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function DealsBanner() {
  return (
    <section className="py-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          

          <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-emerald-600 to-emerald-800 p-6 text-white">

            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/3" />

            <div className="relative z-10">


              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                <span>🔥</span>
                <span>Deal of the Day</span>
              </div>

              <h3 className="text-3xl font-bold mt-4 mb-2">
                Fresh Organic Fruits
              </h3>

              <p className="text-white/80 mb-4 text-sm">
                Get up to 40% off on selected organic fruits
              </p>

              <div className="flex items-center gap-4 mb-5">
                <div className="text-2xl font-bold">40% OFF</div>
                <div className="text-sm text-white/80">
                  Use code:{" "}
                  <span className="font-bold text-white">ORGANIC40</span>
                </div>
              </div>


              <Link
                href="/deals"
                className="inline-flex items-center gap-2 bg-white text-emerald-600 px-5 py-2 rounded-full text-sm font-semibold"
              >
                Shop Now
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>


          <div className="relative overflow-hidden rounded-xl bg-linear-to-br from-orange-500 to-pink-500 p-6 text-white">

            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/3" />

            <div className="relative z-10">

              <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                <span>✨</span>
                <span>New Arrivals</span>
              </div>


              <h3 className="text-3xl font-bold mt-4 mb-2">
                Exotic Vegetables
              </h3>

              <p className="text-white/80 mb-4 text-sm">
                Discover our latest collection of premium vegetables
              </p>


              <div className="flex items-center gap-4 mb-5">
                <div className="text-2xl font-bold">25% OFF</div>
                <div className="text-sm text-white/80">
                  Use code:{" "}
                  <span className="font-bold text-white">FRESH25</span>
                </div>
              </div>


              <Link
                href="/products?sort=newest"
                className="inline-flex items-center gap-2 bg-white text-orange-500 px-5 py-2 rounded-full text-sm font-semibold"
              >
                Explore Now
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}