import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const API = "http://localhost:5001/api/feedback"; // replace with your actual feedback route

  // Fetch all feedbacks from backend
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await axios.get(API, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFeedbacks(res.data);
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.error || "Error fetching feedbacks");
      }
    };

    fetchFeedbacks();
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    navigate("/auth"); // navigate instead of window.location
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Admin Dashboard</h1>

      {feedbacks.length === 0 ? (
        <p style={{ textAlign: "center" }}>No feedback yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {feedbacks.map((fb) => (
            <div
              key={fb._id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
              }}
            >
              <h3>{fb.name || "Unknown User"}</h3>
              <p>
                <strong>Rating:</strong> {fb.rating || "N/A"}
              </p>
              <p>
                <strong>Message:</strong> {fb.message}
              </p>
              <p style={{ fontSize: "12px", color: "#555" }}>
                {new Date(fb.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={logout}
          style={{ padding: "10px 20px", backgroundColor: "#f44336", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
