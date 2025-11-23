export default function CompletedComplaint() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <div className="mobile-frame">
        <h2 className="mb-4 font-bold text-green-600 text-lg">COMPLETED</h2>
        <label className="block mb-2 font-medium">Previous Image</label>
        <div className="w-28 h-20 bg-gray-200 rounded-md flex items-center justify-center mb-3">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <label className="block mb-2 font-medium">Present Image</label>
        <div className="w-28 h-20 bg-gray-200 rounded-md flex items-center justify-center mb-1">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </div>
    </div>
  );
}
