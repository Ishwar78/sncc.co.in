
import React from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Award,
  ShieldCheck,
  Stethoscope,
  Crown,
  BriefcaseBusiness,
} from "lucide-react";

import "./BoardMembers.css";

const officeBearers = [
  {
    name: "Dr Gaurav Kakkar",
    position: "President",
    image: "/board/Dr Gaurav Kakkar.jpeg",
  },
  {
    name: "Dr Shalini Nair",
    position: "Secretary",
    image: "/board/Shalini Nair.jpeg",
  },
  {
    name: "Dr Vasudha Singhal",
    position: "Vice President",
    image: "/board/Dr Vasudha Singhal.jpeg",
  },
  {
    name: "Dr Kiranpreet Kaur",
    position: "Vice President",
    image: "/board/Kiranpreet Kaur.jpeg",
  },
  {
    name: "Dr Devachandran",
    position: "Treasurer",
    image: "/board/Dr Devachandran.jpeg",
  },
];

const executiveMembers = [
  {
    name: "Dr. Sunil Karanth",
    image: "/board/Dr Sunil Karanth.png",
  },
  {
    name: "Dr. Gunadhar Padhi",
    image: "/board/Dr. Gunadhar Padhi.jpg",
  },
  {
    name: "Dr. Vishal Kumar",
    image: "/board/Dr Vishal Kumar.jpeg",
  },
  {
    name: "Dr. Chaitanya JS",
    image: "/board/Dr. Chaitanya JS.jpeg",
  },
  {
    name: "Dr. Ravi Jain",
    image: "/board/DR. Ravi Jain.jpeg",
  },
  {
    name: "Dr. Vivekananthan P",
    image: "/board/Dr. Vivekananthan Ps.jpeg",
  },
  {
    name: "Dr. Jay Prakash",
    image: "/board/Dr Jay Prakash.jpeg",
  },
  {
    name: "Dr. Ramanan Rajagopal",
    image: "/board/Dr Ramanan Rajagopal.jpeg",
  },
  {
    name: "Dr. Saurabh Bhargava",
    image: "/board/Dr Saurabh Bhargava.jpeg",
  },
  {
    name: "Dr. Col Shamik Paul",
    image: "/board/Dr. Col Shamik Paul.jpeg",
  },
  {
    name: "Dr. Anand Tewari",
    image: "/board/Dr Anand Tewari.jpeg",
  },
];

const coOptedMembers = [
  {
    name: "Dr Harsh Sapra",
    image: "/board/Dr Harsh Sapra.jpg",
  },
  {
    name: "Dr Kapil Zirpe",
    image: "/board/Dr Kapil Zirpes.jpeg",
  },
  {
    name: "Dr Hemanshu Prabhakar",
    image: "/board/Dr Hemanshu.jpeg",
  },
  {
    name: "Dr. Prashant Kumar",
    position: "Immediate Past President",
    image: "/board/Dr. Prashant Kumar.jpeg",
  },
  {
    name: "Dr Yash Zaveri",
    position: "Immediate Past Secretary",
    image: "/board/Dr Yash Zaveri.jpg",
  },
];

/* MEMBER CARD */

function MemberCard({ member, index }) {
  return (
    <article className="board-member-card">

      <div className="board-card-top">
        <span className="board-card-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="board-card-icon">
          <Award size={18} />
        </span>
      </div>

      <div className="board-member-image-wrap">
        <div className="board-member-image">
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.parentElement.classList.add(
                "board-image-fallback"
              );
            }}
          />

          <div className="board-image-fallback-icon">
            <Stethoscope size={38} />
          </div>
        </div>
      </div>

      <div className="board-member-info">
        <h3>{member.name}</h3>

        {member.position ? (
          <span className="board-member-position">
            {member.position}
          </span>
        ) : (
          <span className="board-member-position">
            Executive Member
          </span>
        )}

        <div className="board-card-footer">
          <span>SNCC - INDIA</span>
          <ShieldCheck size={16} />
        </div>
      </div>

    </article>
  );
}

/* SECTION COMPONENT */

