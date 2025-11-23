// src/pages/NewComplaint.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NewComplaint({ addComplaint }) {
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file)); // preview
    }
  };

  const submit = (e) => {
    e.preventDefault();

    const imageURL = imageFile ? URL.createObjectURL(imageFile) : null;

    addComplaint({
      category,
      description,
      user: "demo-user",
      image: imageURL,
    });

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Create New Complaint</h2>

        <form onSubmit={submit} className="space-y-4">
          
          {/* Category */}
          <label className="block">
            <span className="text-sm font-medium">Category</span>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full border p-2 rounded"
              placeholder="e.g. Road, Water"
              required
            />
          </label>

          {/* Description */}
          <label className="block">
            <span className="text-sm font-medium">Description</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full border p-2 rounded"
              rows="4"
              required
            />
          </label>

          {/* Image upload */}
          <label className="block">
            <span className="text-sm font-medium">Upload Image (optional)</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="mt-1 w-full border p-2 rounded"
            />
          </label>

          {/* Preview */}
          {preview && (
            <div className="mt-2">
              <img
                src={preview}
                alt="preview"
                className="h-40 w-auto rounded border"
              />
            </div>
          )}

          <div className="flex gap-3 mt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Submit Complaint
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
