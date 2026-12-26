import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-about">
          <div className="footer-brand">
            <img src="/images/sncc-logo.webp" alt="SNCC logo" />
            <div>Society of<br /><strong>Neurocritical Care</strong><small>(SNCC-INDIA)</small></div>
          </div>
          <p><strong>Society of Neurocritical Care was established in 2018.</strong> The society brings together neurointensivists, neuroanaesthetists, neurologists, neurosurgeons, nurses and allied healthcare professionals to advance neurocritical care through education, research and collaboration.</p>
          <Link to="/contact" className="footer-contact-button">Contact Us</Link>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <p><MapPin size={17} /> The Society of Neurocritical Care – SNCC, J-3, Vikaspuri West, New Delhi, Delhi 110018, India.</p>
          <p><Mail size={17} /> indiasncc@gmail.com</p>
          <p><Phone size={17} /> Mon to Sat: 7:30 AM to 8:00 PM</p>
        </div>

        <div className="footer-column footer-links">
          <h3>Services Links</h3>
          <Link to="/events/annual-conferences">Event</Link>
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about-us">About Us</Link>
          <Link to="/college/board">Our College</Link>
          <Link to="/gallery">Our Gallery</Link>
          <Link to="/publications/axone">Publications</Link>
          <Link to="/events/endorsed-meetings">Endorsed Meetings</Link>
        </div>

        <div className="footer-column footer-newsletter">
          <h3>Subscribe Us</h3>
          <p>Subscribe to our newsletter to receive SNCC updates and announcements.</p>
          <form onSubmit={(event) => event.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="Email address" required />
            <button type="submit" aria-label="Subscribe"><Send size={17} /></button>
          </form>
          <div className="footer-social"><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a><a href="https://www.youtube.com/" aria-label="YouTube">▶</a><a href="https://x.com/" aria-label="X">𝕏</a></div>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Society of Neurocritical Care (SNCC-India). All rights reserved.</div>
    </footer>
  );
}
