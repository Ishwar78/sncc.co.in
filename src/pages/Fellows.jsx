import React from "react";
import { Link } from "react-router-dom";
import "./Fellows.css";

export default function Fellows() {
  return (
    <div className="fellows-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Fellows</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Fellows</strong></div>
        <section className="inner-content-card">
          <h2>Fellows</h2>
          <p>This section recognises fellows who have completed SNCC-supported training programmes.</p>
          <p>The verified fellows directory and year-wise details can be published here.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
