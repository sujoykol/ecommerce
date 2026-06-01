import { Link } from "react-router-dom";

function Success() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>✅ Order Placed Successfully!</h1>
      <p>Thank you for your purchase.</p>

      <Link to="/">
        <button>Go to Home</button>
      </Link>
    </div>
  );
}

export default Success;