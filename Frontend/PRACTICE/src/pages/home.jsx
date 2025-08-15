import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "./authForm.jsx";

export default function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  // Callback after successful login/signup
  const handleAuthSuccess = (role) => {
    setShowAuth(false);
    // Navigate to dashboard based on role
    if (role === "admin") navigate("/admin");
    else navigate("/user");
  };

  return (
    <div className="home-wrapper">
      {/* Home content */}
      <div className={`home-container ${showAuth ? "blurred" : ""}`}>
        <header className="home-header">
          <h1 className="site-title">FeedbackHub</h1>
          <button className="login-btn" onClick={() => setShowAuth(true)}>
            Login / Signup
          </button>
        </header>
        <main className="home-content">
          <h2>Share Your Thoughts</h2>
          <p>Help us improve by giving honest feedback on our platform.</p>
          <button className="cta-btn" onClick={() => setShowAuth(true)}>
            Get Started
          </button>
        </main>
      </div>

      {/* Auth form (appears above blurred content) */}
      {showAuth && (
        <div className="auth-form-container">
          <button className="close-btn" onClick={() => setShowAuth(false)}>
            ✖
          </button>
          <AuthForm onLogin={(token, role) => handleAuthSuccess(role)} />
        </div>
      )}
    </div>
  );
}
