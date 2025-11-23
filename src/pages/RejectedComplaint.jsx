export default function RejectedComplaint() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <div className="mobile-frame">
        <h2 className="mb-4 font-bold text-red-500 text-lg">REJECTED</h2>
        <div className="img-placeholder mb-3">
          <svg
            className="w-12 h-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <input placeholder="Title" className="w-full border rounded p-2 mb-3" />
      </div>
    </div>
  );
}
