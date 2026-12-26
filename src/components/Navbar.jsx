
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  Mail,
  UserRound,
  UserPlus
} from "lucide-react";

import "./Navbar.css";

// ==========================================
// NAVIGATION DATA
// ==========================================

const navItems = [
  {
    label: "Home",
    path: "/",
    children: [
      { label: "Bye Laws", path: "/by-law" },
      { label: "Minutes of AGM", path: "/minute-of-agm" },
      { label: "Endorsement Policy", path: "/endorsement-policy" }
    ]
  },

  {
    label: "About Us",
    path: "/about-us",
    children: [
      { label: "About Us", path: "/about-us" },
      { label: "Founder Members", path: "/founder-members" },
      { label: "Board Members", path: "/board-members" },
      { label: "Working Committee", path: "/working-committee" }
    ]
  },

  {
    label: "Membership",
    path: "/membership/become-a-member",
    children: [
      {
        label: "Become a Member",
        path: "/membership/become-a-member"
      },
      {
        label: "Membership List",
        path: "/membership/list"
      }
    ]
  },

  {
    label: "College",
    path: "/college/board",
    children: [
      {
        label: "College Board",
        path: "/college/board"
      },
      {
        label: "Fellowship",
        path: "/college/fellowship"
      },
      {
        label: "Fellows",
        path: "/college/fellows",
        children: [
          {
            label: "FNCC",
            path: "/fsncc"
          },
          {
            label: "Honorary FNCC",
            path: "/honory-of-fncc"
          }
        ]
      },
      {
        label: "Apply FNCC",
        path: "/college/login"
      }
    ]
  },

  {
    label: "Event",
    path: "/events/annual-conferences",
    children: [
      {
        label: "Annual Conferences",
        path: "/events/annual-conferences",
        children: [
          {
            label: "SNCC Conferences 2026",
            path: "/events/annual-conferences/sncc-conferences-2026"
          },
          {
            label: "SNCC 2026",
            path: "/events/annual-conferences/sncc-2026"
          },
          {
            label: "SNCC 2025",
            path: "/events/annual-conferences/sncc-2025"
          },
          {
            label: "Minutes of the Meeting Hyderabad 2025",
            path: "/events/annual-conferences/minutes-hyderabad-2025"
          },
          {
            label: "SNCC 2024",
            path: "/events/annual-conferences/sncc-2024"
          },
          {
            label: "SNCC Past Conferences",
            path: "/events/annual-conferences/past-conferences"
          }
        ]
      },

      {
        label: "Midterm Conferences / CME",
        path: "/events/midterm-cme",
        children: [
          {
            label: "Midterm Conference 2025",
            path: "/events/midterm-cme/2025"
          }
        ]
      },

      {
        label: "Webinars",
        path: "/events/webinars",
        children: [
          {
            label: "Webinar 2025",
            path: "/events/webinars/2025"
          },
          {
            label: "Webinar 2024",
            path: "/events/webinars/2024"
          },
          {
            label: "Past Webinars",
            path: "/events/webinars/past"
          }
        ]
      },

      {
        label: "CN3C",
        path: "/events/cn3c",
        children: [
          {
            label: "CN3C 2025",
            path: "/events/cn3c/2025"
          },
          {
            label: "CN3C 2024",
            path: "/events/cn3c/2024"
          },
          {
            label: "CN3C Past Conferences",
            path: "/events/cn3c/past"
          }
        ]
      },

      {
        label: "CN2C",
        path: "/events/cn2c",
        children: [
          {
            label: "CN2C 2025",
            path: "/events/cn2c/2025"
          },
          {
            label: "CN2C 2024",
            path: "/events/cn2c/2024"
          }
        ]
      },

      {
        label: "Regional Meetings",
        path: "/events/regional-meetings"
      },

      {
        label: "Endorsed Meetings",
        path: "/events/endorsed-meetings"
      }
    ]
  },

  {
    label: "Publications",
    path: "/publications/axone",
    children: [
      { label: "Axone", path: "/publications/axone" },
      { label: "Books", path: "/publications/books" },
      {
        label: "Recommendations",
        path: "/publications/recommendations"
      },
      {
        label: "Statements / Guidelines",
        path: "/publications/guidelines"
      },
      { label: "Surveys", path: "/publications/surveys" }
    ]
  }
];

