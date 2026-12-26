
import React, { useState } from "react";
import {
  FileText,
  CreditCard,
  Target,
  Eye,
  BookOpen,
  ArrowRight,
  Scale,
  ShieldCheck,
  Users,
  Award,
  Gift,
  UserCheck,
  Calendar,
  FileEdit
} from "lucide-react";
import "./Bylaws.css";

const sectionIcons = {
  preamble: <Scale size={20} />,
  aims: <Target size={20} />,
  conduct: <ShieldCheck size={20} />,
  management: <Users size={20} />,
  memberships: <Award size={20} />,
  benefits: <Gift size={20} />,
  "office-bearers": <UserCheck size={20} />,
  meetings: <Calendar size={20} />,
  amendments: <FileEdit size={20} />
};

const sections = [
  {
    id: "preamble",
    title: "1.0 Preamble",
    content: [
      "The society is based on the founding principle of improving patient outcome and safety through training, research, collaboration with international societies and setting benchmarks of best practice. The principles adopted are not laws but essentials of good professional behaviour based on honesty and integrity, which is expected from all members of this society.",
      "The primary goal of this document is to promote the highest quality of ethical standards and to reinforce the importance of professionalism expected of all members."
    ]
  },
  {
    id: "aims",
    title: "2.0 Aims and Objectives of the Society",
    list: [
      ["2.1", "To improve the knowledge, skills and performance of all practitioners involved in the management of the neurosurgical/neurological patients by setting guidelines and benchmarks of best practice akin to international standards."],
      ["2.2", "To strengthen the chain of survival by imparting evidence-based training and consolidating the management of the patient with neurological emergencies. The society will be responsible for the development and updating of specialized training requirements for neuro-critical care practice with the goal of ‘Educating to Save the Brain’."],
      ["2.3", "To conduct training and workshops with various hospitals, clinical organizations and any scientific/medical body (society, committee, Association etc) falling under the purview of Medical Education."],
      ["2.4", "To conduct fellowships in collaboration with partner hospitals, train individual trainees through certification and conduct various marketing activities like academic events, CMEs, Workshops, etc and participate at national level events to further enhance and develop the society."],
      ["2.5", "To work towards affiliations from international and national societies of repute."],
      ["2.6", "To work with the major teaching hospitals and centres of excellences to establish the criteria and mechanisms by which candidates completing workshops/certifications/fellowship program will become certified in that subspecialty area and maintain their certification via regular examination process."],
      ["2.7", "Additionally, this society will promulgate study and analysis of outcomes relative to neurocritical care subspecialty training and when necessary develop and monitor programs, for the growth of the society."],
      ["2.8", "The society will enter multiple partnerships with the medical industry, pharmaceuticals and other service providers in the field of Neuro-critical care to develop the society and future of this field in the country."]
    ]
  },
  {
    id: "conduct",
    title: "3.0 Code of Professional Conduct (COPC)",
    list: [
      ["3.1", "SNCC is not a regulatory body nor does it adjudicate legal claims brought by patients, families, or any person. The COPC does not define or establish a community standard. The COPC is not intended, nor should it be used, to support a cause of action, create a presumption of a breach of legal duty, or form a basis for civil liability."],
      ["3.2", "Members shall restrict their practice to what they are competent to deliver based on training, experience, and reasonably attempt to practice evidence-based medicine. Members shall be involved in continuing education activities in order to keep up-breast with new technology in neurocritical care. Additionally, they should pursue, obtain and maintain formal credentialing relevant to their area of practice."],
      ["3.3", "If a member has concerns about the professional competence of a colleague, he or she is encouraged to raise such concerns with the individual. All members are also expected to follow the reporting requirements of their state’s or local jurisdiction’s professional practice standards."],
      ["3.4", "All members shall strive to achieve the highest order of honesty and integrity in all matters related to the society."],
      ["3.5", "All members shall aim to demonstrate thorough professional behaviour in all dealings with the society and its members or trainees."]
    ]
  },
  {
    id: "management",
    title: "4.0 Management of the Society",
    content: [
      "The affairs of the society will be managed by the Core Committee of SNCC comprising of the following Office Bearers:"
    ],
    numberedList: [
      "President",
      "Vice President",
      "Secretary",
      "Treasurer",
      "Executive Committee"
    ],
    list: [
      ["4.2", "The 1st Office bearers, the founders of the society will be in office for 02 years. The following positions will be contested by a general election, after every 02 years: President, Vice President, Secretary, Treasurer."],
      ["4.3", "The nominations for these above posts will be reviewed by the Executive Committee and only shortlisted candidates would be allowed to stand for the elections."],
      ["4.4", "The founding 10 executive council members will remain in the post till 2 initial consecutive terms to ensure survival, establishment and positive growth of the society."]
    ]
  },
  {
    id: "memberships",
    title: "5.0 Memberships",
    content: [
      "The Society shall have three classes of members, designated as full, student, and honorary members."
    ],
    subsections: [
      {
        title: "(a) Life Members",
        content: "For eligibility as a full member of the Society an individual must be a physician, nurse, pharmacist, advanced practitioner, or other professional who has an interest in neurocritical care and/or participates in the management of critically-ill neurological patients."
      },
      {
        title: "(b) Student Members",
        content: "For eligibility as a student member in the society an individual must be a physician, nurse, pharmacist, advanced practitioner, or other professional holding a residency or training position in neurocritical care setting who has demonstrated an interest in neurocritical care."
      },
      {
        title: "(c) Honorary Members",
        content: "Honorary Members are those who, by reason of professional qualifications and contributions to the field of neurocritical care are deemed worthy of such selection to membership of the Society."
      }
    ],
    list: [
      ["5.1", "Life Membership: Rs 4500/-"],
      ["5.2", "Honorary Membership: For Individuals with exemplary contribution to the field of Neurocritical Care"],
      ["5.3", "Student Membership: Rs 3000/- with added benefits (TBC)"],
      ["5.4", "Lifetime Overseas Membership: USD 75/-"],
      ["5.5", "Non-physician Membership (Indian): Rs 1000/-"],
      ["5.6", "Non-physician Membership (Overseas): USD 75/-"]
    ]
  },
  {
    id: "benefits",
    title: "6.0 Membership Benefits",
    list: [
      ["6.1", "Access to online resources"],
      ["6.2", "Access to quarterly newsletter"],
      ["6.3", "Subsidised registration fees in annual meeting of the society"],
      ["6.4", "Annual Two Travel Bursary for the members in training"],
      ["6.5", "Subsidised Medical Indemnity Insurance * (TBC)"]
    ]
  }
];

