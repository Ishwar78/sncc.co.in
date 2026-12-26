import React from "react";
import { Link } from "react-router-dom";
import "./EndorsedMeetings.css";

export default function EndorsedMeetings() {
  return (
    <div className="endorsedMeetings-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Endorsed Meetings</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Endorsed Meetings</strong></div>
        <section className="inner-content-card">
          <h2>Endorsed Meetings</h2>
          <p>SNCC endorses eligible scientific meetings that align with its educational and scientific objectives.</p>
          <p>Applications and endorsements are subject to Society policy and approval.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
