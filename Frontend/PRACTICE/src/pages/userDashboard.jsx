import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const API = "http://localhost:5001/api/feedback";

  useEffect(() => {
    const storedName = localStorage.getItem("name");
    if (!token) navigate("/auth"); // redirect if not logged in
    if (storedName) setName(storedName);
  }, [navigate, token]);

 const submitFeedback = async () => {
  if (!feedback || !rating) return alert("Please provide feedback and rating.");

  try {
    const res = await axios.post(
      API,
      { feedback, rating },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert(res.data.message || "Feedback submitted!");
    setFeedback("");
    setRating("");
  } catch (err) {
    console.error(err.response?.data || err);
    alert(err.response?.data?.message || "Error sending feedback");
  }
}
  const logout = () => {
    localStorage.clear();
    navigate("/auth");
  };

  return (
    <div className="feedback-page">
      <div className="feedback-box">
        <header className="feedback-header">
          <h2 className="feedback-title">Welcome, {name}!</h2>
          <button className="btn-logout" onClick={logout}>Logout</button>
        </header>

        {/* Feedback Form */}
        <div className="feedback-form">
          <input
            type="text"
            className="feedback-input"
            placeholder="Write your feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <select
            className="feedback-select"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">Select rating</option>
            <option value="1">⭐ 1 - Poor</option>
            <option value="2">⭐⭐ 2 - Fair</option>
            <option value="3">⭐⭐⭐ 3 - Good</option>
            <option value="4">⭐⭐⭐⭐ 4 - Very Good</option>
            <option value="5">⭐⭐⭐⭐⭐ 5 - Excellent</option>
          </select>
          <button className="btn-submit" onClick={submitFeedback}>Submit Feedback</button>
        </div>
      </div>
    </div>
  );
}
