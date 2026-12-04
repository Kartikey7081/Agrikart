
import HeroSlider from "@/components/home/HeroSlider";
import TrustStrip from "@/components/home/TrustStrip";
import CategorySection from "@/components/home/CategorySection";
import PopularSeeds from "@/components/home/PopularSeeds";
import FeaturedFertilizers from "@/components/home/FeaturedFertilizers";
import BestSellingPesticides from "@/components/home/BestSellingPesticides";
import SeasonalProducts from "@/components/home/SeasonalProducts";
import TopBrands from "@/components/home/TopBrands";
import WhyChoose from "@/components/home/WhyChoose";
import CustomerReviews from "@/components/home/CustomerReviews";
import Newsletter from "@/components/home/Newsletter";


export default function Home() {
  return (
    <>


      <main>
        <HeroSlider />

        <TrustStrip />

        <CategorySection />
        <PopularSeeds/>
        <FeaturedFertilizers/>
        <BestSellingPesticides/>
        <SeasonalProducts/>
        <TopBrands/>
        <WhyChoose/>
        <CustomerReviews/>
        <Newsletter/>
      </main>

    </>
  );
}