const officeBearers = [
  {
    title: "7.1 President",
    eligibility: [
      "Minimum 14 years clinical practice in neurocritical care & neuro-anaesthesia",
      "At least 15 publications in peer reviewed journals [National and International]",
      "Membership of the SNCC for at least 3 consecutive years",
      "Should have attended at least 2 meetings in last 3 years",
      "Good standing with their respective state/central registration body",
      "Forwarded by at least 2 members of the SNCC (who themselves been in membership for 3 years)"
    ],
    duties: [
      "Shall chair and regulate the working of the general body.",
      "Shall chair and regulate the working of the executive council.",
      "Shall present the annual report to the General body.",
      "Shall preside over the proceedings of the annual conference.",
      "Shall call upon mid-term meeting as and when necessary.",
      "Shall represent the society in government dealings.",
      "Shall be responsible for discipline of the society.",
      "Shall coordinate the activities and functions of the sub-committee, if any.",
      "Shall closely supervise the journal activities (financial and quality of the articles).",
      "Shall closely coordinate the financiers of the association.",
      "Shall perform such other duties as provided in the bylaws."
    ]
  },
  {
    title: "7.2 Vice President",
    eligibility: [
      "Minimum 10 years clinical practice in neurocritical care & neuro-anaesthesia",
      "At least 10 publications in peer reviewed journals",
      "Membership of the SNCC for at least 3 consecutive years",
      "Should have attended at least 2 meetings in last 3 years",
      "Good standing with their respective state/central registration body",
      "Forwarded by at least 2 members of the SNCC (who themselves been in membership for 3 years)"
    ],
    duties: [
      "Shall chair and regulate the working of the general body.",
      "Will be chairman of the scientific sessions of the annual conferences.",
      "Will closely oversee the activities of the journal.",
      "Will be responsible for the periodic release of the news bulletin in close cooperation with secretary.",
      "Will be the spokesperson for the scientific activities.",
      "Will be directly responsible for the conduct of scientific proceedings of the annual conference.",
      "Will be responsible for all the responsibilities of the president in case of vacancy of the presidential post, for the remaining period."
    ]
  },
  {
    title: "7.3 Secretary",
    eligibility: [
      "Minimum 09 years clinical practice in neurocritical care & neuro-anaesthesia",
      "At least 05 publications in peer reviewed journals",
      "Membership of the SNCC for at least 3 consecutive years",
      "Should have attended at least 2 meetings in last 3 years",
      "Good standing with their respective state/central registration body",
      "Forwarded by at least 2 members of the SNCC (who themselves been in membership for 3 years)"
    ],
    duties: [
      "Serves as official correspondent of the association.",
      "Directly and indirectly responsible for all the official matters of the association.",
      "Maintain the records of the membership of the association.",
      "Maintain close liaison between the various functionaries of the association.",
      "Work in close association with the treasurer as a team.",
      "Maintain the laws and bylaws of the association and inform changes as approved by the general body meeting.",
      "Arrange for mid-term meetings in close liaison with the president.",
      "Guide the Organising secretary of the annual meets on behalf of the president.",
      "Keep members well informed with activities of the society through newsletter in close association with VP.",
      "Send notice for election to various posts in month of September via newsletter, defining eligibility criteria and tenure.",
      "Give due notice through newsletter about the annual meets.",
      "Maintain the minutes of general body meeting.",
      "Present the report of the association at the general body meeting.",
      "Officiate as VP in case of vacancy due to unforeseen circumstances.",
      "Act as executive head of the association in activation, coordination of all activities of the association.",
      "Maintain attendance register of the conference and general body meeting.",
      "Issue eligibility slip for voters during election.",
      "Arrange for conduct of elections."
    ]
  },
  {
    title: "7.4 Treasurer",
    eligibility: [
      "Minimum 09 years clinical practice in neurocritical care & neuro-anaesthesia",
      "At least 05 publications in peer reviewed journals",
      "Membership of the SNCC for at least 3 consecutive years",
      "Should have attended at least 2 meetings in last 3 years",
      "Good standing with their respective state/central registration body",
      "Forwarded by at least 2 members of the SNCC (who themselves been in membership for 3 years)"
    ],
    duties: [
      "Maintain a record of receipts and the expense of the society, duly audited by internal auditors and chartered accountants.",
      "Present the duly audited account at the General body meeting.",
      "Manage financial year records (01 April to 31 March).",
      "Maintain the account of all donations and gifts.",
      "Submit the receipt of the subscription by members of the association.",
      "In case of vacancy, the Secretary will take over until a suitable arrangement is made by the President."
    ]
  }
];

