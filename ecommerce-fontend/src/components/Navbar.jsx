import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const [showCart, setShowCart] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        MyShop
      </Link>
      <Link className="navbar-brand" to="/products">
        Products
      </Link>


      <div className="ms-auto position-relative"
        onMouseEnter={() => setShowCart(true)}
        onMouseLeave={() => setShowCart(false)}
      >
        <Link className="btn btn-warning" to="/cart">
          🛒 {totalItems}
        </Link>

        {/* MINI CART */}
        {showCart && (
          <div className="card position-absolute mt-2 p-2" style={{ position: "absolute",
      top: "40px",
      right: "0",
      width: "300px",
      background: "#fff",
      border: "1px solid #ddd",
      padding: "10px",
      zIndex: 9999, // 🔥 MOST IMPORTANT
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
            <h6>Mini Cart</h6>

            {cart.length === 0 ? (
              <p className="text-muted">Empty</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="border-bottom mb-2">
                  {item.name} x {item.qty}
                </div>
              ))
            )}

            <Link to="/cart" className="btn btn-sm btn-primary mt-2">
              View Cart
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;