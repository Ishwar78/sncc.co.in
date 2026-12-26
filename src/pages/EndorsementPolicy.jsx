import React from "react";
import {
  ShieldCheck,
  BookOpen,
  GraduationCap,
  Microscope,
  Users,
  Handshake,
  FileCheck,
  Award,
  ClipboardList,
  Building2,
  Globe,
  Mail,
  CheckCircle2,
  Target,
  FileText,
  ArrowRight,
  Stethoscope,
} from "lucide-react";

import "./EndorsementPolicy.css";

const meetingRequirements = [
  "Host organization",
  "Names and affiliations of the program chairs",
  "Proposed topics with learning objectives identified",
  "List of invited/confirmed speakers.",
];

const meetingJudgement = [
  "Educational and scientific values are consistent with the SNCC mission.",
  "The endorsement should be limited to scientific programs on neurocritical care or must include specific topics pertaining to neurocritical care.",
  "If the event is held in India, by any National Society or Scientific group, then at least two faculties from SNCC should be included in the scientific program. For outstation faculty from SNCC, travel and accommodation should be provided.",
  "The endorsement shall not include any financial commitment or commercial events or conflicts of accommodation should be provided.",
];

const snccBenefits = [
  {
    icon: <Globe />,
    text: (
      <>
        Post announcement on the SNCC Website “Endorsed Meetings” page until
        the end of meeting.
      </>
    ),
  },
  {
    icon: <Mail />,
    text: (
      <>
        Announce meeting to the SNCC members through blast emails /{" "}
        <i>Axone</i> newsletter.
      </>
    ),
  },
  {
    icon: <Users />,
    text: "Provide social media post promoting the endorsed meeting.",
  },
  {
    icon: <BookOpen />,
    text: "Provide slideshow promoting SNCC to the sponsoring organization for use during the meeting.",
  },
  {
    icon: <ShieldCheck />,
    text: "Provide “Endorsed By” SNCC logo to the sponsoring organization for inclusion in meeting flyers and all printed and digital literature.",
  },
];

const reciprocalPoints = [
  "Announcement of partner meeting on the SNCC Meeting page",
  "One (1) e-mail blast announcing the partner meeting to the SNCC members",
  "Exchange of logos for use in flyers and promotional materials",
];

const jointMeetingPoints = [
  "Two or more SNCC members are involved in developing meeting content.",
  "Two or more SNCC members are involved in presentations.",
  "Funding by SNCC for meeting expenses or travel expenses for speakers is equally matched by the partner organization.",
  "One team member from the Executive committee is designated by the SNCC President as being responsible for working out the details and co-drafting a letter of agreement.",
  "Joint marketing involves equal placement of the SNCC logo with that of the partner organization.",
  "Joint marketing efforts involving website placement, e-mail blasts, flyers and signage are the same as that for meeting endorsement (see above).",
  "Details of the agreement will be drafted in a letter of agreement, which must be approved by SNCC’s Executive Committee.",
  "The letter of agreement for joint meeting sponsorship requiring SNCC funding must be approved by a majority of the SNCC College Board.",
  "All financial aid received for these joint meetings with other bodies should be disclosed beforehand and should be equally divided amongst both organizations. All financial benefits received from companies should be as per the norms of new NMC guidelines.",
  "Applications for joint meetings should reach the Secretariat at least 3 months prior to the main event.",
];

const researchSteps = [
  {
    title: "Research Proposal",
    text: "The proposal should be focused on areas of interest of SNCC i.e. topics related to neurocritical care.",
  },
  {
    title: "Study Proforma",
    text: "Detailed study Proforma needs to be submitted.",
  },
  {
    title: "Sponsors / Consent",
    text: "List of sponsors/consent.",
  },
  {
    title: "Review and Approvals",
    text: "Study Proforma presented in front of all board members/executive members, ethical clearance, CTRI registration.",
  },
  {
    title: "Financial Disclosure",
    text: "Financial disclosure. The financial aid will be reviewed and final approval is subject to committee’s decision. The GST bill has to be provided. An undertaking must be taken between the SNCC and the researcher. If the researcher is a student, then the guide will be responsible for the financial aspects.",
  },
  {
    title: "Publication Rights",
    text: "The study once sent for publication should have a mention of endorsement by SNCC.",
  },
  {
    title: "Final Decision",
    text: "The study proposal may be accepted or rejected by the board.",
  },
];

const NumberedList = ({ items }) => (
  <div className="ep-numbered-list">
    {items.map((item, index) => (
      <div className="ep-numbered-item" key={index}>
        <span className="ep-number">{String(index + 1).padStart(2, "0")}</span>
        <p>{item}</p>
      </div>
    ))}
  </div>
);

const CheckList = ({ items }) => (
  <div className="ep-check-list">
    {items.map((item, index) => (
      <div className="ep-check-item" key={index}>
        <CheckCircle2 size={19} />
        <p>{item}</p>
      </div>
    ))}
  </div>
);

