import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    clearCart();
    navigate("/success");
  };

  return (
    <div className="container mt-4">
      <div className="row">

        {/* FORM */}
        <div className="col-md-6">
          <h3>Checkout</h3>

          <form onSubmit={handleSubmit}>
            <input className="form-control mb-2" name="name" placeholder="Name" onChange={handleChange} required />
            <input className="form-control mb-2" name="address" placeholder="Address" onChange={handleChange} required />
            <input className="form-control mb-2" name="phone" placeholder="Phone" onChange={handleChange} required />

            <button className="btn btn-success">Place Order</button>
          </form>
        </div>

        {/* SUMMARY */}
        <div className="col-md-6">
          <h3>Order Summary</h3>

          {cart.map(item => (
            <div key={item.id} className="border-bottom mb-2">
              {item.name} x {item.qty} = ₹{item.qty * item.price}
            </div>
          ))}

          <h4 className="mt-3">Total: ₹{totalPrice}</h4>
        </div>

      </div>
    </div>
  );
}

export default Checkout;