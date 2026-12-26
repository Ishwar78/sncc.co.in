import React from "react";
import { Link } from "react-router-dom";
import "./MidtermCME.css";

export default function MidtermCME() {
  return (
    <div className="midtermCME-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Midterm Conferences / CME</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Midterm Conferences / CME</strong></div>
        <section className="inner-content-card">
          <h2>Midterm Conferences / CME</h2>
          <p>SNCC conducts midterm conferences and continuing medical education activities to support professional learning.</p>
          <p>Schedules, scientific programmes and registration details are announced by the Society.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
