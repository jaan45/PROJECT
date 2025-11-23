import { useNavigate } from "react-router-dom";


export default function ComplaintType() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="mobile-frame flex flex-col gap-5">
        <button className="ui-btn mb-2" onClick={() => navigate("/new-complaint")}>
          NEW COMPLAINT
        </button>
        <button className="ui-btn-secondary" onClick={() => navigate("/old-complaint")}>
          OLD COMPLAINT
        </button>
      </div>
    </div>
  );
}
