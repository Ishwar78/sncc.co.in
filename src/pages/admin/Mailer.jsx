import React, { useState } from "react";
import { Mail, Send, Clock } from "lucide-react";
import "./Mailer.css";

const initialHistory = [
  {
    id: 1,
    subject: "Welcome to SNCC Annual Conference 2026",
    group: "All Active Members",
    recipients: 184,
    date: "18 Dec 2026"
  },
  {
    id: 2,
    subject: "Quarterly Newsletter - Issue 14",
    group: "Physicians & Students",
    recipients: 240,
    date: "05 Dec 2026"
  }
];

export default function Mailer() {
  const [history, setHistory] = useState(initialHistory);
  const [group, setGroup] = useState("All Active Members");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sentNotice, setSentNotice] = useState("");

  const handleSendMail = (e) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;

    const newCampaign = {
      id: Date.now(),
      subject: subject.trim(),
      group,
      recipients: 120,
      date: "Just now"
    };

    setHistory([newCampaign, ...history]);
    setSubject("");
    setBody("");
    setSentNotice(`Email queued for "${group}".`);
    setTimeout(() => setSentNotice(""), 3000);
  };

  return (
    <div className="admin-mailer-page">
      <div className="admin-section-head">
        <div>
          <h2>Mailer</h2>
          <p>Compose and send bulk email updates to SNCC members</p>
        </div>
      </div>

      <div className="admin-mailer-grid">
        <form className="admin-mailer-composer" onSubmit={handleSendMail}>
          <h3>Compose Email</h3>

          {sentNotice && <div className="admin-mailer-success">{sentNotice}</div>}

          <div className="admin-mailer-field">
            <label htmlFor="mailer-group">Recipient Group</label>
            <select
              id="mailer-group"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <option value="All Active Members">All Active Members</option>
              <option value="Physicians (National & SAARC)">Physicians (National & SAARC)</option>
              <option value="Physicians (International)">Physicians (International)</option>
              <option value="Non-Physicians">Non-Physicians</option>
              <option value="Students">Students</option>
            </select>
          </div>

          <div className="admin-mailer-field">
            <label htmlFor="mailer-subject">Subject</label>
            <input
              id="mailer-subject"
              type="text"
              placeholder="Enter email subject line"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="admin-mailer-field">
            <label htmlFor="mailer-body">Email Body</label>
            <textarea
              id="mailer-body"
              rows="6"
              placeholder="Write your email content here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <button type="submit" className="admin-mailer-send-btn">
            <Send size={16} />
            <span>Send Email Campaign</span>
          </button>
        </form>

        <div className="admin-mailer-history">
          <h3>Sent Mail History</h3>

          <div className="admin-mailer-list">
            {history.map((item) => (
              <div className="admin-mailer-item" key={item.id}>
                <div className="admin-mailer-icon">
                  <Mail size={18} />
                </div>

                <div className="admin-mailer-meta">
                  <h4>{item.subject}</h4>
                  <p>Group: {item.group}</p>
                  <div className="admin-mailer-footer">
                    <span>{item.recipients} recipients</span>
                    <span>
                      <Clock size={12} /> {item.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

