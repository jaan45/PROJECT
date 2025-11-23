import React, { useState } from "react";

/**
 * DeptComplaintsTable
 *
 * Props:
 *  - data: array of complaints (for this department)
 *  - onUpdateStatus(id, newStatus): function called when department changes status
 *
 * Complaint object fields expected:
 *  { id, category, description, status, date, user, image, department }
 */

export default function DeptComplaintsTable({ data = [], onUpdateStatus }) {
  const [confirm, setConfirm] = useState({ open: false, id: null, nextStatus: null });

  function openConfirm(id, nextStatus) {
    setConfirm({ open: true, id, nextStatus });
  }
  function closeConfirm() {
    setConfirm({ open: false, id: null, nextStatus: null });
  }
  function confirmChange() {
    if (confirm.id && confirm.nextStatus) {
      onUpdateStatus && onUpdateStatus(confirm.id, confirm.nextStatus);
    }
    closeConfirm();
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-xs text-gray-600">Complaint_ID</th>
              <th className="p-3 text-xs text-gray-600">Category</th>
              <th className="p-3 text-xs text-gray-600">Description</th>
              <th className="p-3 text-xs text-gray-600">Status</th>
              <th className="p-3 text-xs text-gray-600">Date</th>
              <th className="p-3 text-xs text-gray-600">User</th>
              <th className="p-3 text-xs text-gray-600">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-gray-500">
                  No complaints assigned to your department.
                </td>
              </tr>
            ) : (
              data.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 border-b">
                  <td className="p-3">{c.id}</td>
                  <td className="p-3">{c.category}</td>
                  <td className="p-3 max-w-xl truncate">{c.description}</td>
                  <td className="p-3">
                    <StatusBadge status={c.status} />
                    {c.assignedAt && (
                      <div className="text-xs text-gray-400 mt-1">Assigned: {new Date(c.assignedAt).toLocaleDateString()}</div>
                    )}
                  </td>
                  <td className="p-3">{c.date}</td>
                  <td className="p-3">{c.user}</td>
                  <td className="p-3">
                    {/* Show actions depending on status */}
                    {c.status === "Start Processing" || c.status === "Assigned" ? (
                      <>
                        <button
                          onClick={() => openConfirm(c.id, "Processing")}
                          className="mr-2 px-3 py-1 bg-yellow-500 text-white rounded-md text-sm"
                        >
                          Start Processing
                        </button>

                        <button
                          onClick={() => openConfirm(c.id, "Completed")}
                          className="px-3 py-1 bg-green-600 text-white rounded-md text-sm"
                        >
                          Mark Completed
                        </button>
                      </>
                    ) : c.status === "Processing" ? (
                      <button
                        onClick={() => openConfirm(c.id, "Completed")}
                        className="px-3 py-1 bg-green-600 text-white rounded-md text-sm"
                      >
                        Mark Completed
                      </button>
                    ) : (
                      <span className="text-sm text-gray-500">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Confirm Modal */}
      {confirm.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-3">Confirm status change</h3>
            <p className="mb-4">Set complaint <strong>{confirm.id}</strong> to <strong>{confirm.nextStatus}</strong>?</p>

            <div className="flex justify-end gap-3">
              <button onClick={closeConfirm} className="px-4 py-2 border rounded">Cancel</button>
              <button onClick={confirmChange} className="px-4 py-2 bg-blue-600 text-white rounded">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    New: "bg-blue-100 text-blue-700",
    Assigned: "bg-indigo-100 text-indigo-700",
    "Start Processing": "bg-yellow-100 text-yellow-700",
    Processing: "bg-yellow-200 text-yellow-800",
    Completed: "bg-green-100 text-green-700",
  };
  const cls = map[status] || "bg-gray-100 text-gray-700";
  return <span className={`px-2 py-1 rounded-full text-sm ${cls}`}>{status}</span>;
}
