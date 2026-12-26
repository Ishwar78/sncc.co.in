import React from "react";
import { Link } from "react-router-dom";
import "./Books.css";

export default function Books() {
  return (
    <div className="books-page">
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>Books</h1>
          <p>Advancing education, research and standards in neurocritical care.</p>
        </div>
      </section>
      <div className="inner-page-container">
        <div className="inner-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Books</strong></div>
        <section className="inner-content-card">
          <h2>Books</h2>
          <p>Explore books and reference material relevant to neurocritical care.</p>
          <p>The Society has referenced resources including the Manual of Neurocritical Care and Principles and Practice of Neurocritical Care.</p>
          <div className="inner-page-actions">
            <Link to="/contact">Contact SNCC</Link>
            <Link to="/">Back to Home</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
