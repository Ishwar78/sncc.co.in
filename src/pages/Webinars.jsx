import React from "react";
import { Link } from "react-router-dom";
import "./Webinars.css";

export default function Webinars() {
  return (
    <div className="webinars-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Webinars</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Webinars</strong></div>
        <section className="inner-content-card">
          <h2>Webinars</h2>
          <p>SNCC webinars provide opportunities for online learning and discussion with experts in neurocritical care.</p>
          <p>Upcoming and past webinar recordings or notices can be listed in this section.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
