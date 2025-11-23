// src/pages/DashboardView.jsx
import React from "react";

/* If you had separate named exports, merge them here and export default */
function SummaryCard({ title, count }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow border hover:shadow-md transition">
      <p className="text-gray-600 font-medium">{title}</p>
      <p className="text-3xl font-bold text-blue-600">{count}</p>
    </div>
  );
}

function TaskItem({ status, date, progress, color }) {
  const colorMap = {
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    orange: "bg-orange-400",
    yellow: "bg-yellow-400",
  };

  return (
    <div className="p-4 border rounded-lg flex justify-between items-center">
      <div>
        <p className="font-semibold">Task Title</p>
        <div className="w-32 h-2 bg-gray-200 rounded mt-2">
          <div className={`h-2 rounded ${colorMap[color]}`} style={{ width: progress }}></div>
        </div>
      </div>

      <span
        className={`px-3 py-1 text-sm rounded-full ${
          status === "High" ? "bg-red-100 text-red-500" : "bg-green-100 text-green-500"
        }`}
      >
        {status}
      </span>

      <span className="text-gray-500 text-sm">📅 {date}</span>
    </div>
  );
}

export default function DashboardView() {
  return (
    <div>
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <SummaryCard title="New" count={5} />
        <SummaryCard title="Processing" count={5} />
        <SummaryCard title="Completed" count={5} />
      </div>

      {/* Task List */}
      <div className="bg-white shadow rounded-xl p-6 border">
        <h2 className="text-lg font-semibold mb-4">Tasks</h2>

        <div className="space-y-5">
          <TaskItem status="High" date="13/04/2020" progress="60%" color="blue" />
          <TaskItem status="High" date="25/09/2020" progress="40%" color="purple" />
          <TaskItem status="High" date="30/11/2021" progress="50%" color="orange" />
          <TaskItem status="Low"  date="21/03/2020" progress="30%" color="yellow" />
        </div>
      </div>
    </div>
  );
}
