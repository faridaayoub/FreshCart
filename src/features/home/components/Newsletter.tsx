import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLeaf,
  faTruckFast,
  faTag,
  faArrowRight,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";

export default function NewsletterAndAppBanner() {
  return (
    <section className="py-8">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-linear-to-b from-emerald-50/70 via-white to-emerald-50/70 px-8 py-10">

          <div className="grid lg:grid-cols-[1.2fr_1px_0.9fr] items-center gap-8">

            <div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-emerald-600 grid place-items-center shadow-md">
                  <FontAwesomeIcon icon={faEnvelope} className="text-white text-lg" />
                </div>

                <div>
                  <p className="text-emerald-700 font-semibold text-sm">NEWSLETTER</p>
                  <p className="text-gray-500 text-xs">50,000+ subscribers</p>
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-bold text-gray-900 leading-snug">
                Get the Freshest Updates
                <br />
                <span className="text-emerald-600">Delivered Free</span>
              </h2>

              <p className="mt-3 text-gray-500 text-sm max-w-md">
                Weekly recipes, seasonal offers & exclusive perks.
              </p>

              
              <div className="mt-4 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 shadow-sm">
                  <div className="h-7 w-7 rounded-full bg-emerald-50 grid place-items-center text-emerald-600 text-xs">
                    <FontAwesomeIcon icon={faLeaf} />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">
                    Fresh Picks
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 shadow-sm">
                  <div className="h-7 w-7 rounded-full bg-emerald-50 grid place-items-center text-emerald-600 text-xs">
                    <FontAwesomeIcon icon={faTruckFast} />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">
                    Free Codes
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 shadow-sm">
                  <div className="h-7 w-7 rounded-full bg-emerald-50 grid place-items-center text-emerald-600 text-xs">
                    <FontAwesomeIcon icon={faTag} />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">
                    Member Deals
                  </span>
                </div>
              </div>


              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full sm:flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <button className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 inline-flex items-center justify-center gap-2">
                  Subscribe
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>

              <p className="mt-3 text-xs text-gray-400">
                ✨ No spam. Unsubscribe anytime.
              </p>
            </div>

            <div className="hidden lg:block h-56 w-px bg-emerald-100" />

            
            <div>
              <div className="mx-auto w-full max-w-sm rounded-3xl bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-10 text-white shadow-xl">

                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900/60 px-3 py-1 text-xs text-emerald-300">
                  📱 MOBILE APP
                </div>

                <h3 className="mt-4 text-xl font-bold">
                  Shop Faster on Our App
                </h3>

                <p className="mt-2 text-xs text-white/60">
                  Get app-exclusive deals & 15% off your first order.
                </p>

                <div className="mt-5 space-y-3">
                  <button className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 hover:bg-white/15 transition flex items-center gap-3">
                    <FontAwesomeIcon icon={faApple} className="text-lg" />
                    <div className="text-left leading-tight">
                      <div className="text-[10px] text-white/50">
                        DOWNLOAD ON
                      </div>
                      <div className="text-sm font-semibold">
                        App Store
                      </div>
                    </div>
                  </button>

                  <button className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 hover:bg-white/15 transition flex items-center gap-3">
                    <FontAwesomeIcon icon={faGooglePlay} className="text-lg" />
                    <div className="text-left leading-tight">
                      <div className="text-[10px] text-white/50">
                        GET IT ON
                      </div>
                      <div className="text-sm font-semibold">
                        Google Play
                      </div>
                    </div>
                  </button>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-white/70">
                  <div className="flex items-center gap-1 text-yellow-400 text-sm">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FontAwesomeIcon key={i} icon={faStar} />
                    ))}
                  </div>
                  4.9 • 100K+ downloads
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}