const SectionHeading = ({ number, icon, title }) => (
  <div className="ep-section-heading">
    <div className="ep-section-icon">{icon}</div>
    <div className="ep-section-title">
      <span>POLICY SECTION {number}</span>
      <h2>{title}</h2>
    </div>
    <span className="ep-heading-number">{number}</span>
  </div>
);

const EndorsementPolicy = () => {
  return (
    <div className="endorsement-page">
      {/* HERO HEADER */}
      <section className="ep-hero">
        <div className="ep-hero-decoration ep-decoration-one"></div>
        <div className="ep-hero-decoration ep-decoration-two"></div>

        <div className="ep-hero-inner">
          <div className="ep-brand">
            <div className="ep-logo-wrap">
              <img
                src="/images/sncc-logo.webp"
                alt="Society of Neurocritical Care Logo"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <Stethoscope className="ep-logo-fallback" size={48} />
            </div>

            <div className="ep-brand-divider"></div>

            <div className="ep-brand-content">
              <span className="ep-brand-kicker">
                SOCIETY OF NEUROCRITICAL CARE
              </span>

              <h1>
                Endorsement
                <br />
                <span>Policy</span>
              </h1>

              <div className="ep-title-meta">
                <span className="ep-india-label">(SNCC - INDIA)</span>
                <span className="ep-policy-pill">OFFICIAL POLICY</span>
              </div>

              <p>
                Guidelines and policies for endorsement of scientific
                meetings, research, studies and professional activities.
              </p>

              <div className="ep-hero-bottom-line">
                <span>
                  <ShieldCheck size={16} />
                  Scientific Excellence
                </span>
                <i></i>
                <span>
                  <BookOpen size={16} />
                  Research & Education
                </span>
              </div>
            </div>
          </div>

          <div className="ep-hero-symbol">
            <div className="ep-symbol-circle">
              <ShieldCheck size={76} strokeWidth={1.1} />
            </div>
            <span>NEUROCRITICAL CARE</span>
            <small>EDUCATION • RESEARCH • COLLABORATION</small>
          </div>
        </div>

        <div className="ep-gold-bottom"></div>
      </section>

      <main className="ep-container">
        {/* INTRODUCTION */}
        <section className="ep-intro">
          <div className="ep-intro-top">
            <span className="ep-overline">OUR COMMITMENT</span>
            <div className="ep-intro-icon">
              <BookOpen size={25} />
            </div>
          </div>

          <h2>Supporting Excellence in Neurocritical Care</h2>

          <p>
            SNCC aims to support and promote the advancement of knowledge in
            neurocritical care medicine and help to improve standards of
            multidisciplinary care to neurocritically ill patients and their
            families through education, research and professional development.
          </p>

          <p>
            To bring clarity, consistency, and transparency to the endorsement
            process SNCC has drafted this document. This document outlines the
            SNCC’s position and process on the development and endorsement
            policies.
          </p>

          <div className="ep-intro-footer">
            <span>
              <ShieldCheck size={17} />
              Society of Neurocritical Care
            </span>
            <span>SNCC - INDIA</span>
          </div>
        </section>

        {/* ENDORSEMENT AREAS */}
        <section className="ep-overview">
          <div className="ep-section-top">
            <span className="ep-overline">ENDORSEMENT AREAS</span>
            <h2>Areas of Endorsement</h2>
            <p>
              SNCC provides endorsement consideration in the following areas.
            </p>
          </div>

          <div className="ep-overview-grid">
            <article className="ep-overview-card">
              <div className="ep-overview-card-top">
                <div className="ep-overview-icon">
                  <GraduationCap size={29} />
                </div>
                <span className="ep-card-count">01</span>
              </div>
              <span className="ep-card-tag">EDUCATION</span>
              <h3>Meetings / Teaching Programs</h3>
              <p>
                Scientific meetings, educational programs, workshops and
                academic activities.
              </p>
              <div className="ep-card-line"></div>
            </article>

            <article className="ep-overview-card">
              <div className="ep-overview-card-top">
                <div className="ep-overview-icon">
                  <Microscope size={29} />
                </div>
                <span className="ep-card-count">02</span>
              </div>
              <span className="ep-card-tag">RESEARCH</span>
              <h3>Research / Studies</h3>
              <p>
                Research studies, commercial and non-commercial trials and
                scientific projects.
              </p>
              <div className="ep-card-line"></div>
            </article>
          </div>
        </section>

        {/* SECTION 01 */}
        <section className="ep-policy-section">
          <SectionHeading
            number="01"
            icon={<Users size={25} />}
            title="Policy for Endorsement of Meetings"
          />

          <div className="ep-content-card">
            <div className="ep-content-card-label">
              <FileText size={17} />
              <span>MEETING ENDORSEMENT REQUIREMENTS</span>
            </div>

            <p className="ep-lead">
              All scientific programs seeking endorsement must submit a
              preliminary or final program to SNCC that enlists the following:
            </p>

            <NumberedList items={meetingRequirements} />

            <div className="ep-note ep-note-blue">
              <FileCheck size={23} />
              <p>
                Scientific committee members will review the submitted program.
              </p>
            </div>

            <h3 className="ep-subheading">
              Meetings will be judged on the following points:
            </h3>

            <NumberedList items={meetingJudgement} />

            <div className="ep-note ep-note-gold">
              <CheckCircle2 size={24} />
              <p>
                After approval of scientific programme from the Board, SNCC
                will give provide endorsement.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 02 */}
        <section className="ep-policy-section">
          <SectionHeading
            number="02"
            icon={<Award size={25} />}
            title="SNCC Will"
          />

          <div className="ep-benefits-grid">
            {snccBenefits.map((benefit, index) => (
              <article className="ep-benefit-card" key={index}>
                <div className="ep-benefit-icon">{benefit.icon}</div>
                <div>
                  <span className="ep-benefit-number">
                    BENEFIT {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{benefit.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ep-sponsor-card">
            <div className="ep-sponsor-icon">
              <Building2 size={30} />
            </div>
            <div>
              <span>IMPORTANT INFORMATION</span>
              <h3>Sponsoring Organization</h3>
              <p>
                To ensure that all promotional materials of the meeting,
                printed and digital, have the SNCC endorsement logo.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 03 */}
        <section className="ep-policy-section">
          <SectionHeading
            number="03"
            icon={<Handshake size={25} />}
            title="Reciprocal Endorsement of Specialty Sessions"
          />

          <div className="ep-content-card">
            <div className="ep-content-card-label">
              <Handshake size={17} />
              <span>COLLABORATION & PARTNERSHIP</span>
            </div>

            <p>
              SNCC will actively pursue to jointly endorse SPECIFIC meeting
              sessions with other organizations/Society. This would entail a
              session of mutual interest in the SNCC Meeting that is clearly
              labelled as “Endorsed” by another society or organization in
              exchange for a session allotted to Neurocritical care in the
              partner organization’s meeting that is clearly labelled as
              “Endorsed” by SNCC.
            </p>

            <p>
              These collaborations will be coordinated by the Secretary of the
              SNCC during Quarterly Meeting with Executive Committee members
              and act as liaison to the partner organization. Such
              collaborations are subject to approval by the Executive
              Committee.
            </p>

            <h3 className="ep-subheading">
              Reciprocal endorsement of specialty sessions includes:
            </h3>

            <CheckList items={reciprocalPoints} />
          </div>
        </section>

        {/* SECTION 04 */}
        <section className="ep-policy-section">
          <SectionHeading
            number="04"
            icon={<Handshake size={25} />}
            title="Joint Meeting Sponsorship"
          />

          <div className="ep-content-card">
            <div className="ep-content-card-label">
              <Building2 size={17} />
              <span>JOINT MEETING PRINCIPLES</span>
            </div>

            <p>
              SNCC will actively pursue opportunities to jointly organize and
              financially support medical meetings of mutual interest in
              reciprocity with other medical societies and organizations.
              These collaborations will be negotiated by “teams” that include
              the SNCC President, Vice President, SNCC International Committee
              Chair (as appropriate), and other SNCC members designated by the
              President who can act as contact person with the partnering
              organization.
            </p>

            <p>
              Joint meeting sponsorship is designed to be flexible; allowing
              needs to be matched with available resources and is based on
              transparency and reciprocity. Principles of joint meeting
              sponsorship include:
            </p>

            <CheckList items={jointMeetingPoints} />

            <div className="ep-note ep-note-blue ep-note-spaced">
              <Users size={23} />
              <p>
                The joint meeting team is collectively responsible for
                selecting the names of invited speakers in consultation with
                the SNCC Executive Committee.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 05 */}
        <section className="ep-policy-section">
          <SectionHeading
            number="05"
            icon={<Microscope size={25} />}
            title="For Studies / Research Work / For Writing Guidelines"
          />

          <div className="ep-content-card">
            <div className="ep-content-card-label">
              <ClipboardList size={17} />
              <span>RESEARCH ENDORSEMENT PROCESS</span>
            </div>

            <p className="ep-lead">
              For studies/research which needs to be endorsed by SNCC:
            </p>

            <div className="ep-research-timeline">
              {researchSteps.map((step, index) => (
                <div className="ep-research-item" key={index}>
                  <div className="ep-research-marker">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="ep-research-content">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="ep-final-note">
              <div className="ep-final-note-icon">
                <ClipboardList size={27} />
              </div>
              <div>
                <span>FINAL REVIEW</span>
                <h3>Board Review & Final Approval</h3>
                <p>
                  All research proposals submitted for SNCC endorsement are
                  subject to review and final decision by the board.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="ep-footer-card">
          <div className="ep-footer-decoration"></div>

          <div className="ep-footer-icon">
            <ShieldCheck size={39} />
          </div>

          <span className="ep-footer-label">SOCIETY OF NEUROCRITICAL CARE</span>

          <h2>Advancing Neurocritical Care Together</h2>

          <p>
            Society of Neurocritical Care (SNCC-India) remains committed to
            education, research, collaboration and professional development to
            improve neurocritical care standards.
          </p>

          <div className="ep-footer-bottom">
            <span>EDUCATION</span>
            <i></i>
            <span>RESEARCH</span>
            <i></i>
            <span>COLLABORATION</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EndorsementPolicy;