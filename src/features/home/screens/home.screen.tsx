import Slider from "../components/slider";
import PromoBanner from "../components/promobanner";
import OurCategories from "../components/ourcategories";
import DealsBanner from "../components/DealsBanner";
import FeaturedProducts from "../components/FeaturedProducts";
import Newsletter from "../components/Newsletter";

export default function HomeScreen() {  
    return (
        <>
        <Slider />
        <PromoBanner />
        <OurCategories />
        <DealsBanner />
        <FeaturedProducts />
        <Newsletter />
        </>
    );
}