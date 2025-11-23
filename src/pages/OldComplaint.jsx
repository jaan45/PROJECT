import { useNavigate } from "react-router-dom";

export default function OldComplaint({ complaints }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <div className="mobile-frame max-w-xs space-y-4 w-full">
        <h2 className="section-title">Your Complaints</h2>
        {complaints.length === 0 ? (
          <p className="text-center text-gray-500">No complaints submitted yet.</p>
        ) : (
          complaints.map(({ id, description, location, status, images }) => (
            <div key={id} className="p-3 border rounded bg-white shadow flex items-center gap-4 cursor-pointer hover:bg-gray-50">
              {/* Show first complaint image if exists */}
              {images && images.length > 0 ? (
                <img
                  src={images[0]}
                  alt={`complaint-img-${id}`}
                  className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                />
              ) : (
                <div className="w-16 h-16 bg-gray-200 rounded-md flex-shrink-0 flex items-center justify-center text-gray-400 text-xs">
                  No Image
                </div>
              )}
              <div>
                <p className="font-semibold">{description}</p>
                <p className="text-sm text-gray-600">Location: {location}</p>
                <p className="text-sm text-yellow-600 capitalize">Status: {status}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
