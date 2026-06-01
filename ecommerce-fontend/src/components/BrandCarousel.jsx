import { useEffect, useState } from "react";
import api ,{IMAGE_URL} from "../api/api";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/autoplay";

import { Autoplay } from "swiper/modules";

function BrandCarousel() {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchBrands = async () => {
    try {
      const res = await api.get("/brands/active");
      setBrands(res.data);
    } catch (err) {
      console.error("Error fetching brands:", err);
    }
  };
    fetchBrands();
  }, []);

  

  return (
    <div style={{ padding: "20px" }}>
      <h2>Our Brands</h2>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={5}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {brands.map((brand) => (
          <SwiperSlide key={brand.id}>
            <div
              style={{
                textAlign: "center",
                background: "#fff",
                padding: "10px",
                borderRadius: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
             
              <img
                src= {` ${IMAGE_URL}/brands/${brand.image}`}
                alt={brand.name}
                style={{
                  width: "100%",
                  height: "80px",
                  objectFit: "contain",
                }}
              />
              <p>{brand.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default BrandCarousel;