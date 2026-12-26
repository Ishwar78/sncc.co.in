
import React from "react";
import {
  Award,
  Users,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

import "./HonoraryFSNCC.css";

const honoraryBatches = [
  {
    year: "Honorary Fellows 2020",
    members: [
      "Dr Sandeep Lakhani (UK)",
      "Dr Arun Gupta (UK)",
      "Dr Jose Suarez (USA)",
      "Dr Gretchen Brophy (USA)",
      "Dr Masao Nagayama (Japan)",
      "Dr Mathew Joseph",
      "Dr Mathew Cherian",
      "Dr Kapil Zirpe",
      "Dr Pravin Amin",
      "Dr Hemanshu Prabhakar",
      "Dr Harsh Sapra",
    ],
  },
  {
    year: "Honorary Fellows 2021-22",
    members: [
      "Dr Wade Smith (USA)",
      "Dr Federico Bilotta (Italy)",
      "Dr Gentle Shrestha (Nepal)",
      "Dr Yasser Abulhasan (Kuwait)",
      "Dr Subhal Dixit",
      "Dr Pramod Sood",
      "Dr Tapas K Sahoo",
      "Dr Senthilkumaran",
      "Dr S. Manikandan",
      "Dr Gaurav Kakkar",
      "Dr Vasudha Singhal",
      "Dr Nidhi Gupta",
      "Dr Swagata Tripathy",
      "Dr Yash Javeri",
      "Dr Prashant Kumar",
      "Dr Sridhar Nagaiyan",
    ],
  },
  {
    year: "Honorary Fellows 2022-23",
    members: [
      "Ms Sarah L Livesay (USA)",
      "Dr Michael Diringer (USA)",
      "Dr Walter Videtta (Argentina)",
      "Dr Jaya Wanchoo",
      "Dr Pratheema Ramachandran",
      "Dr Uma Hariharan",
      "Dr Sivakumar MN",
      "Dr N Selvarajan",
      "Dr Shalini Nair",
      "Dr Indu Kapoor",
      "Dr Charu Mahajan",
    ],
  },
  {
    year: "Honorary Fellows 2023",
    members: [
      "Dr Michael Diringer",
      "Dr Sarah Livesay",
      "Dr Walter Videtta",
      "Dr Charu Mahajan",
      "Dr Gunchan Paul",
      "Dr Indu Kapoor",
      "Dr Jaya Wanchoo",
      "Dr Lalit Singh",
      "Dr MN Sivakumar",
      "Dr N Selvarajan",
      "Dr Prathema R",
      "Dr Shalini Nair",
      "Dr Uma Hariharan",
    ],
  },
  {
    year: "Honorary Fellows 2025",
    members: [
      "Dr Abhijit Deshmukh",
      "Dr Birinder Paul",
      "Dr Chaitanya JSK",
      "Dr K Subba Reddy",
      "Dr Kanwalpreet Sodhi",
      "Dr Kapil Borawake",
      "Dr Khalid Khatib",
      "Dr Kiranpreet Kaur",
      "Dr Ravi Srinivasan",
      "Dr Reshu Gupta Khanikar",
      "Dr Senthilnathan",
      "Dr Sunil Garg",
    ],
  },
];

function HonoraryCard({ batch, index }) {
  return (
    <article className="honorary-card">
      <div className="honorary-card-top">
        <div className="honorary-card-icon">
          <Award size={25} strokeWidth={1.8} />
        </div>

        <span className="honorary-card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="honorary-card-heading">
        <span className="honorary-card-label">
          HONORARY FELLOWS
        </span>

        <h2>{batch.year}</h2>

        <div className="honorary-heading-accent"></div>
      </div>

      <div className="honorary-member-count">
        <Users size={17} />
        <span>
          {batch.members.length} Distinguished Members
        </span>
      </div>

      <ol className="honorary-members">
        {batch.members.map((member, memberIndex) => (
          <li key={`${batch.year}-${memberIndex}`}>
            <span className="honorary-member-index">
              {String(memberIndex + 1).padStart(2, "0")}
            </span>

            <span className="honorary-member-name">
              {member}
            </span>
          </li>
        ))}
      </ol>

      <div className="honorary-card-footer">
        <span>SNCC - INDIA</span>
        <ShieldCheck size={17} />
      </div>
    </article>
  );
}

export default function HonoraryFSNCC() {
  const totalMembers = honoraryBatches.reduce(
    (total, batch) => total + batch.members.length,
    0
  );

  return (
    <main className="honorary-page">

      {/* HERO SECTION */}
      <section className="honorary-hero">
        <div className="honorary-hero-circle honorary-circle-one"></div>
        <div className="honorary-hero-circle honorary-circle-two"></div>

        <div className="honorary-hero-inner">
          <div className="honorary-hero-icon">
            <GraduationCap size={42} />
          </div>

          <div className="honorary-hero-content">
            <span className="honorary-eyebrow">
              SOCIETY OF NEUROCRITICAL CARE
            </span>

            <h1>
              Honorary <span>FSNCC Recipients</span>
            </h1>

            <p>
              Recognising distinguished professionals for their
              valuable contributions and commitment to advancing
              Neurocritical Care.
            </p>

            <div className="honorary-hero-meta">
              <span>
                <Award size={17} />
                Excellence & Recognition
              </span>

              <i></i>

              <span>
                <ShieldCheck size={17} />
                SNCC - INDIA
              </span>
            </div>
          </div>
        </div>

        <div className="honorary-hero-bottom"></div>
      </section>

      {/* MAIN CONTENT */}
      <section className="honorary-container">

        {/* INTRODUCTION */}
        <div className="honorary-intro">
          <div className="honorary-intro-content">
            <span className="honorary-section-label">
              RECOGNISING EXCELLENCE
            </span>

            <h2>
              Our Distinguished <span>Honorary Fellows</span>
            </h2>

            <p>
              Honouring the exceptional individuals who have made
              valuable contributions to Neurocritical Care through
              their expertise, dedication and professional leadership.
            </p>
          </div>

          <div className="honorary-total-box">
            <div className="honorary-total-icon">
              <Users size={25} />
            </div>

            <div>
              <strong>{String(totalMembers).padStart(2, "0")}</strong>
              <span>TOTAL RECIPIENTS</span>
            </div>
          </div>
        </div>

        {/* CARD SECTION HEADING */}
        <div className="honorary-section-heading">
          <div className="honorary-section-heading-line"></div>

          <div>
            <span>HONOURING ACHIEVEMENTS</span>
            <h2>Recipients By Year</h2>
          </div>

          <div className="honorary-section-heading-line"></div>
        </div>

        {/* RECIPIENT CARDS */}
        <div className="honorary-grid">
          {honoraryBatches.map((batch, index) => (
            <HonoraryCard
              key={batch.year}
              batch={batch}
              index={index}
            />
          ))}
        </div>

        {/* BOTTOM BANNER */}
        <div className="honorary-bottom-banner">
          <div className="honorary-bottom-icon">
            <Award size={32} />
          </div>

          <div className="honorary-bottom-content">
            <span>SNCC INDIA • HONORARY RECOGNITION</span>

            <h3>
              Celebrating Knowledge, Dedication & Excellence
            </h3>

            <p>
              We recognise the contributions of our honorary fellows
              towards strengthening the field of Neurocritical Care
              through education, research and collaboration.
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