const laterSections = [
  {
    id: "disciplinary",
    title: "8.0 Disciplinary Committee",
    content: [
      "Comprises of the following members and presides over all disciplinary matters. For disciplinary matters involving any member of the disciplinary committee, the person or persons shall be replaced by the patrons."
    ],
    numberedList: ["President", "Vice President", "Secretary"],
    subsections: [
      {
        title: "Resignations and Removal of Office Bearers",
        content: [
          "(a) Any office bearer of the Society may resign at any time by giving written notice to the President, or to the Secretary. Such resignation shall take effect at the time specified therein or, if no time be specified, then on delivery.",
          "(b) Any or all of the office bearers may be removed for cause by vote of the full members. Any or all of the directors may be removed without cause by vote of the full members."
        ]
      }
    ]
  },
  {
    id: "cessation",
    title: "9.0 Cessation/Termination of Membership",
    content: [
      "The society reserves the right to terminate the membership of any member if they are found not to be in good standing with their respective registration bodies or if their actions or behaviour are against those that are expected of a person of responsible status in the society."
    ]
  },
  {
    id: "meetings",
    title: "10.0 Meetings",
    subsections: [
      { title: "10.1 Core Committee Meetings", content: "At least twice a year to start with, then review." },
      { title: "10.2 General Body Meeting", content: "At least once a year. The first meeting to be held at inception of the society." },
      { title: "10.3 Notice of Meetings", content: "" },
      { title: "10.4 (a)", content: "Written notice by any means including electronic communication, shall be given to each member, and such notice shall state the place, date and hour of the meeting. Notice of any Special Meeting shall also state the purpose(s) for which the meeting is being called." },
      { title: "10.5 (b)", content: "" },
      { title: "10.6 (c)", content: "Notice of meeting need not be given to any member that submits a signed waiver of notice, in person or by proxy, whether before or after the meeting. The attendance of any member at a meeting in person or by proxy, without protesting prior to the conclusion of the meeting the lack of notice of such meeting, shall constitute a waiver of notice by such member." },
      { title: "10.7 Annual Meetings", content: "As soon as practical after each annual election of directors, the Office bearers shall meet for organization and other business. Notice of such meeting need not be given. Such first meeting may be held at another time, and if so, notice shall be given as provided for special meetings of the Office bearers." },
      { title: "10.8 Regular Meetings", content: "Regular meetings of the Office bearers may be held without notice at such times as may be fixed from time to time by resolution of the Office bearers." },
      { title: "10.9 Special Meetings", content: "Special meetings of the Office bearers shall be held whenever called by the President. Notice shall be given orally, by telefax, by mail, or by email and shall state the purposes, time, and place of the meeting. If given orally or by telephone, at least 1 day before; if by telefax, mail, or email, at least 3 days before the meeting." },
      { title: "10.10 Quorum and Adjourned Meetings", content: "A simple majority of those in attendance shall constitute a quorum for elections and ordinary business." },
      {
        title: "10.11 Quorum",
        content: [
          "(a) A majority of the Board of Directors shall constitute a quorum for the transaction of business.",
          "(b) A majority of the directors present, whether or not a quorum is present, may adjourn any meeting to another time and place without notice to any director."
        ]
      },
      { title: "Place of Meeting", content: "The office bearers may hold meetings at the principal office of the Society, or at such place(s) or in electronic format as determined by resolution." }
    ]
  },
  {
    id: "newsletter",
    title: "11.0 Newsletter & Journal",
    content: [
      "The aim is to publish a regular newsletter to disseminate information regarding simulation and training. This may grow into a formal peer-reviewed journal in the future as the society grows. For this purpose, an Editor-in-Chief would be selected through a formal recruitment process."
    ]
  },
  {
    id: "finances",
    title: "12.0 Finances",
    list: [
      ["12.1", "All members of the society are honorary members and are not on any payrolls of the society."],
      ["12.2", "A detailed account of all funds received and allocated will be kept by the treasurer, with annual audit by an independent person or accounts company. Financial matters are first reported to the disciplinary committee."],
      ["12.3", "The signing authority for all financial matters rests with the President and the Treasurer."],
      ["12.4", "Subscription monies and external funding are used for meetings, training, workshops, and CME activities. No payments are made to any executive or faculty member for their contributions."],
      ["12.5", "Lifetime subscription rate is fixed at Rs 5000/- (subject to revision)."],
      ["12.6", "Membership for candidates in training is subsidised (subject to change by the society)."],
      ["12.7", "Maintenance of the official website and incidental expenses of CME organisation are funded through the society budget."]
    ]
  },
  {
    id: "annual-report",
    title: "13.0 Annual Report",
    content: [
      "The Office bearers shall present at the Annual Meeting of members a report certified by a firm of independent public accountants selected by the board or verified by a majority of the directors, showing in appropriate detail the following:"
    ],
    bulletList: [
      "(a) A summary of the assets and liabilities, including the trust funds, of the Society as of the end of the last fiscal year.",
      "(b) Any significant changes in assets and liabilities, including trust funds, during said fiscal period.",
      "(c) A summary of the revenue or receipts of the Society, both unrestricted and restricted to particular purposes during said fiscal period.",
      "(d) A summary of the expenses or disbursements of the Society for both general and restricted purposes, during said fiscal period."
    ],
    footer: "This report shall be filed with the records of this Society and a copy thereof entered in the minutes of the proceedings of the Annual Meeting of the members."
  },
  {
    id: "records",
    title: "14.0 Books and Records",
    content: ["There shall be kept at the office of the Society:"],
    bulletList: [
      "Correct and complete set of records of account",
      "Minutes of the proceedings of the members, the Office bearers and the Executive Committee",
      "A current list of the directors and officers of the Society and their residence addresses",
      "A copy of these by-laws",
      "A copy of the Society’s application for recognition of exemption with the Internal Tax Service",
      "Copies of the past three years information returns to the Internal Tax Service"
    ]
  },
  {
    id: "amendments",
    title: "15.0 Amendments",
    content: [
      "Amendments to the Bylaws may be proposed on resolution by majority of the Board. Such amendments shall be presented to the voting membership for electronic voting. The Bylaws may be amended by a simple majority of electronic votes received."
    ]
  }
];

