
import React from "react";
import "./Gallery.css";

const galleryImages = [
  {
    src: "/images/hero-medical-team.jpg",
    title: "Together for Better Care",
    category: "SNCC Community",
    size: "large",
  },
  {
    src: "/images/events/event-1.jpg",
    title: "Academic Conference",
    category: "Conference",
    size: "normal",
  },
  {
    src: "/images/events/event-2.jpg",
    title: "Knowledge in Action",
    category: "Workshop",
    size: "normal",
  },
  {
    src: "/images/events/event-3.jpg",
    title: "Academic Excellence",
    category: "Meetings",
    size: "tall",
  },
  {
    src: "/images/team/doctor-1.jpg",
    title: "Our Medical Experts",
    category: "Our Team",
    size: "normal",
  },
  {
    src: "/images/team/doctor-2.jpg",
    title: "Stronger Together",
    category: "SNCC Community",
    size: "normal",
  },
];

export default function Gallery() {
  return (
    <main className="sncc-gallery">

      {/* HERO SECTION */}
      <section className="gallery-hero">
        <div className="gallery-hero-inner">

          <div className="gallery-hero-content">
            <span className="gallery-eyebrow">
              <span className="eyebrow-line"></span>
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              Moments That
              <br />
              <span>Inspire Excellence.</span>
            </h1>

            <p>
              A collection of meaningful moments, shared knowledge
              and memorable experiences from our academic journey.
            </p>

            <a href="#sncc-gallery-content" className="gallery-explore-btn">
              Explore Gallery
              <span>↗</span>
            </a>
          </div>

          <div className="gallery-hero-visual">
            <div className="hero-image-frame">
              <img
                src="/images/hero-medical-team.jpg"
                alt="SNCC medical professionals"
              />
            </div>

            <div className="hero-floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Knowledge.</strong>
                <small>Care. Collaboration.</small>
              </div>
            </div>

            <div className="hero-circle-decoration"></div>
          </div>

        </div>

        <div className="hero-bottom-label">
          <span>01 — OUR JOURNEY</span>
          <span>LEARN · CONNECT · INSPIRE</span>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section
        className="gallery-content"
        id="sncc-gallery-content"
      >
        <div className="gallery-section-top">

          <div>
            <span className="gallery-section-label">
              <span></span> CAPTURING OUR JOURNEY
            </span>

            <h2>
              The Gallery<span>.</span>
            </h2>

            <p>
              Every photograph tells a story of learning,
              dedication and meaningful connections.
            </p>
          </div>

          <div className="gallery-count">
            <strong>0{galleryImages.length}</strong>
            <span>MEMORABLE MOMENTS</span>
          </div>

        </div>

        {/* IMAGE GRID */}
        <div className="gallery-masonry">
          {galleryImages.map((image, index) => (
            <figure
              className={`gallery-item gallery-${image.size}`}
              key={image.src}
            >
              <div className="gallery-image-wrap">
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                />

                <div className="gallery-image-overlay">
                  <div className="gallery-image-info">
                    <span>{image.category}</span>
                    <h3>{image.title}</h3>
                  </div>

                  <span className="gallery-image-arrow">↗</span>
                </div>

                <span className="gallery-image-number">
                  0{index + 1}
                </span>
              </div>
            </figure>
          ))}
        </div>

        {/* BOTTOM QUOTE */}
        <div className="gallery-quote">
          <span className="quote-mark">“</span>
          <div>
            <h3>
              Advancing knowledge. Improving lives.
            </h3>
            <p>
              Together, building a stronger future for neurocritical care.
            </p>
          </div>
          <span className="quote-star">✳</span>
        </div>

      </section>

    </main>
  );
}
