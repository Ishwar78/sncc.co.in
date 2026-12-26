import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Users,
  Bell,
  Mail,
  CreditCard,
  ImagePlus,
  LogOut,
  ShieldCheck,
  X
} from "lucide-react";
import "./AdminSidebar.css";

const navItems = [
  {
    to: "/admin/members",
    label: "Total Member",
    icon: <Users size={19} />
  },
  {
    to: "/admin/notifications",
    label: "Notification",
    icon: <Bell size={19} />
  },
  {
    to: "/admin/mailer",
    label: "Mailer",
    icon: <Mail size={19} />
  },
  {
    to: "/admin/payments",
    label: "Payment History",
    icon: <CreditCard size={19} />
  },
  {
    to: "/admin/popup",
    label: "Popup",
    icon: <ImagePlus size={19} />
  }
];

export default function AdminSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("sncc_admin_auth");
    localStorage.removeItem("sncc_admin_email");
    navigate("/admin/login");
  };

  return (
    <>
      {isOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
        <div className="admin-sidebar-top">
          <div className="admin-sidebar-brand">
            <div className="admin-brand-icon">
              <ShieldCheck size={22} />
            </div>
            <div>
              <span>SNCC INDIA</span>
              <h2>Admin Panel</h2>
            </div>
          </div>

          <button
            type="button"
            className="admin-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-sidebar-nav" aria-label="Admin Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `admin-sidebar-btn ${isActive ? "active" : ""}`
              }
              onClick={onClose}
            >
              <span className="admin-sidebar-btn-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

