
import React from "react";
import { Users, Award, ShieldCheck, GraduationCap } from "lucide-react";
import "./FSNCCRecipients.css";

const recipientBatches = [
  {
    id: 1,
    title: "FSNCC 2023 Batch",
    year: "2023",
    members: [
      "Dr. T. Gopinathan / GOPINATHAN THANGARAJ",
      "Dr. Murali Thangaraj",
      "Dr. Hariharan M",
      "Dr. Poonam Rani",
      "Dr. Aditya Kumar Bang",
      "Dr. Vivekanathan Poongavanam",
      "Dr. T A Senthil Nathan",
      "Dr. Mammen Philip Varghese",
      "Dr. Ankita Madan",
      "Dr. Nandakumar P",
      "Dr. Selvakumar. M",
      "Dr. Rajesh Shankar Iyer",
      "Dr. Yuvaraj Seethappan",
    ],
  },
  {
    id: 2,
    title: "FSNCC 2024-25 Batch",
    year: "2024–25",
    members: [
      "Dr. Pavan Kumar Vecham",
      "Dr. Magesh P",
      "Dr. Saraswathi Thangavel",
      "Dr. Khushbu Surendra Agarwal",
      "Dr. Vasundhara Jindal",
      "Dr. Prajakta Sunil Lanjewar",
      "Dr. Lakshmikanth Charan",
      "Dr. Sakthivel Murugesan",
      "Dr. Basjinder Kaur",
      "Dr. Sachin Goyal",
      "Dr. Disha Parhi",
      "Dr. Varun Kumar J",
      "Dr. SATHIYA THANGARAJU",
    ],
  },
];

function RecipientCard({ batch }) {
  return (
    <article className="fsncc-card">
      <div className="fsncc-card-top">
        <div className="fsncc-card-icon">
          <GraduationCap size={30} strokeWidth={1.8} />
        </div>

        <span className="fsncc-batch-number">
          BATCH {batch.year}
        </span>
      </div>

      <div className="fsncc-card-heading">
        <div>
          <span className="fsncc-small-label">FELLOWSHIP RECIPIENTS</span>
          <h2>{batch.title}</h2>
        </div>

        <div className="fsncc-count">
          <strong>{String(batch.members.length).padStart(2, "0")}</strong>
          <span>Members</span>
        </div>
      </div>

      <div className="fsncc-card-divider"></div>

      <ul className="fsncc-member-list">
        {batch.members.map((member, index) => (
          <li key={`${batch.id}-${index}`}>
            <span className="fsncc-member-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="fsncc-member-name">{member}</span>

            <ShieldCheck
              className="fsncc-member-check"
              size={16}
              aria-hidden="true"
            />
          </li>
        ))}
      </ul>

      <div className="fsncc-card-footer">
        <span>
          <Award size={16} />
          SNCC INDIA
        </span>
        <span>FSNCC</span>
      </div>
    </article>
  );
}

export default function FSNCCRecipients() {
  const totalMembers = recipientBatches.reduce(
    (total, batch) => total + batch.members.length,
    0
  );

  return (
    <main className="fsncc-page">
      {/* HERO SECTION */}
      <section className="fsncc-hero">
        <div className="fsncc-hero-circle fsncc-circle-one"></div>
        <div className="fsncc-hero-circle fsncc-circle-two"></div>

        <div className="fsncc-hero-content">
          <div className="fsncc-hero-icon">
            <Users size={34} />
          </div>

          <span className="fsncc-hero-eyebrow">
            SOCIETY OF NEUROCRITICAL CARE
          </span>

          <h1>
            FSNCC <span>Recipients</span>
          </h1>

          <p>
            Recognising the professionals who have achieved the
            Fellowship of the Society of Neurocritical Care.
          </p>

          <div className="fsncc-hero-bottom">
            <span></span>
            <small>KNOWLEDGE · COMMITMENT · EXCELLENCE</small>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="fsncc-main">
        <div className="fsncc-container">
          {/* INTRODUCTION */}
          <div className="fsncc-intro">
            <div className="fsncc-intro-content">
              <span className="fsncc-section-label">
                OUR FELLOWSHIP COMMUNITY
              </span>

              <h2>
                Honouring Our <span>Fellows</span>
              </h2>

              <p>
                We proudly recognise the fellows who have been part of
                the FSNCC batches. Their dedication and contribution
                support the advancement of Neurocritical Care.
              </p>
            </div>

            <div className="fsncc-total-box">
              <div className="fsncc-total-icon">
                <Users size={25} />
              </div>

              <div>
                <strong>{String(totalMembers).padStart(2, "0")}</strong>
                <span>TOTAL RECIPIENTS</span>
              </div>
            </div>
          </div>

          {/* BATCH SECTION HEADING */}
          <div className="fsncc-section-heading">
            <div className="fsncc-heading-line"></div>

            <div>
              <span>OUR DISTINGUISHED FELLOWS</span>
              <h2>Fellowship Batches</h2>
            </div>

            <div className="fsncc-heading-line"></div>
          </div>

          {/* BATCH CARDS */}
          <div className="fsncc-grid">
            {recipientBatches.map((batch) => (
              <RecipientCard key={batch.id} batch={batch} />
            ))}
          </div>

          {/* BOTTOM BANNER */}
          <div className="fsncc-bottom-banner">
            <div className="fsncc-bottom-icon">
              <Award size={32} />
            </div>

            <div className="fsncc-bottom-content">
              <span>SNCC INDIA · FELLOWSHIP</span>

              <h3>
                Advancing Excellence in Neurocritical Care
              </h3>

              <p>
                Celebrating the commitment of our fellows towards
                professional growth, education and better patient care.
              </p>
            </div>

            <div className="fsncc-bottom-mark">
              <GraduationCap size={48} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
