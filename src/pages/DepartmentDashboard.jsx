import React, { useMemo, useState } from "react";
import DeptComplaintsTable from "../pages/DeptComplaintsTable";

/**
 * DepartmentDashboard
 *
 * Props expected from App.jsx through route element:
 *  - complaints: Array of complaint objects (single source of truth)
 *  - departmentName: string (the department currently logged-in) OR derived from auth
 *  - updateComplaintStatus: function(id, newStatus) -> updates complaint in App state
 *
 * Example usage in App.jsx:
 *  <Route path="/department-dashboard" element={
 *    <DepartmentDashboard
 *      complaints={complaints}
 *      departmentName="Water Dept"
 *      updateComplaintStatus={updateComplaintStatus}
 *    />
 *  } />
 */

export default function DepartmentDashboard({ complaints = [], departmentName = "Water Dept", updateComplaintStatus }) {
  const [filter, setFilter] = useState("assigned"); // assigned | processing | completed | all

  // Complaints assigned to THIS department
  const assignedToDept = useMemo(() => {
    return complaints.filter(
      (c) =>
        c.department &&
        c.department.toLowerCase() === departmentName.toLowerCase()
    );
  }, [complaints, departmentName]);

  // Filtered lists
  const filtered = useMemo(() => {
    if (filter === "all") return assignedToDept;
    if (filter === "assigned") return assignedToDept.filter((c) => c.status === "Start Processing" || c.status === "Assigned");
    if (filter === "processing") return assignedToDept.filter((c) => c.status === "Processing" || c.status === "Start Processing");
    if (filter === "completed") return assignedToDept.filter((c) => c.status === "Completed");
    return assignedToDept;
  }, [assignedToDept, filter]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Department — {departmentName}</h1>
              <p className="text-sm text-gray-500">Assigned complaints for your department</p>
            </div>

            <div className="flex items-center gap-4">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border p-2 rounded"
              >
                <option value="assigned">Assigned</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="all">All</option>
              </select>

              <img
                src="/mnt/data/b6132189-92b6-4a69-b0e8-42844dcb4f3a.png"
                alt="dept"
                className="w-12 h-12 rounded-md object-cover"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow">
          <DeptComplaintsTable
            data={filtered}
            onUpdateStatus={(id, newStatus) => {
              // newStatus: "Processing" | "Completed" | etc.
              if (typeof updateComplaintStatus === "function") {
                updateComplaintStatus(id, newStatus);
              } else {
                console.warn("updateComplaintStatus not provided");
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
