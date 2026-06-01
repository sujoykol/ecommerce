import { useEffect, useState } from "react";

import api, {IMAGE_URL } from "../api/api";

const BannerSlider = () => {
  const [sliders, setSliders] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
    try {
      const res = await api.get("/sliders/active");
      setSliders(res.data);
    } catch (err) {
      console.error(err);
    }
  };
    fetchFeatured();
  }, []);

  

  if (!sliders.length) return null;

  return (
    <div
      id="bannerCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="3000"
    >
      <div className="carousel-inner">

        {sliders.map((slider, index) => (
          <div
            className={`carousel-item ${index === 0 ? "active" : ""}`}
            key={slider.id}
          >
            {/* BACKGROUND IMAGE */}
            <div
              style={{
                height: "400px",
                backgroundImage: `url(${IMAGE_URL}/slider/${slider.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
              }}
            >

              {/* DARK OVERLAY */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "rgba(0,0,0,0.5)",
                }}
              ></div>

           
            

            </div>
          </div>
        ))}

      </div>

      {/* CONTROLS */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#bannerCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#bannerCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default BannerSlider;