
import React, { useState } from "react";
import {
  Stethoscope,
  Globe2,
  Users,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  Award,
  CheckCircle2,
  UserRound,
  Mail,
  Phone,
  Building2,
  MapPin,
  Eye,
  EyeOff,
} from "lucide-react";

import "./BecomeMember.css";

const membershipCategories = [
  {
    id: 1,
    title: "Physician",
    region: "National & SAARC Countries",
    price: 5500,
    icon: Stethoscope,
    description: "For medical professionals practising in India and SAARC countries.",
  },
  {
    id: 2,
    title: "Physician",
    region: "International",
    price: 7150,
    icon: Globe2,
    description: "For physicians practising outside India and SAARC countries.",
  },
  {
    id: 3,
    title: "Non-Physician",
    region: "National & International",
    price: 1650,
    icon: Users,
    description: "For healthcare professionals and allied medical members.",
  },
  {
    id: 4,
    title: "Student",
    region: "National & International",
    price: 3850,
    icon: GraduationCap,
    description: "For students pursuing medical and healthcare education.",
  },
];

const benefits = [
  "Access to academic and educational activities",
  "Opportunity to participate in society events",
  "Professional networking with experts",
  "Updates on neurocritical care developments",
];

export default function BecomeMember() {
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    institution: "",
    designation: "",
    country: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMembershipSelect = (membership) => {
    setSelectedMembership(membership);
    setSubmitted(false);

    setTimeout(() => {
      document.getElementById("membership-application")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedMembership) {
      alert("Please select a membership category first.");
      return;
    }

    // Frontend demo only. Connect your registration/payment API here.
    setSubmitted(true);
  };

  return (
    <main className="bm-page">

      {/* HERO SECTION */}
      <section className="bm-hero">
        <div className="bm-hero-pattern"></div>

        <div className="bm-hero-container">
          <div className="bm-hero-content">
            <span className="bm-eyebrow">
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              Become a <span>Member</span>
            </h1>

            <div className="bm-hero-subtitle">
              <span>SNCC - INDIA</span>
              <span className="bm-hero-badge">MEMBERSHIP</span>
            </div>

            <p>
              Join a professional community dedicated to advancing
              neurocritical care through education, research,
              collaboration and clinical excellence.
            </p>

            <div className="bm-hero-points">
              <span><ShieldCheck size={17} /> Professional Community</span>
              <span><Award size={17} /> Academic Excellence</span>
            </div>
          </div>

          <div className="bm-hero-art">
            <div className="bm-art-circle bm-art-circle-one"></div>
            <div className="bm-art-circle bm-art-circle-two"></div>

            <div className="bm-art-icon">
              <Stethoscope size={82} strokeWidth={1.2} />
              <span>SNCC INDIA</span>
              <small>UNITED FOR BETTER CARE</small>
            </div>
          </div>
        </div>

        <div className="bm-hero-bottom"></div>
      </section>

      {/* MEMBERSHIP CARDS */}
      <section className="bm-membership-section">
        <div className="bm-container">

          <div className="bm-section-heading">
            <span className="bm-section-label">JOIN OUR COMMUNITY</span>
            <h2>Choose Your <span>Membership</span></h2>
            <p>
              Select the membership category that best describes
              your professional or academic status.
            </p>
          </div>

          <div className="bm-membership-grid">
            {membershipCategories.map((membership) => {
              const Icon = membership.icon;
              const isSelected = selectedMembership?.id === membership.id;

              return (
                <article
                  className={`bm-membership-card ${isSelected ? "bm-selected" : ""}`}
                  key={membership.id}
                >
                  <div className="bm-card-navy">
                    <div className="bm-card-icon">
                      <Icon size={31} strokeWidth={1.7} />
                    </div>

                    <div className="bm-card-title">
                      <h3>{membership.title}</h3>
                      <p>{membership.region}</p>
                    </div>

                    <span className="bm-card-watermark">
                      SNCC
                    </span>
                  </div>

                  <div className="bm-card-body">
                    <p className="bm-card-description">
                      {membership.description}
                    </p>

                    <div className="bm-price">
                      <span>INR</span>
                      {membership.price.toLocaleString("en-IN")}/-
                    </div>

                    <button
                      type="button"
                      className="bm-apply-button"
                      onClick={() => handleMembershipSelect(membership)}
                    >
                      <span>Become a Member</span>
                      <span className="bm-button-arrow">
                        <ArrowRight size={21} />
                      </span>
                    </button>

                    <div className="bm-card-footer">
                      <ShieldCheck size={15} />
                      <span>SNCC - INDIA MEMBERSHIP</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="bm-benefits-section">
        <div className="bm-container bm-benefits-container">

          <div className="bm-benefits-content">
            <span className="bm-section-label">WHY JOIN SNCC?</span>

            <h2>
              Be Part of a <span>Professional Community</span>
            </h2>

            <p>
              Become part of a collaborative platform that supports
              learning, professional development and advancement
              in neurocritical care.
            </p>

            <div className="bm-benefits-list">
              {benefits.map((benefit, index) => (
                <div className="bm-benefit-item" key={index}>
                  <CheckCircle2 size={20} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bm-benefits-visual">
            <div className="bm-benefit-main-icon">
              <Users size={70} strokeWidth={1.3} />
            </div>
            <div className="bm-benefit-visual-text">
              <span>SNCC INDIA</span>
              <h3>Knowledge. Collaboration. Excellence.</h3>
              <p>Working together for better neurocritical care.</p>
            </div>
            <div className="bm-benefit-decoration"></div>
          </div>

        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="bm-form-section" id="membership-application">
        <div className="bm-container">

          <div className="bm-section-heading">
            <span className="bm-section-label">MEMBERSHIP REGISTRATION</span>
            <h2>Membership <span>Application Form</span></h2>
            <p>
              Fill in your details to begin your SNCC India membership application.
            </p>
          </div>

          <div className="bm-form-layout">

            <div className="bm-form-card">
              <div className="bm-form-card-heading">
                <div className="bm-form-heading-icon">
                  <UserRound size={24} />
                </div>

                <div>
                  <h3>Personal Information</h3>
                  <p>Please provide your correct details.</p>
                </div>
              </div>

              {submitted ? (
                <div className="bm-success-message">
                  <CheckCircle2 size={55} />
                  <h3>Application Details Submitted!</h3>
                  <p>
                    Your form has been submitted in this frontend demo.
                    Connect your registration API to save applications.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="bm-form-grid">

                    <div className="bm-field bm-full-field">
                      <label>Full Name <span>*</span></label>
                      <div className="bm-input-wrap">
                        <UserRound size={18} />
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Enter your full name"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="bm-field">
                      <label>Email Address <span>*</span></label>
                      <div className="bm-input-wrap">
                        <Mail size={18} />
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter email address"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="bm-field">
                      <label>Mobile Number <span>*</span></label>
                      <div className="bm-input-wrap">
                        <Phone size={18} />
                        <input
                          type="tel"
                          name="mobile"
                          placeholder="Enter mobile number"
                          value={formData.mobile}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="bm-field">
                      <label>Institution / Hospital</label>
                      <div className="bm-input-wrap">
                        <Building2 size={18} />
                        <input
                          type="text"
                          name="institution"
                          placeholder="Hospital or institution"
                          value={formData.institution}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="bm-field">
                      <label>Designation</label>
                      <div className="bm-input-wrap">
                        <Award size={18} />
                        <input
                          type="text"
                          name="designation"
                          placeholder="Enter your designation"
                          value={formData.designation}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="bm-field">
                      <label>Country <span>*</span></label>
                      <div className="bm-input-wrap">
                        <MapPin size={18} />
                        <input
                          type="text"
                          name="country"
                          placeholder="Enter your country"
                          value={formData.country}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="bm-field">
                      <label>Create Password <span>*</span></label>
                      <div className="bm-input-wrap">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          className="bm-password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                      </div>
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="bm-submit-button"
                    disabled={!selectedMembership}
                  >
                    Submit Application
                    <ArrowRight size={19} />
                  </button>
                </form>
              )}
            </div>

            {/* SELECTED MEMBERSHIP SUMMARY */}
            <aside className="bm-summary-card">
              <div className="bm-summary-top">
                <span>YOUR MEMBERSHIP</span>
                <ShieldCheck size={25} />
              </div>

              {selectedMembership ? (
                <>
                  <div className="bm-summary-icon">
                    {React.createElement(selectedMembership.icon, {
                      size: 35,
                    })}
                  </div>

                  <h3>{selectedMembership.title}</h3>
                  <p>{selectedMembership.region}</p>

                  <div className="bm-summary-divider"></div>

                  <div className="bm-summary-price-label">
                    Membership Fee
                  </div>

                  <div className="bm-summary-price">
                    ₹{selectedMembership.price.toLocaleString("en-IN")}
                  </div>

                  <div className="bm-summary-note">
                    <CheckCircle2 size={17} />
                    Selected membership category
                  </div>
                </>
              ) : (
                <div className="bm-summary-empty">
                  <Users size={45} />
                  <h3>Select a Membership</h3>
                  <p>
                    Choose one of the membership categories above
                    to see its details and fee here.
                  </p>
                </div>
              )}

              <div className="bm-summary-footer">
                SOCIETY OF NEUROCRITICAL CARE
                <strong>SNCC - INDIA</strong>
              </div>
            </aside>

          </div>
        </div>
      </section>

    </main>
  );
}
