// src/components/ComplaintsTable.jsx
import React from "react";

export default function ComplaintsTable({ data = [], showAssignControls = false, onAssign }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 border">
      <div className="overflow-x-auto">
        <table className="w-full text-left border">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Category</th>
              <th className="p-3">Description</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">User</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">No complaints found</td>
              </tr>
            ) : (
              data.map((c) => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{c.id}</td>
                  <td className="p-3">{c.category}</td>
                  <td className="p-3">{c.description}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-sm ${c.status === "New" ? "bg-blue-100 text-blue-700" : c.status === "Start Processing" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                      {c.status}
                    </span>
                    {c.department ? <div className="text-xs text-gray-500 mt-1">Dept: {c.department}</div> : null}
                  </td>
                  <td className="p-3">{c.date}</td>
                  <td className="p-3">{c.user}</td>
                  <td className="p-3">
                    {showAssignControls && (
                      <button onClick={() => onAssign && onAssign(c.id)} className="bg-indigo-600 text-white px-3 py-1 rounded mr-2">Assign</button>
                    )}

                    {/* optional complete button for old complaints */}
                    {!showAssignControls && c.status !== "Completed" && (
                      <button onClick={() => alert("Mark completed flow not wired in this demo")} className="px-3 py-1 rounded border">Complete</button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
