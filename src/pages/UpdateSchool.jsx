// src/pages/UpdateSchool.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function UpdateSchool() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [school, setSchool] = useState({ name: "", address: "", phone: "" });

  // Fetch existing school details
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/schools/${id}`)
      .then((res) => setSchool(res.data))
      .catch((err) => console.error("❌ Error fetching school:", err));
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    setSchool({ ...school, [e.target.name]: e.target.value });
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/schools/${id}`, school);
      alert("✅ School updated successfully!");
      navigate("/schools"); // redirect to ShowSchools after update
    } catch (err) {
      console.error("❌ Error updating school:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">✏️ Update School</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-lg space-y-4"
      >
        <input
          type="text"
          name="name"
          value={school.name}
          onChange={handleChange}
          placeholder="School Name"
          className="w-full border p-3 rounded-lg"
          required
        />
        <input
          type="text"
          name="address"
          value={school.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full border p-3 rounded-lg"
          required
        />
        <input
          type="text"
          name="phone"
          value={school.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full border p-3 rounded-lg"
          required
        />

        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow-md"
          >
            ✅ Update
          </button>

          <button
            type="button"
            onClick={() => navigate("/add")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md"
          >
            ➕ Add School
          </button>

          <button
            type="button"
            onClick={() => navigate("/schools")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg shadow-md"
          >
            📚 Show Schools
          </button>
        </div>
      </form>
    </div>
  );
}
