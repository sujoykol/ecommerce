// components/FeaturedProducts.jsx

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import api from "../api/api";


const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
    const res = await api.get("/products/featured");
    setProducts(res.data);
  };
    fetchFeatured();
  }, []);

 

  const addToCart = (product) => {
    console.log("Added:", product);
  };

  // 👉 group into 3 per slide
  const chunkProducts = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  const grouped = chunkProducts(products, 3);

  return (
    <div className="container mt-5">
      <h3 className="mb-4">🔥 Featured Products</h3>

      <div id="featuredCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">

          {grouped.map((group, index) => (
            <div
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              key={index}
            >
              <div className="row">

                {group.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                ))}

              </div>
            </div>
          ))}

        </div>

        {/* controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#featuredCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#featuredCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
    </div>
  );
};

export default FeaturedProducts;