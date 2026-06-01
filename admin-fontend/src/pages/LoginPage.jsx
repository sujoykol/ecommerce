// src/pages/LoginPage.jsx
import { useState } from "react";
import { login } from "../services/authService";
import { setAccessToken } from "../utils/tokenHelper";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
     if (!email.trim()) {
      toast.error("Email ID is required");
      return;
    }
    if (!password.trim()) {
      toast.error("Password is required");
      return;
    }
    try {
      const { accessToken } = await login(email, password);
      setAccessToken(accessToken);
      localStorage.setItem('token', accessToken);
      toast.success("Login successful");
      navigate("/dashboard"); // Change route if needed
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.message);
      } else {
      toast.error("Login failed");
      }
    }
  };

  return (
   <div className="login-container">
      <div className="login-box shadow-lg">
        <h2 className="mb-4 text-center">Welcome Back</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              
            />
          </div>

          <div className="form-group mt-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-4">
            Login
          </button>
        </form>
        
      </div>
    </div>
  );
};




export default LoginPage;
