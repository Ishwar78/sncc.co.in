import React from "react";
import { Link } from "react-router-dom";
import "./CN2C.css";

export default function CN2C() {
  return (
    <div className="cN2C-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>CN2C</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>CN2C</strong></div>
        <section className="inner-content-card">
          <h2>CN2C</h2>
          <p>CN2C is part of the Society's academic and educational activity calendar.</p>
          <p>Add the official programme details, dates and registration information when available.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
