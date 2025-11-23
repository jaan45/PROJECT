// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Auth from "./pages/Auth";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import DepartmentDashboard from "./pages/DepartmentDashboard";
import NewComplaint from "./pages/NewComplaint";
import ComplaintType from "./pages/ComplaintType";
import Dashboard from "./pages/Dashboard";

export default function App() {
  // complaints state - single source of truth
  const [complaints, setComplaints] = useState([
    // example seed data
    { id: "C-1001", category: "Road", description: "Pothole near X", status: "New", date: "2024-11-01", user: "alice" },
    { id: "C-1002", category: "Water", description: "Leak in pipe", status: "Start Processing", date: "2024-10-25", user: "bob", department: "Water Dept" },
  ]);

  // user creates a complaint
  const addComplaint = (payload) => {
    const newItem = {
      id: `C-${Date.now()}`,
      category: payload.category || "General",
      description: payload.description || "",
      status: "New",
      date: new Date().toISOString().slice(0, 10),
      user: payload.user || "anonymous",
      image: payload.image || null,
    };
    setComplaints((prev) => [newItem, ...prev]);
  };

  // admin assigns complaint to a department
  const assignComplaint = (id, departmentName) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: "Start Processing",
              department: departmentName || "Unassigned",
              assignedAt: new Date().toISOString(),
            }
          : c
      )
    );
  };

  // department updates complaint status (processing / completed)
  const updateComplaintStatus = (id, newStatus) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: newStatus, updatedAt: new Date().toISOString() }
          : c
      )
    );
  };

  // mark completed (optional direct function)
  const completeComplaint = (id) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: "Completed" } : c
      )
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminDashboard
              complaints={complaints}
              assignComplaint={assignComplaint}
            />
          }
        />

        {/* DEPARTMENT DASHBOARD */}
        <Route
          path="/department-dashboard"
          element={
            <DepartmentDashboard
              complaints={complaints}
              departmentName="Water Dept"  // You can change this later based on login
              updateComplaintStatus={updateComplaintStatus}
            />
          }
        />

        <Route path="/new-complaint" element={<NewComplaint addComplaint={addComplaint} />} />

        <Route path="/complaint-type" element={<ComplaintType />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