function BoardSection({
  title,
  subtitle,
  members,
  type,
  icon: Icon,
}) {
  return (
    <section className={`board-section ${type}`}>

      <div className="board-container">

        <div className="board-section-heading">

          <div className="board-section-icon">
            <Icon size={25} />
          </div>

          <div className="board-section-heading-text">
            <span>SNCC INDIA • LEADERSHIP</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          <div className="board-member-count">
            <strong>
              {String(members.length).padStart(2, "0")}
            </strong>
            <span>MEMBERS</span>
          </div>

        </div>

        <div className="board-members-grid">
          {members.map((member, index) => (
            <MemberCard
              key={member.name}
              member={member}
              index={index}
            />
          ))}
        </div>

      </div>

    </section>
  );
}

/* MAIN PAGE */

export default function BoardMembers() {
  return (
    <main className="boardMembers-page">

      {/* HERO SECTION */}
      <section className="board-hero">

        <div className="board-hero-circle board-circle-one"></div>
        <div className="board-hero-circle board-circle-two"></div>

        <div className="board-hero-inner">

          <div className="board-hero-symbol">
            <Users size={42} />
          </div>

          <div className="board-hero-divider"></div>

          <div className="board-hero-content">

            <span className="board-eyebrow">
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              Board <span>Members</span>
            </h1>

            <div className="board-hero-subtitle">
              <span>SNCC - INDIA</span>
              <span className="board-official-badge">
                OUR LEADERSHIP
              </span>
            </div>

            <p>
              Meet the dedicated professionals guiding SNCC India
              towards excellence in neurocritical care, education
              and research.
            </p>

            <div className="board-hero-meta">
              <span>
                <ShieldCheck size={16} />
                Trusted Leadership
              </span>

              <i></i>

              <span>
                <Award size={16} />
                Clinical Excellence
              </span>
            </div>

          </div>

          <div className="board-hero-right">
            <div className="board-hero-emblem">
              <Stethoscope size={75} strokeWidth={1.1} />
              <span>LEADERSHIP</span>
              <small>UNITY • SERVICE • EXCELLENCE</small>
            </div>
          </div>

        </div>

        <div className="board-hero-bottom"></div>

      </section>

      {/* BREADCRUMB */}
      <div className="board-container">
        <div className="board-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>Board Members</strong>
        </div>
      </div>

      {/* INTRODUCTION */}
      <section className="board-intro">
        <div className="board-container">

          <span className="board-intro-label">
            OUR PEOPLE • OUR STRENGTH
          </span>

          <h2>
            Meet the People Behind <span>SNCC India</span>
          </h2>

          <p>
            Our board brings together experienced professionals
            committed to strengthening neurocritical care through
            leadership, collaboration, education and research.
          </p>

          <div className="board-intro-stats">

            <div className="board-stat">
              <Users size={23} />
              <div>
                <strong>
                  {officeBearers.length +
                    executiveMembers.length +
                    coOptedMembers.length}
                </strong>
                <span>Total Board Members</span>
              </div>
            </div>

            <div className="board-stat">
              <Crown size={23} />
              <div>
                <strong>{officeBearers.length}</strong>
                <span>Office Bearers</span>
              </div>
            </div>

            <div className="board-stat">
              <BriefcaseBusiness size={23} />
              <div>
                <strong>{executiveMembers.length}</strong>
                <span>Executive Members</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* OFFICE BEARERS */}
      <BoardSection
        title="Office Bearers"
        subtitle="Meet the leadership team of SNCC India"
        members={officeBearers}
        type="office-bearers-section"
        icon={Crown}
      />

      {/* EXECUTIVE MEMBERS */}
      <BoardSection
        title="Executive Committee Members"
        subtitle="Professionals contributing to the growth and development of the society"
        members={executiveMembers}
        type="executive-section"
        icon={Users}
      />

      {/* CO-OPTED MEMBERS */}
      <BoardSection
        title="Co-Opted Members"
        subtitle="Experienced professionals supporting the society's vision"
        members={coOptedMembers}
        type="coopted-section"
        icon={Award}
      />

      {/* BOTTOM CTA */}
      <section className="board-bottom-cta">
        <div className="board-bottom-icon">
          <Stethoscope size={35} />
        </div>

        <div className="board-bottom-content">
          <span>SNCC INDIA • OUR COMMITMENT</span>

          <h2>
            Working Together for Better Neurocritical Care
          </h2>

          <p>
            Building a stronger community through collaboration,
            knowledge and clinical excellence.
          </p>
        </div>

        <Link to="/contact" className="board-contact-button">
          Contact SNCC <span>→</span>
        </Link>
      </section>

    </main>
  );
}
