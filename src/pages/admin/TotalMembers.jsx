import React, { useState } from "react";
import { Users, UserCheck, Clock, Globe, Search } from "lucide-react";
import "./TotalMembers.css";

const initialMembers = [
  {
    id: "SNCC-1001",
    name: "Dr. Ajay Kumar",
    email: "ajay.kumar@example.com",
    category: "Physician (National & SAARC)",
    status: "Active",
    joined: "12 Jan 2026"
  },
  {
    id: "SNCC-1002",
    name: "Dr. Neha Sharma",
    email: "neha.sharma@example.com",
    category: "Physician (International)",
    status: "Active",
    joined: "28 Feb 2026"
  },
  {
    id: "SNCC-1003",
    name: "Rohan Verma",
    email: "rohan.verma@example.com",
    category: "Non-Physician",
    status: "Pending",
    joined: "14 Mar 2026"
  },
  {
    id: "SNCC-1004",
    name: "Ananya Iyer",
    email: "ananya.iyer@example.com",
    category: "Student",
    status: "Active",
    joined: "03 Apr 2026"
  }
];

export default function TotalMembers() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredMembers = initialMembers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="admin-members-page">
      <div className="admin-section-head">
        <div>
          <h2>Total Members</h2>
          <p>View and filter registered SNCC members across categories</p>
        </div>
      </div>

      <div className="admin-members-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <Users size={22} />
          </div>
          <div>
            <span>Total Members</span>
            <strong>{initialMembers.length}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <UserCheck size={22} />
          </div>
          <div>
            <span>Active</span>
            <strong>{initialMembers.filter((m) => m.status === "Active").length}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending</span>
            <strong>{initialMembers.filter((m) => m.status === "Pending").length}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <Globe size={22} />
          </div>
          <div>
            <span>International</span>
            <strong>
              {initialMembers.filter((m) => m.category.includes("International")).length}
            </strong>
          </div>
        </div>
      </div>

      <div className="admin-members-card">
        <div className="admin-members-toolbar">
          <div className="admin-search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by ID, name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="admin-filter-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Physician (National & SAARC)">Physician (National & SAARC)</option>
            <option value="Physician (International)">Physician (International)</option>
            <option value="Non-Physician">Non-Physician</option>
            <option value="Student">Student</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-members-table">
            <thead>
              <tr>
                <th>Member ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Category</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="admin-empty-row">
                    No matching members found.
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => (
                  <tr key={member.id}>
                    <td className="admin-id-cell">{member.id}</td>
                    <td className="admin-name-cell">{member.name}</td>
                    <td>{member.email}</td>
                    <td>{member.category}</td>
                    <td>{member.joined}</td>
                    <td>
                      <span
                        className={`admin-status-pill ${
                          member.status === "Active" ? "active" : "pending"
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

