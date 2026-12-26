import React from "react";
import { Link } from "react-router-dom";
import "./AnnualConferences.css";

export default function AnnualConferences() {
  return (
    <div className="annualConferences-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Annual Conferences</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Annual Conferences</strong></div>
        <section className="inner-content-card">
          <h2>Annual Conferences</h2>
          <p>SNCC annual conferences bring together specialists, researchers and trainees to share advances in neurocritical care.</p>
          <p>Conference programme, registration, venue, speakers and brochure links can be published for each edition.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
