// src/pages/AdminDashboard.jsx
import React, { useState } from "react";
import ComplaintsTable from "../pages/ComplaintsTable";

export default function AdminDashboard({ complaints = [], assignComplaint }) {
  const [tab, setTab] = useState("new"); // 'new' or 'old'

  const newComplaints = complaints.filter((c) => c.status === "New");
  const oldComplaints = complaints.filter((c) => c.status === "Start Processing" || c.status === "Completed");

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white p-6 border-r">
        <h1 className="text-2xl font-bold mb-6">Admin</h1>

        <div className="space-y-3">
          <button onClick={() => setTab("new")} className={`w-full text-left px-3 py-2 rounded ${tab === "new" ? "bg-blue-600 text-white" : "bg-gray-100"}`}>New Complaints</button>
          <button onClick={() => setTab("old")} className={`w-full text-left px-3 py-2 rounded ${tab === "old" ? "bg-blue-600 text-white" : "bg-gray-100"}`}>Old Complaints</button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <h2 className="text-2xl font-semibold mb-6">{tab === "new" ? "New Complaints" : "Old Complaints"}</h2>

        {tab === "new" ? (
          <ComplaintsTable
            data={newComplaints}
            showAssignControls={true}
            onAssign={(id) => {
              // here you can prompt for department; for demo we use "Department A"
              const departmentName = prompt("Assign to Department (enter name):", "Department A");
              if (departmentName) assignComplaint(id, departmentName);
            }}
          />
        ) : (
          <ComplaintsTable data={oldComplaints} showAssignControls={false} />
        )}
      </main>
    </div>
  );
}
