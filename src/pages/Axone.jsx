import React from "react";
import { Link } from "react-router-dom";
import "./Axone.css";

export default function Axone() {
  return (
    <div className="axone-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Axone</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Axone</strong></div>
        <section className="inner-content-card">
          <h2>Axone</h2>
          <p>Axone is the official publication associated with the Society of Neurocritical Care.</p>
          <p>Issues, newsletters and publication archives can be linked from this page.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
