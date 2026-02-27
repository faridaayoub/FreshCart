import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruckFast, faShieldHalved, faHeadset } from "@fortawesome/free-solid-svg-icons";

// use your own image here (the cart image in the screenshot)
import heroImg from "../../../../assets/2e5810ff3e-e750761ebcd4ae5907db.png"; 

export default function LoginHero() {
  return (
    <div className="space-y-8 py-10">
      {/* Image Card */}
      <div className="rounded-2xl bg-white shadow-lg shadow-gray-200 p-6">
        <div className="relative w-full aspect-4/3">
          <Image
            src={heroImg}
            alt="FreshCart Hero"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="space-y-4 text-center lg:text-left">
        <h1 className="text-3xl font-bold text-[#22303A] leading-tight text-center">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h1>

        <p className="text-lg text-gray-500 text-center">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>

        
        <div className="w-full flex justify-center">
            <div className="flex flex-wrap items-center justify-center gap-8 pt-2 text-gray-600">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faTruckFast} className="text-emerald-600" />
                <span className="text-sm font-medium">Free Delivery</span>
              </div>

              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faShieldHalved} className="text-emerald-600" />
                <span className="text-sm font-medium">Secure Payment</span>
              </div>

              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faHeadset} className="text-emerald-600" />
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
