
import React from "react";
import {
  Users,
  Award,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import "./FounderMembers.css";

export default function FounderMembers() {
  const founders = [
    {
      id: 1,
      name: "Dr. Yatin Mehta",
      image: "/founder/Yatin-Mehta.jpg",
    },
    {
      id: 2,
      name: "Dr. V P Singh",
      image: "/founder/b.jpg",
    },
    {
      id: 3,
      name: "Dr. Harsh Sapra",
      image: "/founder/HARSH-SAPRA.jpg",
    },
    {
      id: 4,
      name: "Dr. S Manikandan",
      image: "/founder/d.jpg",
    },
    {
      id: 5,
      name: "Dr. Yash Javeri",
      image: "/founder/YASH-JHAVERI.jpg",
    },
    {
      id: 6,
      name: "Dr. Gavurav Kakkar",
      image: "/founder/GAURAV-KAKKAR.jpg",
    },
    {
      id: 7,
      name: "Dr. Kapil Zirpe",
      image: "/founder/KAPIL-ZIRPE.jpg",
    },
    {
      id: 8,
      name: "Dr. Swagata Tripathy",
      image: "/founder/n.jpg",
    },
    {
      id: 9,
      name: "Dr. Vasudha Singhal",
      image: "/founder/VASUDHA_headshot1.jpg",
    },
    {
      id: 10,
      name: "Dr. Sridhar Nagaiyan",
      image: "/founder/SRIDHAR.jpg",
    },
    {
      id: 11,
      name: "Dr. Nidhi Gupta",
      image: "/founder/nidhi.jpg",
    },
    {
      id: 12,
      name: "Dr. Pravin Amin",
      image: "/founder/pravin.jpg",
    },
  ];

  return (
    <main className="founder-page">

      {/* HERO SECTION */}
      <section className="founder-hero">
        <div className="founder-hero-decoration founder-decoration-one"></div>
        <div className="founder-hero-decoration founder-decoration-two"></div>

        <div className="founder-hero-inner">

          <div className="founder-hero-left">

            <div className="founder-hero-icon">
              <Users size={42} />
            </div>

            <div className="founder-hero-divider"></div>

            <div className="founder-hero-content">

              <span className="founder-eyebrow">
                SOCIETY OF NEUROCRITICAL CARE
              </span>

              <h1>
                Founder <span>Members</span>
              </h1>

              <div className="founder-hero-subtitle">
                <span>SNCC - INDIA</span>

                <span className="founder-official-badge">
                  OUR FOUNDERS
                </span>
              </div>

              <p>
                Honouring the distinguished members whose vision and
                dedication helped establish the Society of Neurocritical Care.
              </p>

              <div className="founder-hero-meta">
                <span>
                  <ShieldCheck size={16} />
                  Founding Members
                </span>

                <i></i>

                <span>
                  <Award size={16} />
                  Excellence & Leadership
                </span>
              </div>

            </div>
          </div>

          <div className="founder-hero-right">
            <div className="founder-hero-emblem">
              <Stethoscope size={76} strokeWidth={1.1} />
              <span>FOUNDATION</span>
              <small>LEADERSHIP • VISION • DEDICATION</small>
            </div>
          </div>

        </div>

        <div className="founder-hero-bottom"></div>
      </section>

      {/* MEMBERS SECTION */}
      <section className="founder-section">

        <div className="founder-container">

          {/* INTRODUCTION */}
          <div className="founder-intro">

            <div className="founder-intro-heading">

              <span className="founder-section-label">
                THE PEOPLE BEHIND OUR FOUNDATION
              </span>

              <h2>
                Our Distinguished <span>Founding Members</span>
              </h2>

              <p>
                Recognising the dedicated professionals who contributed
                to the foundation and growth of the Society of
                Neurocritical Care.
              </p>

            </div>

            <div className="founder-total-box">

              <div className="founder-total-icon">
                <Users size={25} />
              </div>

              <div>
                <strong>
                  {founders.length.toString().padStart(2, "0")}
                </strong>

                <span>FOUNDING MEMBERS</span>
              </div>

            </div>

          </div>

          {/* SECTION TITLE */}
          <div className="founder-list-heading">

            <span className="founder-heading-line"></span>

            <div>
              <span>OUR ESTEEMED MEMBERS</span>
              <h3>Meet Our Founders</h3>
            </div>

            <span className="founder-heading-line"></span>

          </div>

          {/* FOUNDER CARDS */}
          <div className="founder-grid">

            {founders.map((founder, index) => (

              <article className="founder-card" key={founder.id}>

                {/* NAVY CURVED TOP */}
                <div className="founder-card-top">

                  <span className="founder-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="founder-card-decoration">
                    <Award size={17} />
                  </div>

                </div>

                {/* PROFILE IMAGE */}
                <div className="founder-image-frame">

                  <div className="founder-image-inner">

                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="founder-image"
                      loading="lazy"
                    />

                  </div>

                </div>

                {/* MEMBER DETAILS */}
                <div className="founder-info">

                  <h3>{founder.name}</h3>

                  <span className="founder-member-badge">
                    Founding Member
                  </span>

                  <div className="founder-card-footer">
                    <span>SNCC - INDIA</span>
                    <ShieldCheck size={15} />
                  </div>

                </div>

              </article>

            ))}

          </div>

          {/* BOTTOM BANNER */}
          <div className="founder-bottom-banner">

            <div className="founder-bottom-icon">
              <Award size={32} />
            </div>

            <div className="founder-bottom-content">

              <span>OUR FOUNDATION • OUR STRENGTH</span>

              <h3>
                Celebrating Vision, Dedication & Leadership
              </h3>

              <p>
                We honour our founding members for their valuable
                contribution towards building a collaborative community
                dedicated to advancing neurocritical care.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
