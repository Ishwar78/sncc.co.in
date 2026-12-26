
import React from "react";
import {
  CalendarDays,
  MapPin,
  FileText,
  ArrowRight,
  ShieldCheck,
  ClipboardList,
  Building2,
  Clock,
  Download,
  ExternalLink,
  Award,
} from "lucide-react";

import "./MinutesOfAGM.css";

const meetings = [
  {
    id: 1,
    location: "Mumbai",
    date: "21/09/24",
    title: "General Body Meeting",
    type: "Annual General Meeting",
    year: "2024",
    pdf: "/minutes-of-agm/agm-2024.pdf",
  },
];

export default function MinutesOfAGM() {
  return (
    <main className="agm-page">

      {/* HERO */}
      <section className="agm-hero">
        <div className="agm-hero-decoration agm-decoration-one"></div>
        <div className="agm-hero-decoration agm-decoration-two"></div>

        <div className="agm-hero-inner">
          <div className="agm-hero-content">

            <div className="agm-hero-logo">
              <ShieldCheck size={43} />
            </div>

            <div className="agm-hero-divider"></div>

            <div className="agm-hero-text">
              <span className="agm-hero-small">
                SOCIETY OF NEUROCRITICAL CARE
              </span>

              <h1>
                Minutes of <span>AGM</span>
              </h1>

              <div className="agm-hero-subtitle">
                <span>SNCC - INDIA</span>
                <span className="agm-official-pill">
                  OFFICIAL RECORDS
                </span>
              </div>

              <p>
                Official records and proceedings of the Society of
                Neurocritical Care meetings.
              </p>

              <div className="agm-hero-meta">
                <span>
                  <FileText size={16} />
                  Meeting Documentation
                </span>
                <i></i>
                <span>
                  <CalendarDays size={16} />
                  AGM Records
                </span>
              </div>
            </div>
          </div>

          <div className="agm-hero-symbol">
            <ClipboardList size={105} strokeWidth={1} />
            <span>MEETING RECORDS</span>
            <small>TRANSPARENCY • GOVERNANCE • RECORDS</small>
          </div>
        </div>

        <div className="agm-hero-bottom"></div>
      </section>

      {/* MAIN CONTENT */}
      <div className="agm-container">

        {/* INTRO */}
        <section className="agm-intro">
          <div className="agm-intro-icon">
            <FileText size={27} />
          </div>

          <div className="agm-intro-content">
            <span className="agm-overline">OFFICIAL DOCUMENTATION</span>

            <h2>Minutes of General Body Meeting</h2>

            <p>
              Access the official minutes and records of General Body
              Meetings of the Society of Neurocritical Care.
              These records document important discussions and proceedings
              of the society.
            </p>
          </div>

          <div className="agm-intro-badge">
            <ShieldCheck size={24} />
            <span>Official<br />Records</span>
          </div>
        </section>

        {/* SECTION HEADER */}
        <section className="agm-record-section">

          <div className="agm-section-heading">
            <div className="agm-section-heading-left">
              <span className="agm-section-icon">
                <ClipboardList size={24} />
              </span>

              <div>
                <span className="agm-overline">MEETING ARCHIVE</span>
                <h2>General Body Meeting Records</h2>
                <p>Browse the available AGM meeting documents.</p>
              </div>
            </div>

            <div className="agm-record-count">
              <span>{meetings.length.toString().padStart(2, "0")}</span>
              <small>RECORDS</small>
            </div>
          </div>

          {/* MEETING CARDS */}
          <div className="agm-meetings-grid">
            {meetings.map((meeting) => (
              <article className="agm-meeting-card" key={meeting.id}>

                <div className="agm-card-top">
                  <div className="agm-card-icon">
                    <CalendarDays size={27} />
                  </div>

                  <span className="agm-card-label">
                    {meeting.type}
                  </span>

                  <span className="agm-card-year">
                    {meeting.year}
                  </span>
                </div>

                <div className="agm-card-body">
                  <span className="agm-card-overline">
                    SOCIETY MEETING
                  </span>

                  <h3>{meeting.title}</h3>

                  <p>
                    Official proceedings and minutes of the General Body
                    Meeting.
                  </p>

                  <div className="agm-info-list">

                    <div className="agm-info-item">
                      <span className="agm-info-icon">
                        <MapPin size={18} />
                      </span>

                      <div>
                        <small>MEETING LOCATION</small>
                        <strong>{meeting.location}</strong>
                      </div>
                    </div>

                    <div className="agm-info-item">
                      <span className="agm-info-icon">
                        <CalendarDays size={18} />
                      </span>

                      <div>
                        <small>MEETING DATE</small>
                        <strong>{meeting.date}</strong>
                      </div>
                    </div>

                  </div>

                  <div className="agm-card-footer">
                    <div className="agm-document-info">
                      <FileText size={18} />
                      <span>Meeting Minutes Document</span>
                    </div>

                    <a
                      href={meeting.pdf}
                      target="_blank"
                      rel="noreferrer"
                      className="agm-view-button"
                    >
                      View Minutes
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

              </article>
            ))}
          </div>

        </section>

        {/* BOTTOM INFORMATION */}
        <section className="agm-information">
          <div className="agm-information-icon">
            <Building2 size={27} />
          </div>

          <div>
            <span>SNCC - INDIA</span>
            <h3>Society Meeting Documentation</h3>
            <p>
              The meeting records are provided for reference and
              information of society members.
            </p>
          </div>

          <div className="agm-information-decoration">
            <Award size={75} />
          </div>
        </section>

        {/* FOOTER CTA */}
        <section className="agm-footer">
          <div className="agm-footer-icon">
            <ShieldCheck size={36} />
          </div>

          <span>GOVERNANCE & TRANSPARENCY</span>

          <h2>Building Excellence Through Collaboration</h2>

          <p>
            Society of Neurocritical Care remains committed to transparent
            governance, academic collaboration and professional development.
          </p>

          <div className="agm-footer-bottom">
            <span>EDUCATION</span>
            <i></i>
            <span>RESEARCH</span>
            <i></i>
            <span>COLLABORATION</span>
          </div>
        </section>

      </div>
    </main>
  );
}
