
import React from "react";
import { BookOpen, FileText } from "lucide-react";
import "./Recommendations.css";

export default function Recommendations() {
  return (
    <div className="recommendations-page">

      {/* Page Heading */}
      <section className="recommendations-heading">
        <h1>Benefits And Recommendations</h1>
      </section>

      {/* Main Section */}
      <section className="recommendations-section">

        <div className="recommendations-grid">

          {/* Benefits Card */}
          <div className="recommendation-card">

            <div className="recommendation-icon">
              <BookOpen size={25} />
            </div>

            <h2>Benefits</h2>

            <div className="recommendation-content">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Vero eum ratione neque incidunt magnam. Vel quasi,
                excepturi itaque, voluptates ea qui asperiores quod quidem
                exercitationem consequuntur suscipit magnam eos natus!
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Fugiat iusto in amet sit eius. Vitae sint necessitatibus,
                deserunt aliquid rerum pariatur obcaecati ea libero,
                eos velit voluptates eum, tempora nobis?
              </p>
            </div>

          </div>

          {/* Recommendations Card */}
          <div className="recommendation-card">

            <div className="recommendation-icon">
              <FileText size={25} />
            </div>

            <h2>Recommendations</h2>

            <div className="recommendation-content">

              <div className="recommendation-item">

                <h3>
                  1. Recommendations on Practice Implications for Acute
                  Ischemic Stroke during the COVID-19 Pandemic for the
                  Indian Scenario
                </h3>

                <p>
                  Kakkar G, Zirpe KG, Sapra H, Dixit S, Chugh C,
                  Nagaiyan S, Kumar P. Practice Implications for Acute
                  Ischemic Stroke during the COVID-19 Pandemic for the
                  Indian Scenario: Realistic and Achievable
                  Recommendations by the Society of Neurocritical Care
                  (SNCC), India. Indian J Crit Care Med. 2020
                  Sep;24(9):757-762. doi: 10.5005/jp-journals-10071-23511.
                  PMID: 33132556; PMCID: PMC7584840.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
