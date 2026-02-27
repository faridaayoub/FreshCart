import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { faShieldHalved, faStar, faTruckFast } from "@fortawesome/free-solid-svg-icons";
import review from "../../../../assets/review-author.png"

export default function SignUpHero() {
    return (
        <>
        <div className="space-y-7 py-10">
        <div className="welcome-msg space-x-4">
         <h2 className="text-3xl font-bold ">Welcome to <span className="text-emerald-600">FreshCart</span> </h2>
         <p className="text-xl">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>
        </div>
        <div>
            <ul className="space-y-6">
                <li className="flex gap-5">
                    <div className="icon rounded-full bg-green-200 p-3 w-12 h-12 flex items-center justify-center">
                        <FontAwesomeIcon icon={faStar} className="text-emerald-600" />
                    </div>
                    <div className="content">
                        <h3 className="text-xl font-medium text-gray-800">Premium Quality</h3>
                        <p className="text-gray-600">Premium quality products sourced from trusted suppliers.</p>
                    </div>
                </li>
                <li className="flex gap-5">
                    <div className="icon rounded-full bg-green-200 p-3 w-12 h-12 flex items-center justify-center">
                        <FontAwesomeIcon icon={faTruckFast} className="text-emerald-600" />
                    </div>
                    <div className="content">
                        <h3 className="text-xl font-medium text-gray-800">Fast Delivery</h3>
                        <p className="text-gray-600">Same-day delivery available in most areas</p>
                    </div>
                </li>
                <li className="flex gap-5">
                    <div className="icon rounded-full bg-green-200 p-3 w-12 h-12 flex items-center justify-center">
                        <FontAwesomeIcon icon={faShieldHalved} className="text-emerald-600" />
                    </div>
                    <div className="content">
                        <h3 className="text-xl font-medium text-gray-800">Secure Shopping</h3>
                        <p className="text-gray-600">Your data and payments are completely secure</p>
                    </div>
                </li>
            </ul>
        </div>
        <div className="review gap-5 shadow-gray-300 shadow-lg p-5 rounded-lg">
            <div className="head flex gap-5 items-center">
                <Image src = {review} alt="Customer Review" className=" w-13 rounded-full mb-2" />
                <div className="htext">
                <p>Sarah Johnson</p>
                <div className="stars flex gap-1 text-yellow-300">
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                </div>
                </div>
            </div>
            <blockquote>
                <p>"FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"</p>
            </blockquote>
        </div>
        </div>
        </>
    );
}