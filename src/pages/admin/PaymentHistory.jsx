import React, { useState } from "react";
import { CreditCard, CheckCircle2, Clock, Search } from "lucide-react";
import "./PaymentHistory.css";

const transactions = [
  {
    id: "TXN-90412",
    member: "Dr. Ajay Kumar",
    plan: "Physician (National & SAARC)",
    amount: "INR 5500/-",
    date: "12 Dec 2026",
    status: "Completed"
  },
  {
    id: "TXN-90413",
    member: "Dr. Neha Sharma",
    plan: "Physician (International)",
    amount: "INR 7150/-",
    date: "15 Dec 2026",
    status: "Completed"
  },
  {
    id: "TXN-90414",
    member: "Rohan Verma",
    plan: "Non-Physician",
    amount: "INR 1650/-",
    date: "19 Dec 2026",
    status: "Pending"
  },
  {
    id: "TXN-90415",
    member: "Ananya Iyer",
    plan: "Student",
    amount: "INR 3850/-",
    date: "22 Dec 2026",
    status: "Completed"
  }
];

export default function PaymentHistory() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = transactions.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(search.toLowerCase()) ||
      txn.member.toLowerCase().includes(search.toLowerCase()) ||
      txn.plan.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || txn.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="admin-payments-page">
      <div className="admin-section-head">
        <div>
          <h2>Payment History</h2>
          <p>Track membership fee payments and transaction statuses</p>
        </div>
      </div>

      <div className="admin-payments-stats">
        <div className="admin-pay-stat">
          <div className="admin-pay-icon">
            <CreditCard size={22} />
          </div>
          <div>
            <span>Total Transactions</span>
            <strong>{transactions.length}</strong>
          </div>
        </div>

        <div className="admin-pay-stat">
          <div className="admin-pay-icon">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Completed</span>
            <strong>{transactions.filter((t) => t.status === "Completed").length}</strong>
          </div>
        </div>

        <div className="admin-pay-stat">
          <div className="admin-pay-icon">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending</span>
            <strong>{transactions.filter((t) => t.status === "Pending").length}</strong>
          </div>
        </div>
      </div>

      <div className="admin-payments-card">
        <div className="admin-payments-toolbar">
          <div className="admin-pay-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by transaction ID, member or plan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="admin-pay-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="admin-pay-table-wrap">
          <table className="admin-payments-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Member Name</th>
                <th>Membership Plan</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="admin-pay-empty">
                    No matching transactions found.
                  </td>
                </tr>
              ) : (
                filtered.map((txn) => (
                  <tr key={txn.id}>
                    <td className="admin-txn-id">{txn.id}</td>
                    <td className="admin-txn-member">{txn.member}</td>
                    <td>{txn.plan}</td>
                    <td className="admin-txn-amount">{txn.amount}</td>
                    <td>{txn.date}</td>
                    <td>
                      <span
                        className={`admin-pay-pill ${
                          txn.status === "Completed" ? "completed" : "pending"
                        }`}
                      >
                        {txn.status}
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