// ==========================================
// RECURSIVE DROPDOWN COMPONENT
// ==========================================

function DropdownMenu({ items, closeMenu, level = 1 }) {
  const [openSubmenu, setOpenSubmenu] = useState("");

  return (
    <div className={`dropdown-menu dropdown-level-${level}`}>

      {items.map((item) => {
        const hasChildren = item.children?.length > 0;
        const isOpen = openSubmenu === item.label;

        return (
          <div
            className={`dropdown-row ${hasChildren ? "has-submenu" : ""} ${
              isOpen ? "submenu-open" : ""
            }`}
            key={item.label}
          >

            <Link
              to={item.path}
              className="dropdown-link"
              onClick={closeMenu}
            >
              <span>{item.label}</span>
            </Link>

            {hasChildren && (
              <>
                <button
                  type="button"
                  className="submenu-toggle"
                  aria-label={`Open ${item.label} submenu`}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenSubmenu(isOpen ? "" : item.label)
                  }
                >
                  <ChevronRight size={15} />
                </button>

                <DropdownMenu
                  items={item.children}
                  closeMenu={closeMenu}
                  level={level + 1}
                />
              </>
            )}

          </div>
        );
      })}

    </div>
  );
}

// ==========================================
// MAIN NAVBAR
// ==========================================

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");

  const closeMenu = () => {
    setMobileOpen(false);
    setActiveDropdown("");
  };

  return (
    <header className="site-header">

      {/* TOP BAR */}

      <div className="topbar">
        <div className="topbar-inner">

          <span>SNCC Established in 2018</span>

          <span className="topbar-divider">|</span>

          <span>Advancing Neurocritical Care in India</span>

          <div className="topbar-contact">

            <a href="mailto:indiasncc@gmail.com">
              <Mail size={14} />
              indiasncc@gmail.com
            </a>

            <a href="tel:+919958043879">
              <Phone size={14} />
              +91 99580 43879
            </a>

          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <div className="navbar">

        <div className="navbar-inner">

          {/* LOGO */}

          <Link
            to="/"
            className="brand"
            onClick={closeMenu}
          >
            <img
              src="/images/sncc-logo.webp"
              alt="Society of Neurocritical Care"
            />

            <span>
              Society of
              <br />
              <strong>Neurocritical Care</strong>
              <small>(SNCC-INDIA)</small>
            </span>
          </Link>

          {/* MOBILE BUTTON */}

          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

          {/* NAV LINKS */}

          <nav
            className={`nav-links ${
              mobileOpen ? "nav-links-open" : ""
            }`}
          >

            {navItems.map((item) => {

              const hasChildren = item.children?.length > 0;
              const isActive = activeDropdown === item.label;

              return (
                <div
                  className={`nav-item ${
                    isActive ? "nav-item-active" : ""
                  }`}
                  key={item.label}
                  onMouseEnter={() => {
                    if (window.innerWidth > 900) {
                      setActiveDropdown(item.label);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 900) {
                      setActiveDropdown("");
                    }
                  }}
                >

                  {hasChildren ? (
                    <>

                      <button
                        type="button"
                        className="nav-trigger"
                        aria-expanded={isActive}
                        onClick={() =>
                          setActiveDropdown(
                            isActive ? "" : item.label
                          )
                        }
                      >
                        {item.label}
                        <ChevronDown size={14} />
                      </button>

                      {isActive && (
                        <DropdownMenu
                          items={item.children}
                          closeMenu={closeMenu}
                        />
                      )}

                    </>
                  ) : (
                    <Link to={item.path} onClick={closeMenu}>
                      {item.label}
                    </Link>
                  )}

                </div>
              );
            })}

            {/* GALLERY */}

            <Link to="/gallery" onClick={closeMenu}>
              Gallery
            </Link>

            {/* CONTACT */}

            <Link to="/contact" onClick={closeMenu}>
              Contacts
            </Link>

            {/* LOGIN REGISTER */}

            <div className="nav-auth">

              <a href="/college/login">
                <UserRound size={15} />
                Login
              </a>

              <a href="/register">
                <UserPlus size={15} />
                Register
              </a>

            </div>

          </nav>

        </div>
      </div>

    </header>
  );
}
