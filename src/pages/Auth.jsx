// src/pages/Auth.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [signup, setSignup] = useState(false);
  const navigate = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    if (signup) setSignup(false);
    else navigate("/complaint-type");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="mobile-frame bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome</h2>

        <div className="flex justify-center mb-4">
          <button
            onClick={() => setSignup(false)}
            className={`switcher-btn rounded-l-full px-4 py-2 ${!signup ? "switcher-selected bg-blue-600 text-white" : "switcher-unselected bg-gray-200 text-gray-700"}`}
          >
            SIGN IN
          </button>
          <button
            onClick={() => setSignup(true)}
            className={`switcher-btn rounded-r-full px-4 py-2 ${signup ? "switcher-selected bg-blue-600 text-white" : "switcher-unselected bg-gray-200 text-gray-700"}`}
          >
            SIGN UP
          </button>
        </div>

        <form onSubmit={handle} className="space-y-4">
          <input placeholder="Phone" type="tel" className="w-full border rounded p-2" required />
          <input placeholder="Password" type="password" className="w-full border rounded p-2" required />
          {signup && <input placeholder="Confirm Password" type="password" className="w-full border rounded p-2" required />}
          <button type="submit" className="ui-btn mt-3 w-full bg-blue-600 text-white py-2 rounded">
            {signup ? "Sign up" : "Sign in"}
          </button>
        </form>

        {/* same-page navigation buttons */}
        <div className="mt-4 text-center flex justify-center gap-4">
          <button
            onClick={() => navigate("/admin-login")}
            className="text-blue-600 hover:underline font-medium"
          >
            Admin Login
          </button>

          <button
            onClick={() => navigate("/department-login")}
            className="text-blue-600 hover:underline font-medium"
          >
            Department Login
          </button>
        </div>
      </div>
    </div>
  );
}