const navigation = [
  ["preamble", "Preamble"],
  ["aims", "Aims & Objectives"],
  ["conduct", "Professional Conduct"],
  ["management", "Management"],
  ["memberships", "Memberships"],
  ["benefits", "Membership Benefits"],
  ["office-bearers", "Office Bearers"],
  ["disciplinary", "Disciplinary Committee"],
  ["cessation", "Termination of Membership"],
  ["meetings", "Meetings"],
  ["newsletter", "Newsletter & Journal"],
  ["finances", "Finances"],
  ["annual-report", "Annual Report"],
  ["records", "Books & Records"],
  ["amendments", "Amendments"]
];

function ContentList({ items, numbered = false }) {
  if (!items) return null;

  return (
    <ul className={numbered ? "bylaws-numbered-list" : "bylaws-list"}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function NumberedContent({ items }) {
  if (!items) return null;

  return (
    <div className="bylaws-numbered-content">
      {items.map(([number, text]) => (
        <div className="bylaws-content-row" key={number}>
          <span className="content-number">{number}</span>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function BylawsSection({ section }) {
  const match = section.title.match(/^(\d+\.\d+)\s+(.*)$/);
  const secNumber = match ? match[1] : "";
  const secTitle = match ? match[2] : section.title;

  return (
    <section className="bylaws-section" id={section.id}>
      <div className="bylaws-sec-header">
        <div className="bylaws-sec-title-wrap">
          {secNumber && (
            <span className="bylaws-sec-num">
              <span>{secNumber}</span>
              <span className="bylaws-sec-ribbon" aria-hidden="true"></span>
            </span>
          )}
          <h2>{secTitle}</h2>
        </div>

        <div className="bylaws-sec-icon" aria-hidden="true">
          {sectionIcons[section.id] || <FileText size={20} />}
        </div>
      </div>

      {section.content?.map((text, index) => (
        <p
          className={`bylaws-paragraph ${
            section.id === "preamble" ? "bylaws-preamble-item" : ""
          }`}
          key={index}
        >
          {text}
        </p>
      ))}

      {section.numberedList && (
        <ContentList items={section.numberedList} numbered />
      )}

      {section.list && <NumberedContent items={section.list} />}

      {section.bulletList && (
        <ContentList items={section.bulletList} />
      )}

      {section.subsections?.map((sub, index) => (
        <div className="bylaws-subsection" key={index}>
          <h3>{sub.title}</h3>
          {Array.isArray(sub.content)
            ? sub.content.map((paragraph, i) => (
                <p className="bylaws-paragraph" key={i}>{paragraph}</p>
              ))
            : <p className="bylaws-paragraph">{sub.content}</p>
          }
        </div>
      ))}

      {section.footer && (
        <p className="bylaws-paragraph bylaws-footer-text">
          {section.footer}
        </p>
      )}
    </section>
  );
}

function OfficeBearerSection({ member }) {
  return (
    <div className="office-bearer-card">
      <h3>{member.title}</h3>

      <div className="office-bearer-content">
        <div className="office-content-block">
          <h4><span>01</span> Eligibility</h4>
          <ContentList items={member.eligibility} />
        </div>

        <div className="office-content-block duties-block">
          <h4><span>02</span> Duties</h4>
          <ContentList items={member.duties} />
        </div>
      </div>
    </div>
  );
}

export default function Bylaws() {
  const [activeNav, setActiveNav] = useState("preamble");

  return (
    <main className="bylaws-page">

      {/* HERO HEADER */}
      <section className="bylaws-hero">
        <div className="bylaws-hero-waves" aria-hidden="true"></div>

        <div className="bylaws-hero-brain" aria-hidden="true">
          <svg viewBox="0 0 280 180" fill="none">
            <path
              d="M0 115 H55 L68 95 L80 135 L94 75 L106 115 H135"
              stroke="rgba(240, 202, 89, 0.75)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="195" cy="90" r="68" fill="url(#brainGlow)" />
            <path
              d="M155 95c0-26 20-45 45-45 22 0 38 15 41 34 8 5 12 14 10 24-2 12-12 20-24 20h-12v18c0 6-5 11-11 11h-10c-5 0-9-4-9-9v-14h-12c-10 0-18-8-18-18 0-7 4-13 9-16-1-2-9-2-9-5z"
              stroke="rgba(120, 175, 255, 0.65)"
              strokeWidth="2.2"
              fill="rgba(75, 130, 245, 0.14)"
            />
            <path
              d="M174 74c8-8 24-8 34 0M168 94c12-6 30-4 42 5M182 112c10-4 20-2 28 4"
              stroke="rgba(165, 210, 255, 0.55)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <defs>
              <radialGradient id="brainGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(90, 160, 255, 0.45)" />
                <stop offset="100%" stopColor="rgba(90, 160, 255, 0)" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        <div className="bylaws-hero-inner">
          <div className="bylaws-hero-logo-box">
            <img
              src="/images/sncc-logo.webp"
              alt="SNCC India Logo"
              className="bylaws-logo"
            />
          </div>

          <span className="bylaws-hero-vdivider" aria-hidden="true"></span>

          <div className="bylaws-hero-info">
            <h1>
              SOCIETY OF <br />
              NEUROCRITICAL CARE
            </h1>

            <div className="bylaws-hero-subrow">
              <span className="bylaws-hero-short">(SNCC - INDIA)</span>
              <span className="bylaws-hero-pill">BYLAWS</span>
            </div>

            <p className="bylaws-hero-subtitle">
              Official Governing Document of the Society
            </p>

            <div className="bylaws-hero-meta">
              <span>
                <FileText size={15} />
                Registration No. S/RS/DW(SW)/314/2018
              </span>
              <span className="bylaws-meta-sep" aria-hidden="true">|</span>
              <span>
                <CreditCard size={15} />
                PAN No. AAHAT0528J
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bylaws-introduction">
        <div className="bylaws-intro-inner">
          <div className="bylaws-intro-overline">
            <span></span>
            <span>ABOUT OUR SOCIETY</span>
            <span></span>
          </div>
          <h2>Our Commitment to Neurocritical Care</h2>
          <p>
            A dedicated society created by a group of neuro-intensivists
            towards improving the management and outcomes of neurocritical care patients.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="mission-vision">
        <div className="mission-vision-card">
          <div className="mv-icon-wrap">
            <div className="mv-icon">
              <Target size={26} />
            </div>
          </div>
          <div className="mv-body">
            <span>OUR MISSION</span>
            <p>
              The aim of this society is to promote best practices in the
              management of neurocritical care through teaching, training,
              collaborative research and setting standards of clinical care
              instituted via international guidelines of best practice.
            </p>
          </div>
        </div>

        <div className="mission-vision-card">
          <div className="mv-icon-wrap">
            <div className="mv-icon">
              <Eye size={26} />
            </div>
          </div>
          <div className="mv-body">
            <span>OUR VISION</span>
            <p>
              To ensure evidence-based standardised clinical care for all
              neuro-critical care patients across the country through the
              collective efforts of its members.
            </p>
          </div>
        </div>
      </section>

      {/* DOCUMENT CONTENT */}
      <div className="bylaws-layout">

        {/* TABLE OF CONTENTS */}
        <aside className="bylaws-sidebar">
          <div className="sidebar-inner">
            <div className="sidebar-heading">
              <BookOpen className="sidebar-heading-icon" size={24} />
              <div>
                <span>DOCUMENT NAVIGATION</span>
                <h3>Table of Contents</h3>
              </div>
            </div>

            <nav className="bylaws-navigation">
              {navigation.map(([id, label], index) => (
                <a
                  href={`#${id}`}
                  key={id}
                  className={activeNav === id ? "active" : ""}
                  onClick={() => setActiveNav(id)}
                >
                  <span className="nav-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="nav-label">{label}</span>
                  <ArrowRight size={14} className="nav-arrow" />
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN DOCUMENT */}
        <article className="bylaws-document">

          {sections.map(section => (
            <BylawsSection key={section.id} section={section} />
          ))}

          {/* 7.0 OFFICE BEARERS */}
          <section className="bylaws-section" id="office-bearers">
            <div className="bylaws-sec-header">
              <div className="bylaws-sec-title-wrap">
                <span className="bylaws-sec-num">
                  <span>7.0</span>
                  <span className="bylaws-sec-ribbon" aria-hidden="true"></span>
                </span>
                <h2>Eligibility of Office Bearers</h2>
              </div>

              <div className="bylaws-sec-icon" aria-hidden="true">
                {sectionIcons["office-bearers"]}
              </div>
            </div>

            {officeBearers.map(member => (
              <OfficeBearerSection key={member.title} member={member} />
            ))}

            <div className="office-bearer-card">
              <h3>7.5 Executive Committee</h3>
              <div className="office-bearer-content">
                <div className="office-content-block">
                  <ContentList items={[
                    "Only members registered with the society for at least 1 year will be eligible to stand in the general elections for the Executive Committee.",
                    "The election would be open to all members for voting via a secret ballot."
                  ]} />
                </div>
              </div>
            </div>
          </section>

          {laterSections.map(section => (
            <BylawsSection key={section.id} section={section} />
          ))}

          {/* END NOTE */}
          <div className="bylaws-end-note">
            <div className="end-note-icon">✦</div>
            <h2>Society of Neurocritical Care</h2>
            <p>Educating to Save the Brain</p>
            <span>SNCC - INDIA</span>
          </div>

        </article>
      </div>

    </main>
  );
}
