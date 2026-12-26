
import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Award,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import "./CollegeBoard.css";

// Office Bearers
const officeBearers = [
  {
    name: "Dr Col (R) Monish Nakra",
    designation: "Vice Chancellor",
    image: "MonishNakra.jpeg",
  },
  {
    name: "Dr Ankur Luthra",
    designation: "College Secretary",
    image: "ankur-luthara.jpeg",
  },
];

// College Board Members
const members = [
  {
    name: "Dr. Birender Poul",
    image: "Birender Poul.jpeg",
  },
  {
    name: "Dr. Atul Philips",
    image: "Atul Philips.jpeg",
  },
  {
    name: "Dr. Senthil Nathan",
    image: "Senthil Nathans.jpeg",
  },
  {
    name: "Dr. Suhail Siddiqui",
    image: "Suhail Siddiqui.jpeg",
  },
  {
    name: "Dr. Shabbar H. K. Joad",
    image: "Shabbar Johads.jpeg",
  },
  {
    name: "Dr. Nidhi Singh",
    image: "Nidhi Singh.jpeg",
  },
  {
    name: "Dr. (Prof.) Uma Hariharan",
    image: "Uma Hariharan.jpeg",
  },
  {
    name: "Dr. Rohit",
    image: "Rohit-gupta.jpeg",
  },
  {
    name: "Dr. Sulekha Saxena",
    image: "Sulekha Saxena.jpeg",
  },
  {
    name: "Dr. Prajakta S Lanjewar",
    image: "Prajakta S Lanjewar.jpeg",
  },
  {
    name: "Dr. Angel",
    image: "Dr Angel.jpeg",
  },
  {
    name: "Dr. Bhavana Pinnaka",
    image: "Bhavana Pinnaka.jpeg",
  },
  {
    name: "Dr. Ranjith H K",
    image: "Ranjith H K.jpeg",
  },
];

// Reusable Member Card
function MemberCard({ member, index, isOfficeBearer = false }) {
  return (
    <article
      className={`college-member-card ${
        isOfficeBearer ? "office-bearer-card" : ""
      }`}
    >
      {/* Navy Curved Header */}
      <div className="college-card-header">
        <span className="college-card-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="college-card-header-icon">
          <Award size={19} />
        </span>

        <div className="college-card-wave"></div>
      </div>

      {/* Profile Image */}
      <div className="college-member-image">
        <img
          src={`/clg/${member.image}`}
          alt={member.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.opacity = "0";
          }}
        />

        <span className="college-image-ring"></span>
      </div>

      {/* Member Details */}
      <div className="college-member-info">
        <h3>{member.name}</h3>

        <span className="college-member-designation">
          {member.designation || "College Board Member"}
        </span>

        <div className="college-member-footer">
          <span>SNCC - INDIA</span>
          <ShieldCheck size={16} />
        </div>
      </div>

      <div className="college-card-bottom-line"></div>
    </article>
  );
}

// Reusable Section
function BoardSection({
  title,
  subtitle,
  members,
  type,
  isOfficeBearer = false,
}) {
  return (
    <section className={`college-board-section ${type}`}>
      <div className="college-section-heading">
        <div className="college-section-heading-left">
          <span className="college-section-eyebrow">
            {isOfficeBearer ? "OUR LEADERSHIP" : "OUR PROFESSIONAL COMMUNITY"}
          </span>

          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <div className="college-heading-count">
          <strong>{String(members.length).padStart(2, "0")}</strong>
          <span>MEMBERS</span>
        </div>
      </div>

      <div className="college-members-grid">
        {members.map((member, index) => (
          <MemberCard
            key={member.name}
            member={member}
            index={index}
            isOfficeBearer={isOfficeBearer}
          />
        ))}
      </div>
    </section>
  );
}

export default function CollegeBoard() {
  return (
    <main className="collegeBoard-page">

      {/* HERO SECTION */}
      <section className="college-hero">
        <div className="college-hero-decoration college-decoration-one"></div>
        <div className="college-hero-decoration college-decoration-two"></div>

        <div className="college-hero-content">
          <div className="college-hero-icon">
            <GraduationCap size={35} />
          </div>

          <div className="college-hero-text">
            <span className="college-hero-tag">
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              College <span>Board</span>
            </h1>

            <div className="college-hero-subtitle">
              <span>SNCC - INDIA</span>
              <span className="college-hero-badge">LEADERSHIP</span>
            </div>

            <p>
              Leadership, expertise and excellence in Neurocritical Care
              education and professional development.
            </p>

            <div className="college-hero-meta">
              <span>
                <ShieldCheck size={16} />
                Academic Leadership
              </span>

              <span className="college-meta-divider"></span>

              <span>
                <Award size={16} />
                Professional Excellence
              </span>
            </div>
          </div>
        </div>

        <div className="college-hero-bottom"></div>
      </section>

      <div className="college-container">

        {/* BREADCRUMB */}
        <div className="college-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>College Board</strong>
        </div>

        {/* INTRODUCTION */}
        <section className="college-intro">
          <span className="college-section-eyebrow">
            LEADERSHIP & GOVERNANCE
          </span>

          <h2>
            Meet Our <span>College Board</span>
          </h2>

          <p>
            The College of Neurocritical Care (CNCC) has been established
            by the Society to promote education and training in
            Neurocritical Care. The board brings together experienced
            professionals dedicated to advancing academic excellence,
            research and professional development.
          </p>

          <div className="college-intro-stats">
            <div className="college-stat-item">
              <Users size={23} />
              <div>
                <strong>{officeBearers.length + members.length}</strong>
                <span>BOARD MEMBERS</span>
              </div>
            </div>

            <div className="college-stat-divider"></div>

            <div className="college-stat-item">
              <GraduationCap size={25} />
              <div>
                <strong>CNCC</strong>
                <span>ACADEMIC EXCELLENCE</span>
              </div>
            </div>
          </div>
        </section>

        {/* OFFICE BEARERS */}
        <BoardSection
          title="Office Bearers"
          subtitle="Meet the leadership team of the College of Neurocritical Care"
          members={officeBearers}
          type="office-bearers-section"
          isOfficeBearer={true}
        />

        {/* COLLEGE BOARD MEMBERS */}
        <BoardSection
          title="Board Members"
          subtitle="Experienced professionals contributing to academic growth and development"
          members={members}
          type="college-members-section"
        />

        {/* BOTTOM BANNER */}
        <section className="college-bottom-banner">
          <div className="college-bottom-icon">
            <Award size={34} />
          </div>

          <div className="college-bottom-content">
            <span>COLLEGE OF NEUROCRITICAL CARE</span>

            <h2>
              Building Excellence Through Knowledge & Collaboration
            </h2>

            <p>
              Promoting education, research and excellence in
              Neurocritical Care.
            </p>
          </div>

          <Link to="/contact" className="college-contact-btn">
            Contact SNCC
            <span className="college-btn-arrow">
              <ArrowRight size={18} />
            </span>
          </Link>
        </section>

      </div>
    </main>
  );
}
