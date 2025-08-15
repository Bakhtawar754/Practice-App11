import React from "react";

export default function Navbar({ onLoginClick }) {
  return (
    <header className="home-header">
      <h1 className="site-title">FeedbackHub</h1>
      <button className="login-btn" onClick={onLoginClick}>
        Login / Signup
      </button>
    </header>
  );
}
