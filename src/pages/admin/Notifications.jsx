import React, { useState } from "react";
import { Bell, Send, CheckCheck } from "lucide-react";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "SNCC Annual Conference 2026 Registration Open",
    audience: "All Members",
    message: "Early-bird registration is now open for all SNCC members.",
    time: "2 hours ago",
    unread: true
  },
  {
    id: 2,
    title: "Executive Committee Meeting Reminder",
    audience: "Office Bearers",
    message: "Monthly review meeting scheduled for Friday at 5:00 PM IST.",
    time: "Yesterday",
    unread: false
  }
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [title, setTitle] = useState("");
  const [audience, setAudience] = useState("All Members");
  const [message, setMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    const newItem = {
      id: Date.now(),
      title: title.trim(),
      audience,
      message: message.trim(),
      time: "Just now",
      unread: true
    };

    setNotifications([newItem, ...notifications]);
    setTitle("");
    setMessage("");
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="admin-notifications-page">
      <div className="admin-notif-header">
        <div>
          <h2>Notifications</h2>
          <p>Broadcast announcements and alerts to SNCC members</p>
        </div>

        <button
          type="button"
          className="admin-mark-read-btn"
          onClick={markAllRead}
        >
          <CheckCheck size={16} />
          <span>Mark All Read</span>
        </button>
      </div>

      <div className="admin-notif-grid">
        <form className="admin-notif-composer" onSubmit={handleSend}>
          <h3>Send New Notification</h3>

          <div className="admin-notif-field">
            <label htmlFor="notif-title">Title</label>
            <input
              id="notif-title"
              type="text"
              placeholder="Enter notification title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="admin-notif-field">
            <label htmlFor="notif-audience">Target Audience</label>
            <select
              id="notif-audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
            >
              <option value="All Members">All Members</option>
              <option value="Physicians">Physicians</option>
              <option value="Students">Students</option>
              <option value="Office Bearers">Office Bearers</option>
            </select>
          </div>

          <div className="admin-notif-field">
            <label htmlFor="notif-message">Message</label>
            <textarea
              id="notif-message"
              rows="4"
              placeholder="Write your announcement message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="admin-notif-send-btn">
            <Send size={16} />
            <span>Publish Notification</span>
          </button>
        </form>

        <div className="admin-notif-list-card">
          <h3>Recent Notifications</h3>

          <div className="admin-notif-list">
            {notifications.map((item) => (
              <div
                className={`admin-notif-item ${item.unread ? "unread" : ""}`}
                key={item.id}
              >
                <div className="admin-notif-icon">
                  <Bell size={18} />
                </div>

                <div className="admin-notif-body">
                  <div className="admin-notif-top">
                    <h4>{item.title}</h4>
                    <span className="admin-notif-time">{item.time}</span>
                  </div>
                  <span className="admin-notif-audience">{item.audience}</span>
                  <p>{item.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

