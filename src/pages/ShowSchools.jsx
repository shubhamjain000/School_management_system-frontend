import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ShowSchools = () => {
  const [schools, setSchools] = useState([]);
  const navigate = useNavigate();

  // Fetch schools
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/schools");
        setSchools(res.data.data || []);
      } catch (err) {
        console.error("❌ Error fetching schools:", err);
        setSchools([]);
      }
    };
    fetchSchools();
  }, []);

  // Delete school
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this school?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/schools/${id}`);
      setSchools((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      console.error("❌ Error deleting school:", err);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        📚 Schools Management
      </h1>

      {/* Add School button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => navigate("/add")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md"
        >
          ➕ Add School
        </button>
      </div>

      {/* Schools list */}
      {schools.length === 0 ? (
        <p className="text-center text-gray-500">No schools found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <div
              key={school.id}
              className="bg-white shadow-lg rounded-xl p-5 border border-gray-200"
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {school.name}
              </h2>
              <p className="text-gray-600">{school.address}</p>
              <p className="text-gray-600">
                {school.city}, {school.state}
              </p>
              <p className="text-gray-600">📧 {school.email}</p>
              <p className="text-gray-600">📞 {school.phone}</p>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => navigate(`/update/${school.id}`)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg"
                >
                  ✏️ Update
                </button>
                <button
                  onClick={() => handleDelete(school.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShowSchools;
