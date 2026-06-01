// src/layouts/AdminLayout.jsx
import { Outlet } from "react-router-dom";
import LogoutLink from "./LogoutButton";
import { useIdleTimer } from "../hooks/useIdleTimer"; // Import your hook

export default function AdminLayout() {
  // Call the hook here. Pass 30 for production or 0.08 for ~5 sec testing.
  const timeLeft = useIdleTimer(30); 

  return (
    <div className="wrapper">
      {/* Navbar */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        {/* Left navbar links */}
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" data-widget="pushmenu" href="#" role="button">
              <i className="fas fa-bars"></i>
            </a>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <a href="/" className="nav-link">Home</a>
          </li>
        </ul>

        {/* RIGHT SIDE: Timer Badge */}
        <ul className="navbar-nav ml-auto">
          <li className="nav-item d-flex align-items-center">
            <div className="badge badge-warning p-2 shadow-sm" style={{ minWidth: "120px" }}>
              <i className="fas fa-hourglass-half mr-1"></i> 
              Timeout: <strong>{timeLeft}</strong>
            </div>
          </li>
        </ul>
      </nav>

      {/* Sidebar */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <a href="/" className="brand-link">
          <span className="brand-text font-weight-light">AdminLTE React</span>
        </a>
        <div className="sidebar">
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview">
              <li className="nav-item">
                <a href="/dashboard" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt"></i>
                  <p>Dashboard</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="/products" className="nav-link">
                  <i className="nav-icon fas fa-box"></i>
                  <p>Products</p>
                </a>
              </li>
              
              <li className="nav-item">
                <a href="/change-password" className="nav-link">
                  <i className="nav-icon fas fa-key"></i>
                  <p>Change Password</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="/settings" className="nav-link">
                  <i className="nav-icon fas fa-cog"></i>
                  <p>Settings</p>
                </a>
              </li>

              <li className="nav-item mt-3">
                 <LogoutLink />
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Content */}
      <div className="content-wrapper">
        <div className="content pt-3 px-3">
          <Outlet />
        </div>
      </div>

      {/* Footer */}
      <footer className="main-footer text-center">
        <strong>&copy; 2025 - 2026 <a href="/">Your Company</a>.</strong> All rights reserved.
      </footer>
    </div>
  );
}