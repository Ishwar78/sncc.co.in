
import React from "react";
import { Link } from "react-router-dom";
import "./Guidelines.css";

const guidelinesData = [
  {
    id: 1,
    image: "/guidlines/s1.jpg",
    alt: "Neurocritical Care Organization research paper",
    authors:
      "Prabhakar H, Lele AV, Kapoor I, Mahajan C, Shrestha GS, Rao CV, Suarez JI, Livesay SL, Shafiq F, Popugaev K, Santosa D, Zada ON, Yang W, Nisha HA, Mijangos-Mendez JC, Agaba PK, Portilla JLP, Tuahir YH, Shanmugam P, Arruebarrena YP, Videtta W, Vásquez-García S, Raheem MSA, Yimer F, Padayachy LC, Naranjo LS, Arriaga P, Myei C, Matuja SS, Fadalla T, Viarasilpa T, Lundeg G, Salisu-Kabara HM, Tsan SEH, Gutierrez SP, Yankae LP, Konkayev A, Chaikittisilpa N, Sampaio G, Van Bui T, Mariano GSL, Sabillon GA, Blanco P, Ortiz W, Gallardo AJL, Arun O, Mani K.",
    title:
      "Neurocritical Care Organization in the Low-Income and Middle-Income Countries.",
    journal: "Neurocrit Care.",
    details: "2025 Feb 7.",
    doi: "10.1007/s12028-025-02210-7",
    extra: "Epub ahead of print. PMID: 39920547."
  },
  {
    id: 2,
    image: "/guidlines/s2.jpg",
    alt: "Effectiveness of a Neurocritical Care Course research paper",
    authors:
      "Prabhakar H, Shrestha GS, Kapoor I, Mahajan C, Singhal V, Luthra A, Gupta N, Margaretha RE.",
    title:
      "Effectiveness of a Neurocritical Care Course with Problem-Based Learning and Discussion Format in Asia.",
    journal: "A A Pract.",
    details: "2025 Jan 10;19(1):e01903.",
    doi: "10.1213/XAA.0000000000001903",
    extra: "PMID: 39791589."
  },
  {
    id: 3,
    image: "/guidlines/s3.jpg",
    alt: "The Brussels consensus research paper",
    authors:
      "Robba C, Picetti E, Vásquez-García S, Abulhasan YB, Ain A, Adeleye AO, Aries M, Brasil S, Badenes R, Bertuccio A, Bouzat P, Bustamante L, Calabrò L, Njimi H, Cardim D, Citerio G, Czosnyka M, Geeraerts T, Godoy DA, Hirzallah MI, Devi BI, Jibaja M, Lochner P, Mijangos Méndez JC, Meyfroidt G, Munusamy T, Portilla JP, Prabhakar H, Rasulo F, Sánchez Parra DM, Sarwal A, Shrestha GS, Shukla DP, Sung G, Tirsit A, Vásquez F, Videtta W, Wang YL, Paiva WS, Taccone FS, Rubiano AM.",
    title:
      "The Brussels consensus for non-invasive ICP monitoring when invasive systems are not available in the care of TBI patients (the B-ICONIC consensus, recommendations, and management algorithm).",
    journal: "Intensive Care Med.",
    details: "2025 Jan;51(1):4-20.",
    doi: "10.1007/s00134-024-07756-2",
    extra: "Epub 2025 Jan 23. PMID: 39847066."
  }
];

function GuidelineCard({ item, index }) {
  return (
    <article className="guideline-card">

      <div className="guideline-image-wrap">
        <img
          src={item.image}
          alt={item.alt}
          className="guideline-image"
          loading="lazy"
        />

        <span className="guideline-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="guideline-image-label">
          SNCC Publication
        </span>
      </div>

      <div className="guideline-content">

        <div className="guideline-topline">
          <span className="guideline-tag">
            <span className="guideline-tag-dot"></span>
            Research Publication
          </span>

          <span className="guideline-publication-id">
            Publication {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="guideline-title">
          {item.title}
        </h3>

        <div className="guideline-detail-block">
          <span className="guideline-detail-label">
            AUTHORS
          </span>

          <p className="guideline-authors">
            {item.authors}
          </p>
        </div>

        <div className="guideline-meta">
          <div className="guideline-meta-item">
            <span className="guideline-detail-label">
              JOURNAL
            </span>

            <p>
              <strong>{item.journal}</strong>
              {" "}{item.details}
            </p>
          </div>

          <div className="guideline-meta-item">
            <span className="guideline-detail-label">
              DOI
            </span>

            <p className="guideline-doi">
              {item.doi}
            </p>
          </div>
        </div>

        <div className="guideline-extra">
          {item.extra}
        </div>

      </div>
    </article>
  );
}

export default function Guidelines() {
  return (
    <main className="guidelines-page">

      {/* HERO SECTION */}
      <section className="guidelines-hero">
        <div className="guidelines-hero-overlay"></div>

        <div className="guidelines-hero-inner">

          <div className="guidelines-hero-content">
            <span className="guidelines-eyebrow">
              SOCIETY OF NEUROCRITICAL CARE · INDIA
            </span>

            <h1>
              Statements <span>/</span> Guidelines
            </h1>

            <p>
              Scientific publications, research contributions and
              evidence-based knowledge for advancing neurocritical care.
            </p>

            <div className="guidelines-hero-line"></div>
          </div>

          <div className="guidelines-hero-decoration">
            <span>SNCC</span>
            <small>RESEARCH & KNOWLEDGE</small>
          </div>

        </div>
      </section>

      <div className="guidelines-container">

        {/* BREADCRUMB */}
        <nav className="guidelines-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>Statements / Guidelines</strong>
        </nav>

        {/* INTRODUCTION */}
        <section className="guidelines-intro">

          <div className="guidelines-intro-icon">
            <span>✦</span>
          </div>

          <div className="guidelines-intro-content">
            <span className="guidelines-small-heading">
              SNCC PUBLICATIONS
            </span>

            <h2>Scientific Statements & Guidelines</h2>

            <p>
              Explore scientific publications and research contributions
              associated with the Society of Neurocritical Care (SNCC),
              supporting knowledge advancement and improved standards
              of multidisciplinary neurocritical care.
            </p>
          </div>

        </section>

        {/* PUBLICATIONS HEADING */}
        <section className="guidelines-list-section">

          <div className="guidelines-section-title">

            <div>
              <span className="guidelines-small-heading">
                KNOWLEDGE & RESEARCH
              </span>

              <h2>Published Research & Statements</h2>

              <p>
                Scientific research and academic contributions
              </p>
            </div>

            <div className="guidelines-count">
              <strong>{guidelinesData.length}</strong>
              <span>Publications</span>
            </div>

          </div>

          {/* PUBLICATION CARDS */}
          <div className="guidelines-list">
            {guidelinesData.map((item, index) => (
              <GuidelineCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>

        </section>

        {/* BOTTOM NOTE */}
        <section className="guidelines-note">

          <div className="guidelines-note-icon">
            ✦
          </div>

          <div className="guidelines-note-content">
            <span>OUR COMMITMENT</span>

            <h3>
              Advancing Neurocritical Care Through Research
            </h3>

            <p>
              SNCC remains committed to promoting scientific knowledge,
              academic collaboration, research and evidence-based
              practices for improving neurocritical care.
            </p>
          </div>

        </section>

      </div>
    </main>
  );
}
