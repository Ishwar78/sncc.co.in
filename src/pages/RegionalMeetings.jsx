import React from "react";
import { Link } from "react-router-dom";
import "./RegionalMeetings.css";

export default function RegionalMeetings() {
  return (
    <div className="regionalMeetings-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Regional Meetings</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Regional Meetings</strong></div>
        <section className="inner-content-card">
          <h2>Regional Meetings</h2>
          <p>Regional meetings support collaboration and exchange of knowledge among neurocritical care professionals across India.</p>
          <p>Regional event announcements and reports can be added here.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
