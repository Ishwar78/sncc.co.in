
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  GraduationCap,
  FlaskConical,
  UsersRound,
  Stethoscope,
  BookOpen,
  Activity,
  Mic,
  Brain,
  HandHeart,
  ArrowRight,
  ChevronRight,
  Settings,
  Target,
  ChartNoAxesCombined,
  Download,
  LogIn,
  UserPlus,
  HeartHandshake,
  X
} from "lucide-react";

import "./Home.css";

/* HERO BANNERS */
const banners = [
  "/images/slider1.png",
  "/images/slider2.png",
  "/images/slider3.png"
];

/* MEMBERSHIPS */
const memberships = [
  {
    title: "Physician",
    region: "National & SAARC Countries",
    price: "INR 5500/-",
    icon: <Stethoscope />
  },
  {
    title: "Physician",
    region: "International",
    price: "INR 7150/-",
    icon: <Stethoscope />,
    popular: true
  },
  {
    title: "Non-Physician",
    region: "National & International",
    price: "INR 1650/-",
    icon: <UsersRound />
  },
  {
    title: "Student",
    region: "National & International",
    price: "INR 3850/-",
    icon: <GraduationCap />
  }
];

/* CONFERENCE & ACADEMIC HIGHLIGHTS */
const academic = [
  [<Target />, "Practice Perfect"],
  [<UsersRound />, "PG Corner"],
  [<ChartNoAxesCombined />, "Advances"],
  [<Mic />, "Med Talks"],
  [<GraduationCap />, "Plenary Session"]
];

/* WORKSHOP HIGHLIGHTS */
const workshops = [
  [<BookOpen />, "Neuro Critical Care Course"],
  [<Stethoscope />, "Neurocritical Nursing"],
  [<Activity />, "Neuro-diagnostics"],
  [<Brain />, "Brain USG"],
  [<HandHeart />, "Organ Donation"],
  [<Brain />, "Neuro Rehabilitation"]
];

/* EVENTS */
const events = [
  {
    title: "SNCC Annual Conference",
    status: "Upcoming",
    subtitle: "Science • Education • Network",
    image: "/images/events/annualev.png"
  },
  {
    title: "Neurocritical Care Workshop",
    status: "Upcoming",
    subtitle: "Learn • Practice • Excel",
    image: "/images/events/neur.png"
  },
  {
    title: "Academic Meet",
    status: "Past",
    subtitle: "Knowledge • Collaboration",
    image: "/images/events/acad.png"
  }
];

/* TEAM */
const team = [
  ["Dr. Yatin Mehta", "President", "/founder/Yatin-Mehta.jpg"],
  ["Dr. nidhi", "Secretary", "/founder/nidhi.jpg"],
  ["Dr. Pravin", "Vice President", "/founder/pravin.jpg"],
  ["Dr. Vasudha", "Treasurer", "/founder/VASUDHA_headshot1.jpg"],
  ["Dr. Kapil Zirpe", "EC Member", "/founder/KAPIL-ZIRPE.jpg"]
];

/* AFFILIATED SOCIETIES - INDIVIDUAL LOGOS */
const affiliates = [
  {
    name: "Affiliated Society 1",
    image: "/images/affiliates/naccs.jpeg"
  },
  {
    name: "Affiliated Society 2",
    image: "/images/affiliates/sati.jpg"
  },
  {
    name: "Affiliated Society 3",
    image: "/images/affiliates/snac.jpeg"
  },
  {
    name: "Affiliated Society 4",
    image: "/images/affiliates/rt.jpeg"
  },
  {
    name: "Affiliated Society 5",
    image: "/images/affiliates/as.jpeg"
  },
  {
    name: "Affiliated Society 6",
    image: "/images/affiliates/sicm.jpeg"
  }
];

const API_BASE = import.meta.env.VITE_API_BASE_URI || "http://localhost:5085";

