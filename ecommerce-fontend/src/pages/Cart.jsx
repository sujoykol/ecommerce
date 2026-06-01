import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { IMAGE_URL } from "../api/api";

function Cart() {
  //const IMAGE_URL = "http://localhost:5000/uploads";
  const { cart, increaseQty, decreaseQty, removeFromCart } =
    useContext(CartContext);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
  <div className="container mt-5">
  <h2 className="mb-4">Shopping Cart</h2>

  {cart.length === 0 ? (
    <div className="text-center py-5">
      <h5>Your cart is currently empty</h5>
      <Link to="/" className="btn btn-primary mt-3">Return to shop</Link>
    </div>
  ) : (
    <div className="row">
      
      {/* LEFT: CART TABLE */}
      <div className="col-md-8">
        <table className="table align-middle">
          <thead className="table-light">
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th style={{ width: "150px" }}>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {cart.map(item => (
              <tr key={item.id}>
                
                {/* Product */}
                <td className="d-flex align-items-center">
                  <img
                    src={`${IMAGE_URL}/${item.image}`}
                    alt={item.name}
                    style={{ width: "60px", marginRight: "10px" }}
                  />
                  <span>{item.name}</span>
                </td>

                {/* Price */}
                <td>₹{item.price}</td>

                {/* Quantity */}
                <td>
                  <div className="input-group">
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => decreaseQty(item.id)}
                    >-</button>

                    <input
                      type="text"
                      className="form-control text-center"
                      value={item.qty}
                      readOnly
                    />

                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => increaseQty(item.id)}
                    >+</button>
                  </div>
                </td>

                {/* Subtotal */}
                <td>₹{item.price * item.qty}</td>

                {/* Remove */}
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ×
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT: CART TOTALS */}
      <div className="col-md-4">
        <div className="card p-3 shadow-sm">
          <h5 className="mb-3">Cart Totals</h5>

          <div className="d-flex justify-content-between">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <hr />

          <div className="d-flex justify-content-between fw-bold">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <Link to="/checkout" className="btn btn-dark w-100 mt-3">
            Proceed to Checkout
          </Link>
        </div>
      </div>

    </div>
  )}
</div>
  );
}

export default Cart;