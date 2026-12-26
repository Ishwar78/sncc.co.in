
import React from "react";
import {
  MapPin,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  Navigation,
  Globe2,
  HeartHandshake
} from "lucide-react";
import "./Contact.css";

const address =
  "The Society of Neurocritical Care – SNCC, J-3, Vikaspuri, Vikaspuri West, New Delhi, Delhi 110018, India";

const mapQuery = encodeURIComponent(address);

const mapUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

const directionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend form only.
    // Connect your backend API here for actual submission.
    alert("Thank you! Please connect the contact API to receive enquiries.");
  };

  return (
    <main className="sncc-contact">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-inner">

          <div className="contact-hero-text">
            <span className="contact-eyebrow">
              <span></span>
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              Let's Start a
              <br />
              <em>Conversation.</em>
            </h1>

            <p>
              Have a question, an idea or an opportunity to collaborate?
              We are always happy to connect with you.
            </p>

            <a href="#contact-main" className="contact-hero-btn">
              Get in Touch
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-hero-art">
            <div className="contact-art-circle">
              <HeartHandshake size={90} strokeWidth={0.8} />
            </div>
            <span className="contact-art-star star-one">✳</span>
            <span className="contact-art-star star-two">✦</span>
            <div className="contact-art-caption">
              <span>CONNECT</span>
              <strong>Collaborate. Care. Grow.</strong>
            </div>
          </div>

        </div>

        <div className="contact-hero-footer">
          <span>WE WOULD LOVE TO HEAR FROM YOU</span>
          <span>SNCC INDIA · CONTACT</span>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="contact-main" id="contact-main">

        <div className="contact-section-heading">
          <span className="contact-small-label">
            <span></span> GET IN TOUCH
          </span>

          <h2>
            We're Here to <em>Help.</em>
          </h2>

          <p>
            Reach out to us for membership, academic programmes,
            collaborations and general enquiries.
          </p>
        </div>

        <div className="contact-layout">

          {/* LEFT - FORM */}
          <div className="contact-form-panel">

            <div className="contact-form-heading">
              <div>
                <span className="form-label">SEND US A MESSAGE</span>
                <h3>Write to SNCC</h3>
              </div>

              <div className="form-icon">
                <Send size={23} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Subject *</label>
                  <select id="contact-subject" required defaultValue="">
                    <option value="" disabled>Select an enquiry</option>
                    <option value="Membership">Membership</option>
                    <option value="Academic Programme">Academic Programme</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Conference">Conference</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  rows="6"
                  placeholder="Tell us how we can help you..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <ArrowUpRight size={19} />
              </button>

              <p className="contact-form-note">
                <span>✦</span>
                We appreciate your interest in SNCC India.
              </p>

            </form>
          </div>

          {/* RIGHT - CONTACT DETAILS */}
          <div className="contact-info-panel">

            <div className="contact-info-heading">
              <span className="form-label">OUR CONTACT DETAILS</span>
              <h3>Find Us Here.</h3>
              <p>
                Connect with the Society of Neurocritical Care.
              </p>
            </div>

            {/* ADDRESS */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={22} />
              </div>

              <div className="contact-info-text">
                <span>OUR LOCATION</span>
                <h4>SNCC Office</h4>
                <p>
                  The Society of Neurocritical Care – SNCC,
                  J-3, Vikaspuri, Vikaspuri West,
                  New Delhi, Delhi 110018
                  (State Code: 7), India.
                </p>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* EMAIL */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={22} />
              </div>

              <div className="contact-info-text">
                <span>EMAIL US</span>
                <h4>General Enquiries</h4>
                <a href="mailto:indiasncc@gmail.com">
                  indiasncc@gmail.com
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* OFFICE HOURS */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Clock size={22} />
              </div>

              <div className="contact-info-text">
                <span>OFFICE HOURS</span>
                <h4>Monday to Saturday</h4>
                <p>9:00 AM to 8:00 PM</p>
              </div>
            </div>

            {/* MAP */}
            <div className="contact-map-card">
              <div className="contact-map-heading">
                <div>
                  <span>VISIT OUR OFFICE</span>
                  <h4>Find Us on Map</h4>
                </div>

                <Navigation size={21} />
              </div>

              <div className="contact-map-frame">
                <iframe
                  title="SNCC Office Location"
                  src={mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map-link"
              >
                Open Google Maps
                <ArrowUpRight size={17} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="contact-bottom">
        <div className="contact-bottom-icon">
          <Globe2 size={30} />
        </div>

        <div>
          <span>TOGETHER WE MAKE A DIFFERENCE</span>
          <h3>
            Advancing Neurocritical Care, Together.
          </h3>
        </div>

        <a href="mailto:indiasncc@gmail.com">
          Contact SNCC <ArrowUpRight size={18} />
        </a>
      </section>

    </main>
  );
}
