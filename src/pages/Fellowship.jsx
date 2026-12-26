import React from "react";
import { Link } from "react-router-dom";
import "./Fellowship.css";

export default function Fellowship() {
  return (
    <div className="fellowship-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Fellowship</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Fellowship</strong></div>
        <section className="inner-content-card">
          <h2>Fellowship</h2>
          <p>The College of Neurocritical Care supports structured training and fellowship opportunities in neurocritical care.</p>
          <p>Programme details, eligibility, centres and academic schedules should be confirmed through the official SNCC notices.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
