
import React from "react";
import { Link } from "react-router-dom";
import "./Surveys.css";

const surveys = [
  {
    id: 1,
    title: "A National Survey on Coma Epidemiology, Evaluation, and Therapy in India",
    authors:
      "Mahajan C, Prabhakar H, Rass V, McNett M, Kapoor I, Helbok R, Zirpe K; and Collaborators.",
    description:
      "A National Survey on Coma Epidemiology, Evaluation, and Therapy in India: Revisiting the Curing Coma Campaign Come Together Survey.",
    journal: "Neurocrit Care.",
    date: "2023 Oct 11.",
    doi: "10.1007/s12028-023-01852-9",
    publication: "Epub ahead of print.",
    pmid: "37821721",
  },
  {
    id: 2,
    title: "A Nationwide Survey on the Practice of End-of-life Care Issues in Critical Care Units in India",
    authors:
      "Kapoor I, Prabhakar H, Mahajan C, Zirpe KG, Tripathy S, Wanchoo J, Kakkar G, Sapra H, Gupta N, Singhal V, Chaturvedi A.",
    description:
      "A Nationwide Survey on the Practice of End-of-life Care Issues in Critical Care Units in India.",
    journal: "Indian J Crit Care Med.",
    date: "2023 May;27(5):305-314.",
    doi: "10.5005/jp-journals-10071-24446",
    pmid: "37214124",
    pmcid: "PMC10196640",
  },
];

export default function Surveys() {
  return (
    <div className="surveys-page">

      {/* Page Heading */}
      <section className="surveys-heading">
        <span className="surveys-heading-tag">
          SNCC INDIA · RESEARCH & ACADEMICS
        </span>

        <h1>Surveys</h1>

        <p>
          Exploring clinical practices and advancing neurocritical
          care through collaborative research.
        </p>

        <div className="surveys-heading-line"></div>
      </section>

      {/* Breadcrumb */}
      <div className="surveys-container">
        <div className="surveys-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>Surveys</strong>
        </div>

        {/* Introduction */}
        <div className="surveys-intro">
          <div className="surveys-intro-icon">
            <span>✦</span>
          </div>

          <div>
            <h2>Research Surveys</h2>
            <p>
              The Society of Neurocritical Care (SNCC) supports
              research initiatives that help understand clinical
              practices, improve patient care and strengthen the
              standards of neurocritical care in India.
            </p>
          </div>
        </div>

        {/* Survey Cards */}
        <section className="surveys-grid">

          {surveys.map((survey) => (
            <article className="survey-card" key={survey.id}>

              <div className="survey-card-top">
                <div className="survey-number">
                  {String(survey.id).padStart(2, "0")}
                </div>

                <div className="survey-icon">
                  <span>▤</span>
                </div>
              </div>

              <div className="survey-card-content">

                <span className="survey-label">
                  RESEARCH PUBLICATION
                </span>

                <h3>{survey.title}</h3>

                <div className="survey-divider"></div>

                <p className="survey-authors">
                  {survey.authors}
                </p>

                <p className="survey-description">
                  {survey.description}
                </p>

                <div className="survey-publication">
                  <strong>{survey.journal}</strong>
                  <span>{survey.date}</span>
                </div>

                <div className="survey-meta">
                  <p>
                    <strong>DOI:</strong> {survey.doi}
                  </p>

                  {survey.publication && (
                    <p>{survey.publication}</p>
                  )}

                  <p>
                    <strong>PMID:</strong> {survey.pmid}
                  </p>

                  {survey.pmcid && (
                    <p>
                      <strong>PMCID:</strong> {survey.pmcid}
                    </p>
                  )}
                </div>

              </div>

              <div className="survey-card-footer">
                <span>Society of Neurocritical Care</span>
                <span className="survey-footer-mark">SNCC</span>
              </div>

            </article>
          ))}

        </section>

        {/* Bottom Section */}
        <section className="surveys-bottom">
          <div>
            <span>SNCC INDIA</span>
            <h2>Advancing Neurocritical Care Through Research</h2>
            <p>
              Promoting evidence-based clinical practices,
              academic collaboration and research excellence.
            </p>
          </div>

          <Link to="/contact" className="surveys-contact-btn">
            Contact SNCC <span>→</span>
          </Link>
        </section>

      </div>
    </div>
  );
}
