
import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">

      {/* Page Hero */}
      <section className="inner-hero">
        <div className="inner-hero-content">
          <span>Society of Neurocritical Care · SNCC India</span>
          <h1>About Us</h1>
          <p>
            Advancing education, research and standards
            in neurocritical care.
          </p>
        </div>
      </section>

      <div className="inner-page-container">

        {/* Breadcrumb */}
        <div className="inner-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>About Us</strong>
        </div>

        {/* Welcome Section */}
        <section className="about-welcome">

          <h2>Welcome to SNCC</h2>

          <h3>
            The Society of Neurocritical Care (SNCC)
            was established in 2018.
          </h3>

          <p>
            It is a non-profit organization of neurointensivists,
            neuroanesthetists, neurologists, neurosurgeons,
            nurses and allied health care professionals.
            It was formed with a mission of standardizing
            and spreading the basics of Neurocritical care
            in India. The aim of this society is to promote
            awareness, continuing education and research,
            in the field of neurosciences.
          </p>

          <p>
            India is a country of diverse patient populations
            and resources, along with an equally amazing
            diversity in the clinical care. Here, in the SNCC
            eminent neurologists, neurosurgeons, and other
            specialists who have respectable and diversified
            experience, from leading centers of neurocritical
            care in India, have come together to focus on
            Neurocritical Care as a métier. The prime motto
            that defines SNCC is to give best neurocritical
            care to improve patient outcomes.
          </p>

          <p>
            The endeavor of this society is to provide
            guidelines and resources not only for the
            Neurocritical Care Units but also general
            critical care units, where practitioners may
            occasionally manage neurosurgical and
            neurological patients. We will make constant
            efforts to formulate practice guidelines for
            our specialty and encourage research in
            the field of neurosciences.
          </p>

          <p>
            We appreciate the Neurocritical Care Society
            (NCS) for their unending support towards
            development of the sub-specialty in India
            and recognizing SNCC as their Global Partner.
          </p>

          <div className="about-register">
            <Link to="/membership">
              Register Now
            </Link>
          </div>

        </section>

        {/* Mission and Vision */}
        <section className="about-mission-section">

          <div className="about-section-heading">
            <span>OUR PURPOSE</span>
            <h2>Our Mission & Vision</h2>
            <p>
              Working together to advance neurocritical
              care and improve patient outcomes.
            </p>
          </div>

          <div className="about-mission-grid">

            <div className="about-info-card">
              <div className="about-info-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To standardize and promote neurocritical
                care in India through education, awareness,
                clinical training, research and the development
                of evidence-based guidelines.
              </p>
            </div>

            <div className="about-info-card">
              <div className="about-info-icon">👁</div>
              <h3>Our Vision</h3>
              <p>
                To build a strong network of neurocritical
                care professionals and establish excellence
                in neurological and critical care through
                collaboration, innovation and knowledge sharing.
              </p>
            </div>

          </div>
        </section>

        {/* Objectives */}
        <section className="about-objectives">

          <div className="about-section-heading">
            <span>WHAT WE DO</span>
            <h2>Our Objectives</h2>
            <p>
              Our commitment towards improving
              neurocritical care in India.
            </p>
          </div>

          <div className="about-objectives-grid">

            <div className="about-objective-card">
              <span>01</span>
              <h3>Education & Training</h3>
              <p>
                Promote continuing medical education,
                training programmes and academic activities
                for healthcare professionals.
              </p>
            </div>

            <div className="about-objective-card">
              <span>02</span>
              <h3>Research & Innovation</h3>
              <p>
                Encourage scientific research,
                knowledge sharing and innovation
                in neurosciences.
              </p>
            </div>

            <div className="about-objective-card">
              <span>03</span>
              <h3>Clinical Guidelines</h3>
              <p>
                Develop and promote clinical guidelines
                and standards for better neurocritical
                patient care.
              </p>
            </div>

            <div className="about-objective-card">
              <span>04</span>
              <h3>Professional Collaboration</h3>
              <p>
                Connect neurologists, neurosurgeons,
                neurointensivists, nurses and allied
                healthcare professionals.
              </p>
            </div>

          </div>
        </section>

        {/* Commitment */}
        <section className="about-commitment">

          <span>OUR COMMITMENT</span>

          <h2>
            Together for Better Neurocritical Care
          </h2>

          <p>
            SNCC is committed to strengthening the
            neurocritical care community through
            education, research, professional collaboration
            and continuous improvement in clinical practices.
            We believe that shared knowledge and collective
            efforts can make a meaningful difference
            in patient care.
          </p>

          <Link to="/contact">
            Contact SNCC
          </Link>

        </section>

      </div>
    </div>
  );
}
