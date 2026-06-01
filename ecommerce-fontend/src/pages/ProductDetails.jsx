import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import api, { IMAGE_URL } from "../api/api";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);
  const [activeTab, setActiveTab] = useState("description");
  const [product, setProduct] = useState(null);
  const increaseQty = () => {
  setQty(prev => prev + 1);
};

const decreaseQty = () => {
  setQty(prev => (prev > 1 ? prev - 1 : 1));
};

  useEffect(() => {
    api.get("/products")
      .then(res => {
        const found = res.data.products.find(p => p.id == id);
        setProduct(found);
      })
      .catch(err => console.log(err));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
   <div className="container mt-5">
  <div className="row">

    {/* IMAGE */}
    <div className="col-md-6 text-center">
      <div className="border p-3 rounded">
        <img
          src={`${IMAGE_URL}/${product.image}`}
          alt={product.name}
          className="img-fluid"
          style={{ maxHeight: "500px", objectFit: "contain" }}
        />
      </div>
    </div>

    {/* DETAILS */}
    <div className="col-md-6">
      <h2 className="mb-2">{product.name}</h2>

      <p className="text-muted">
        Category: {product.Category?.name}
      </p>

      <h3 className="text-success mb-3">₹{product.price}</h3>

      <p className="text-muted">{product.short_description}</p>

      {/* Quantity */}
      <div className="d-flex align-items-center mt-3">
        <button className="btn btn-outline-dark" onClick={decreaseQty}>-</button>

        <input
          type="number"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
          className="form-control text-center mx-2"
          style={{ width: "80px" }}
        />

        <button className="btn btn-outline-dark" onClick={increaseQty}>+</button>
      </div>

      <button
        className="btn btn-dark mt-4 w-50"
        onClick={() => addToCart(product, qty)}
      >
        Add to Cart
      </button>
    </div>
  </div>

  {/* TABS */}
  <div className="mt-5">

    {/* Tab Headers */}
    <ul className="nav nav-tabs">
      <li className="nav-item">
        <button
          className={`nav-link ${activeTab === "description" ? "active" : ""}`}
          onClick={() => setActiveTab("description")}
        >
          Description
        </button>
      </li>

      <li className="nav-item">
        <button
          className={`nav-link ${activeTab === "info" ? "active" : ""}`}
          onClick={() => setActiveTab("info")}
        >
          Additional Information
        </button>
      </li>

      <li className="nav-item">
        <button
          className={`nav-link ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews (0)
        </button>
      </li>
    </ul>

    {/* Tab Content */}
    <div className="border p-4">

      {activeTab === "description" && (
        <p>{product.detail}</p>
      )}

      {activeTab === "info" && (
        <table className="table">
          <tbody>
            <tr>
              <th>Category</th>
              <td>{product.Category?.name}</td>
            </tr>
            <tr>
              <th>Price</th>
              <td>₹{product.price}</td>
            </tr>
          </tbody>
        </table>
      )}

      {activeTab === "reviews" && (
        <p className="text-muted">No reviews yet.</p>
      )}

    </div>
  </div>
</div>
  );
}

export default ProductDetails;