
import BrandCarousel from "../components/BrandCarousel";
import FeaturedProducts from "../components/Featured";
import BannerSlider from "../components/BannerSlider";

function Home() {
  return (
    <div>
      <BannerSlider />
      <BrandCarousel />
     
      <FeaturedProducts />
    </div>
  );
}

export default Home;