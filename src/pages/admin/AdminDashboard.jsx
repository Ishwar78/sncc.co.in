import React, { useState } from "react";
import { Navigate, Outlet, Link } from "react-router-dom";
import { Menu, ExternalLink } from "lucide-react";
import AdminSidebar from "./AdminSidebar.jsx";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isAuthenticated = localStorage.getItem("sncc_admin_auth") === "true";
  const adminEmail = localStorage.getItem("sncc_admin_email") || "admin@sncc.co.in";

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="admin-dashboard-shell">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-dashboard-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1>Admin Dashboard</h1>
              <p>Society of Neurocritical Care (SNCC - India)</p>
            </div>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-user-pill">{adminEmail}</span>
            <Link to="/" className="admin-site-link">
              <span>View Site</span>
              <ExternalLink size={14} />
            </Link>
          </div>
        </header>

        <div className="admin-dashboard-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

