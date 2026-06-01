import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { IMAGE_URL } from "../api/api";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">

        {/* IMAGE */}
        <img
  src={`${IMAGE_URL}/${product.image}`}
  alt={product.name}
  className="card-img-top"
  style={{ height: "220px", objectFit: "cover" }}
/>

        {/* BODY */}
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>

          <p className="card-text text-muted small">
            {product.description?.slice(0, 60)}...
          </p>

          <h6 className="mb-3">₹{product.price}</h6>

          {/* BUTTONS */}
          <div className="mt-auto d-flex justify-content-between">
            
            <Link
              to={`/product/${product.id}`}
              className="btn btn-outline-primary btn-sm"
            >
              View
            </Link>

            <button
              className="btn btn-primary btn-sm"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;