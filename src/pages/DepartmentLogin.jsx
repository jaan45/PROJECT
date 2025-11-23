import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function DepartmentLogin() {
  const navigate = useNavigate();
  const [deptId, setDeptId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!deptId.trim() || !password.trim()) {
      setError("Please enter Department ID and password.");
      return;
    }

    // Mock auth check (replace with real API)
    if (deptId === "dept01" && password === "dept123") {
      navigate("/dashboard");
    } else {
      setError("Invalid department credentials. Use dept01 / dept123 (mock).");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Department Login</h2>

        <form onSubmit={submit} className="space-y-4">
          <label className="text-sm font-medium">Department ID</label>
          <input
            value={deptId}
            onChange={(e) => setDeptId(e.target.value)}
            placeholder="dept01"
            className="w-full border rounded-lg px-4 py-2"
            autoComplete="username"
          />

          <label className="text-sm font-medium">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="••••••"
            className="w-full border rounded-lg px-4 py-2"
            autoComplete="current-password"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold mt-1"
          >
            Sign in
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            ← Back to main
          </Link>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">Reference screenshot:</p>
          <img
            src="/mnt/data/70cc50e7-c4fd-4258-bc6d-3992609313ed.png"
            alt="screenshot"
            className="mx-auto mt-2 w-36 h-auto rounded-md shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
