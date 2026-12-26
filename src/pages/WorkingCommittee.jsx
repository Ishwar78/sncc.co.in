
import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Award,
  ShieldCheck,
  Stethoscope,
  UserRound,
  ArrowRight,
  ClipboardList,
} from "lucide-react";

import "./WorkingCommittee.css";

const committees = [
  {
    title: "Guidelines Committee",
    chair: "Dr Yash Javeri",
    members: [
      "Dr Sunil Karanth",
      "Dr Kiranpreet Kaur",
      "Dr Gunadhar Padhi",
      "Dr Ravi Jain",
      "Dr Saurabh Bhargava",
      "Dr Jay Prakash",
      "Dr Anand Tewari",
      "Dr Gaurav Kakkar",
    ],
  },
  {
    title: "Credentialing Committee",
    chair: "Immediate Past President - Dr Prashant Kumar",
    members: [
      "Dr Harsh Sapra",
      "Dr Kapil Zirpe",
      "Dr Mathew Joseph",
      "Dr Manikandan",
    ],
  },
  {
    title: "Scientific & Endorsement Committee",
    chair: "Dr Devachandran",
    members: [
      "Dr Shalini Nair",
      "Dr Vasudha Singhal",
      "Dr Vivekananthan",
      "Dr Ankur Luthra",
      "Dr Vishal Kumar",
      "Dr Ramanan",
    ],
  },
  {
    title: "Website & Social Media",
    chair: "Dr Kiranpreet",
    members: [
      "Dr Vasudha",
      "Dr Vishal Kumar",
      "Dr Shamik Paul",
    ],
  },
  {
    title: "Newsletter Committee",
    chair: "Dr Birender / Dr Chaitanya",
    members: [
      "Dr Angel",
      "Dr Prajakta",
      "Dr Bhavna",
      "Dr Ranjith",
    ],
  },
  {
    title: "Disciplinary Committee",
    chair: "President",
    members: [
      "Dr Zirpe",
      "Dr Prashant Kumar",
      "Dr Hemanshu",
      "Dr Nakra",
    ],
  },
  {
    title: "ISCCM / National Society Liaison",
    chair: "Dr Jay Prakash",
    members: [
      "Dr Sapra",
      "Dr Zirpe",
      "Dr Prashant Kumar",
      "Dr Gaurav Kakkar",
    ],
  },
  {
    title: "International Liaison",
    chair: null,
    members: [
      "Dr Kakkar",
      "Dr Sapra",
      "Dr Zirpe",
    ],
  },
];

function CommitteeCard({ committee, index }) {
  return (
    <article className="wc-card">

      <div className="wc-card-header">
        <div className="wc-card-icon">
          <Stethoscope size={28} />
        </div>

        <span className="wc-card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="wc-card-title">
        <span className="wc-small-label">SNCC INDIA COMMITTEE</span>
        <h3>{committee.title}</h3>
        <div className="wc-title-line"></div>
      </div>

      {committee.chair && (
        <div className="wc-chair-box">
          <div className="wc-chair-icon">
            <Award size={23} />
          </div>

          <div className="wc-chair-details">
            <span>COMMITTEE CHAIR</span>
            <strong>{committee.chair}</strong>
          </div>
        </div>
      )}

      <div className="wc-members-area">
        <div className="wc-members-heading">
          <div className="wc-members-heading-left">
            <Users size={20} />
            <h4>Committee Members</h4>
          </div>

          <span className="wc-member-count">
            {String(committee.members.length).padStart(2, "0")}
          </span>
        </div>

        <ul className="wc-members-list">
          {committee.members.map((member, memberIndex) => (
            <li key={`${member}-${memberIndex}`}>
              <span className="wc-member-check">
                <ShieldCheck size={16} />
              </span>
              <span>{member}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="wc-card-footer">
        <span>SOCIETY OF NEUROCRITICAL CARE</span>
        <ShieldCheck size={17} />
      </div>

    </article>
  );
}

export default function WorkingCommittee() {
  return (
    <main className="workingCommittee-page">

      {/* HERO SECTION */}
      <section className="wc-hero">
        <div className="wc-hero-circle wc-circle-one"></div>
        <div className="wc-hero-circle wc-circle-two"></div>

        <div className="wc-hero-inner">

          <div className="wc-hero-icon">
            <Users size={48} />
          </div>

          <div className="wc-hero-divider"></div>

          <div className="wc-hero-content">
            <span className="wc-hero-eyebrow">
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              Working <span>Committee</span>
            </h1>

            <div className="wc-hero-subtitle">
              <span>SNCC - INDIA</span>
              <span className="wc-hero-badge">
                OUR TEAMS
              </span>
            </div>

            <p>
              Meet the dedicated committees working together to
              strengthen neurocritical care through education,
              research and professional collaboration.
            </p>

            <div className="wc-hero-meta">
              <span>
                <ShieldCheck size={17} />
                Professional Leadership
              </span>

              <i></i>

              <span>
                <Award size={17} />
                Excellence & Collaboration
              </span>
            </div>
          </div>

          <div className="wc-hero-right">
            <div className="wc-hero-emblem">
              <Stethoscope size={85} strokeWidth={1.1} />
              <span>TEAMWORK</span>
              <small>KNOWLEDGE • SERVICE • EXCELLENCE</small>
            </div>
          </div>

        </div>

        <div className="wc-hero-bottom"></div>
      </section>

      {/* MAIN CONTENT */}
      <div className="wc-container">

        {/* BREADCRUMB */}
        <div className="wc-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>Working Committee</strong>
        </div>

        {/* INTRODUCTION */}
        <section className="wc-intro">

          <div className="wc-intro-content">
            <span className="wc-section-tag">
              OUR ORGANIZATION
            </span>

            <h2>
              Committees & <span>Responsibilities</span>
            </h2>

            <p>
              Our working committees bring together experienced
              professionals who contribute to the academic,
              organizational and professional development of
              the Society of Neurocritical Care.
            </p>
          </div>

          <div className="wc-total-box">
            <div className="wc-total-icon">
              <ClipboardList size={27} />
            </div>

            <div>
              <strong>
                {String(committees.length).padStart(2, "0")}
              </strong>
              <span>ACTIVE COMMITTEES</span>
            </div>
          </div>

        </section>

        {/* SECTION HEADING */}
        <section className="wc-committees-section">

          <div className="wc-section-heading">
            <div>
              <span>OUR ESTEEMED TEAMS</span>
              <h2>Working Committees</h2>
              <p>
                Meet the people contributing to our society's mission.
              </p>
            </div>

            <div className="wc-heading-decoration">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          {/* COMMITTEE CARDS */}
          <div className="wc-grid">
            {committees.map((committee, index) => (
              <CommitteeCard
                key={committee.title}
                committee={committee}
                index={index}
              />
            ))}
          </div>

        </section>

        {/* BOTTOM BANNER */}
        <section className="wc-contact-banner">

          <div className="wc-contact-icon">
            <Award size={34} />
          </div>

          <div className="wc-contact-content">
            <span>OUR FOUNDATION • OUR STRENGTH</span>

            <h2>
              Together, We Advance Neurocritical Care
            </h2>

            <p>
              Working collectively towards better standards,
              education, research and professional excellence.
            </p>
          </div>

          <Link to="/contact" className="wc-contact-btn">
            Contact Us <ArrowRight size={19} />
          </Link>

        </section>

      </div>
    </main>
  );
}
