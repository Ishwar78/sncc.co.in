import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ApplyFNCC.css";

export default function ApplyFNCC() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    // Connect your login API here
    console.log("Login Details:", { email, password });
    alert("Login API integration is pending.");
  };

  return (
    <div className="applyFNCC-page">

      <div className="fncc-login-wrapper">

        {/* Login Card */}
        <section className="fncc-login-card">

          <div className="fncc-login-heading">
            <img
              src="/socity12.png"
              alt="SNCC Logo"
              className="fncc-login-logo"
            />

            <h1>Sign in your account now </h1>
          </div>

          <form onSubmit={handleLogin} className="fncc-login-form">

            <div className="fncc-form-group">
              <label htmlFor="fncc-email">Email *</label>

              <input
                type="email"
                id="fncc-email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="fncc-form-group">
              <label htmlFor="fncc-password">Password *</label>

              <input
                type="password"
                id="fncc-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="fncc-login-btn">
              Login
            </button>

            <Link to="/forgot-password" className="fncc-forgot-link">
              Forgot Password
            </Link>

          </form>
        </section>

        {/* Support Contact Card */}
        <section className="fncc-support-card">

          <h2>SUPPORT CONTACT</h2>

          <img
            src="/support.webp"
            alt="Support Contact"
            className="fncc-support-image"
          />

          <a
            href="mailto:indiasncc@gmail.com"
            className="fncc-support-email"
          >
            <span className="fncc-email-icon">✉</span>
            indiasncc@gmail.com
          </a>

        </section>

      </div>
    </div>
  );
}