export default function Home() {
  const [activeBanner, setActiveBanner] = useState(0);
  const [activePopup, setActivePopup] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  /* AUTOMATIC HERO SLIDER */
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % banners.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  /* FETCH ACTIVE ADMIN POPUP */
  useEffect(() => {
    let mounted = true;
    fetch(`${API_BASE}/api/popup/active`)
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data.success && data.popup) {
          setActivePopup(data.popup);
          setShowPopup(true);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="home-page">

      {showPopup && activePopup && (
        <div
          className="home-popup-overlay"
          onClick={() => setShowPopup(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="home-popup-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="home-popup-close"
              onClick={() => setShowPopup(false)}
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            {activePopup.linkUrl ? (
              <a
                href={activePopup.linkUrl}
                target={activePopup.linkUrl.startsWith("http") ? "_blank" : "_self"}
                rel="noreferrer"
                className="home-popup-link"
              >
                <img
                  src={`${API_BASE}${activePopup.imageUrl}`}
                  alt={activePopup.title || "SNCC Announcement"}
                />
              </a>
            ) : (
              <img
                src={`${API_BASE}${activePopup.imageUrl}`}
                alt={activePopup.title || "SNCC Announcement"}
              />
            )}

            {activePopup.title && (
              <div className="home-popup-caption">{activePopup.title}</div>
            )}
          </div>
        </div>
      )}

      {/* =================================
          FULL WIDTH HERO BANNER SLIDER
      ================================= */}

      <section className="home-banner">
        <div className="home-banner-slider">
          {banners.map((banner, index) => (
            <div
              className={`home-banner-slide ${
                activeBanner === index ? "active" : ""
              }`}
              key={banner}
            >
              <img
                src={banner}
                alt={`SNCC Conference Banner ${index + 1}`}
              />
            </div>
          ))}
        </div>
      </section>


      {/* =================================
          VALUE STRIP
      ================================= */}

      <section className="home-value-strip">
        <div>
          <CalendarDays />
          <span>SNCC Established in 2018</span>
        </div>

        <div>
          <GraduationCap />
          <span>Promoting Continuing Education</span>
        </div>

        <div>
          <FlaskConical />
          <span>Fostering Research</span>
        </div>

        <div>
          <UsersRound />
          <span>Standardization of Neurocritical Care in India</span>
        </div>
      </section>


      {/* =================================
          MEMBERSHIP
      ================================= */}

      <section className="home-section home-membership-section">

        <div className="section-heading">
          <span></span>
          <h2>Our Membership</h2>
          <span></span>
        </div>

        <div className="home-membership-grid">
          {memberships.map((member) => (
            <Link
              to="/membership/become-a-member"
              className={`home-membership-card ${member.popular ? "home-membership-popular" : ""}`}
              key={`${member.title}-${member.region}`}
            >
              {member.popular && (
                <span className="home-membership-popular-badge">POPULAR</span>
              )}

              <div className="home-membership-card-top">
                <div className="home-membership-icon">
                  {member.icon}
                </div>

                <span className="home-membership-divider" aria-hidden="true"></span>

                <div className="home-membership-info">
                  <h3>{member.title}</h3>
                  <p>{member.region}</p>
                </div>
              </div>

              <div className="home-membership-price">
                {member.price}
              </div>

              <span className="home-membership-cta">
                <span>Become a Member</span>
                <span className="home-membership-cta-arrow">
                  <ArrowRight size={16} />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>


      {/* =================================
          CONFERENCE & ACADEMIC HIGHLIGHTS
      ================================= */}

      <section className="home-academic-section">
        <div className="home-showcase-header">
          <div className="home-showcase-title-group">
            <GraduationCap className="home-showcase-icon" />
            <span className="home-showcase-vdivider" aria-hidden="true"></span>
            <h2>Conference & Academic Highlights</h2>
          </div>

          <span className="home-showcase-line" aria-hidden="true"></span>

          <Link to="/events/annual-conferences" className="home-showcase-btn home-showcase-btn-dark">
            <span>View All</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="home-academic-grid">
          {academic.map(([icon, label]) => (
            <div className="home-academic-card" key={label}>
              <div className="home-academic-icon">{icon}</div>
              <span>{label}</span>
              <span className="home-academic-dash" aria-hidden="true"></span>
            </div>
          ))}
        </div>
      </section>


      {/* =================================
          WORKSHOP HIGHLIGHTS
      ================================= */}

      <section className="home-workshop-section">
        <div className="home-workshop-panel">
          <div className="home-showcase-header home-showcase-header-light">
            <div className="home-showcase-title-group">
              <Settings className="home-showcase-icon home-showcase-icon-gold" />
              <span className="home-showcase-vdivider" aria-hidden="true"></span>
              <h2>Workshop Highlights</h2>
            </div>

            <span className="home-showcase-line" aria-hidden="true"></span>

            <Link to="/events/cn3c" className="home-showcase-btn home-showcase-btn-gold">
              <span>View All</span>
              <ChevronRight size={15} />
            </Link>
          </div>

          <div className="home-workshop-grid">
            {workshops.map(([icon, label]) => (
              <div className="home-workshop-card" key={label}>
                <div className="home-workshop-icon">{icon}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* =================================
          UPCOMING & PAST EVENTS
      ================================= */}

      <section className="home-events-section">
        <div className="home-showcase-header">
          <div className="home-showcase-title-group">
            <CalendarDays className="home-showcase-icon" />
            <span className="home-showcase-vdivider" aria-hidden="true"></span>
            <h2>Upcoming & Past Events</h2>
          </div>

          <span className="home-showcase-line" aria-hidden="true"></span>

          <Link to="/events/annual-conferences" className="home-showcase-btn home-showcase-btn-dark">
            <span>View All Events</span>
          </Link>
        </div>

        <div className="home-events-grid">
          {events.map((event) => (
            <Link
              to="/events/annual-conferences"
              className="home-event-card"
              key={event.title}
            >
              <img src={event.image} alt={event.title} />

              <div className="home-event-body">
                <span
                  className={`home-event-badge ${
                    event.status === "Past"
                      ? "home-event-badge-past"
                      : "home-event-badge-upcoming"
                  }`}
                >
                  <CalendarDays size={11} />
                  {event.status}
                </span>

                <h3>{event.title}</h3>
                <p>{event.subtitle}</p>

                <span className="home-event-cta">
                  <span>View Details</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* =================================
          QUICK LINKS - TWO ROWS
      ================================= */}

      <section className="home-quick-links">

        <div className="quick-links-row">

          <Link to="/events/annual-conferences">
            <CalendarDays />
            <span>Tentative Program SNCC 2026</span>
            <ArrowRight />
          </Link>

          <a href="/college/login">
            <LogIn />
            <span>Member Login</span>
            <ArrowRight />
          </a>

          <a href="/college/login">
            <UserPlus />
            <span>Registration</span>
            <ArrowRight />
          </a>

        </div>

        <div className="quick-links-row quick-links-row-bottom">

          <a
            href="https://sncc.co.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download />
            <span>Download Brochure SNCC-2026</span>
            <ArrowRight />
          </a>

          <a
            href="https://sncc.co.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <HeartHandshake />
            <span>Organ Donation Online Course</span>
            <ArrowRight />
          </a>

        </div>

      </section>


      {/* =================================
          WELCOME SECTION
      ================================= */}

      <section className="home-welcome">

        <div className="welcome-copy">

          <span className="welcome-label">ABOUT OUR SOCIETY</span>

          <h2>Welcome to SNCC</h2>

          <h3>
            The Society of Neurocritical Care (SNCC) was established in 2018.
          </h3>

          <p>
            It is a non-profit organization of neurointensivists,
            neuroanesthetists, neurologists, neurosurgeons, nurses and
            allied health care professionals. It was formed with a mission
            of standardizing and spreading the basics of Neurocritical
            care in India. The aim of this society is to promote awareness,
            continuing education and research, in the field of neurosciences.
          </p>

          <p>
            India is a country of diverse patient populations and resources,
            along with an equally amazing diversity in the clinical care.
            Here, in the SNCC eminent neurologists, neurosurgeons, and
            other specialists who have respectable and diversified
            experience, from leading centers of neurocritical care in India,
            have come together to focus on Neurocritical Care as a métier.
            The prime motto that defines SNCC is to give best neurocritical
            care to improve patient outcomes.
          </p>

          <p>
            The endeavor of this society is to provide guidelines and
            resources not only for the Neurocritical Care Units but also
            general critical care units, where practitioners may occasionally
            manage neurosurgical and neurological patients. We will make
            constant efforts to formulate practice guidelines for our
            specialty and encourage research in the field of neurosciences.
          </p>

          <p>
            We appreciate the Neurocritical Care Society (NCS) for their
            unending support towards development of the sub-specialty in
            India and recognizing SNCC as their Global Partner.
          </p>

          <Link
            to="/membership/become-a-member"
            className="welcome-button"
          >
            Register Now <ArrowRight size={16} />
          </Link>

        </div>

        <div className="welcome-notice">
          <img
            src="/about.png"
            alt="SNCC society notice"
          />
        </div>

      </section>


      {/* =================================
          TEAM SECTION
      ================================= */}

      <section className="home-team-section">

        <div className="section-heading home-team-heading">
          <span></span>
          <h2>
            <UsersRound /> Meet Our Team
          </h2>
          <span></span>
        </div>

        <div className="home-team-grid">

          {team.map(([name, role, image]) => (
            <div className="home-team-card" key={name}>
              <div className="home-team-banner" aria-hidden="true">
                <svg viewBox="0 0 300 135" preserveAspectRatio="none">
                  <path
                    d="M0,0 L300,0 L300,98 Q150,135 0,98 Z"
                    fill="#dfba4b"
                  />
                  <path
                    d="M0,0 L300,0 L300,90 Q150,127 0,90 Z"
                    fill="#121054"
                  />
                </svg>
              </div>

              <div className="home-team-avatar">
                <img src={image} alt={name} />
              </div>

              <h3>{name}</h3>
              <span className="home-team-role">{role}</span>
            </div>
          ))}

        </div>

        <Link className="home-team-more" to="/board-members">
          View Full Team <ArrowRight size={15} />
        </Link>

      </section>


      {/* =================================
          AFFILIATED SOCIETIES
          INFINITE LOGO SLIDER
      ================================= */}

      <section className="home-affiliates">

        <div className="section-heading">
          <span></span>
          <h2>Affiliated Societies</h2>
          <span></span>
        </div>

        {/* <p className="affiliates-subtitle">
          Our collaborations and affiliated professional organizations
        </p> */}

        <div className="affiliate-slider">

          <div className="affiliate-track">

            {[...affiliates, ...affiliates].map((affiliate, index) => (
              <div
                className="affiliate-logo-card"
                key={`${affiliate.name}-${index}`}
              >
                <img
                  src={affiliate.image}
                  alt={affiliate.name}
                  loading="lazy"
                />
              </div>
            ))}

          </div>

        </div>

      </section>

    </div>
  );
}
