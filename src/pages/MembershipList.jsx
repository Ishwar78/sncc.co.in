import React from "react";
import { Link } from "react-router-dom";
import "./MembershipList.css";

export default function MembershipList() {
  return (
    <div className="membershipList-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Membership List</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Membership List</strong></div>
        <section className="inner-content-card">
          <h2>Membership List</h2>
          <p>SNCC membership connects clinicians, allied healthcare professionals and students interested in neurocritical care.</p>
          <p>The member directory can be populated from the verified membership database.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
