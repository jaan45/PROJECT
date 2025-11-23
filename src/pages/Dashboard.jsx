import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-6 flex flex-col space-y-6">
        {/* Welcome Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Complaint Dashboard</h1>
        
        {/* Complaint Status Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* New Complaint Card */}
          <div className="bg-blue-50 p-4 rounded-lg shadow hover:bg-blue-100 cursor-pointer" onClick={() => navigate('/new-complaint')}>
            <div className="flex items-center space-x-4">
              <div className="bg-blue-200 p-3 rounded-full">
                {/* Icon (e.g., add icon) */}
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-700">New Complaint</h2>
                <p className="text-sm text-gray-500">Create a new complaint</p>
              </div>
            </div>
          </div>
          
          {/* Processing Complaint Card */}
          <div className="bg-yellow-50 p-4 rounded-lg shadow hover:bg-yellow-100 cursor-pointer" onClick={() => navigate('/processing')}>
            <div className="flex items-center space-x-4">
              <div className="bg-yellow-200 p-3 rounded-full">
                {/* Icon */}
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2} fill="none"/>
                  <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth={2}/>
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-700">Processing</h2>
                <p className="text-sm text-gray-500">View ongoing complaints</p>
              </div>
            </div>
          </div>
          
          {/* Rejected Complaint Card */}
          <div className="bg-red-50 p-4 rounded-lg shadow hover:bg-red-100 cursor-pointer" onClick={() => navigate('/rejected')}>
            <div className="flex items-center space-x-4">
              <div className="bg-red-200 p-3 rounded-full">
                {/* Icon */}
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth={2}/>
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-700">Rejected</h2>
                <p className="text-sm text-gray-500">View rejected complaints</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer buttons for quick access */}
        <div className="flex space-x-4 mt-8 justify-center">
          <button className="ui-btn-secondary" onClick={() => navigate('/old-complaint')}>
            Old Complaints
          </button>
          <button className="ui-btn" onClick={() => navigate('/completed')}>
            Completed
          </button>
        </div>
      </div>
    </div>
  );
}
