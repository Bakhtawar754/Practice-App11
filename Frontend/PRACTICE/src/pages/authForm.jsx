import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AuthForm({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || (!isLogin && !name)) {
      return alert("Please fill all fields");
    }

    try {
      let loginRes;

      if (!isLogin) {
        // SIGNUP
        await axios.post("http://localhost:5001/api/auth/signup", {
          name,
          email,
          password,
          role,
        });

        // login automatically after signup
        loginRes = await axios.post("http://localhost:5001/api/auth/login", {
          email,
          password,
        });
      } else {
        // LOGIN
        loginRes = await axios.post("http://localhost:5001/api/auth/login", {
          email,
          password,
        });
      }

      // Save token & role in localStorage
      localStorage.setItem("token", loginRes.data.token);
      localStorage.setItem("role", loginRes.data.role);
      localStorage.setItem("name", loginRes.data.name || name);

      // Call parent App.jsx to update auth state
      onLogin && onLogin(loginRes.data.token, loginRes.data.role);

      // Navigate based on role
      if (loginRes.data.role === "admin") navigate("/admin");
      else navigate("/user");

    } catch (err) {
      console.error(err.response || err);
      alert(err.response?.data?.message || "Login/Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Login" : "Signup"}</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="auth-input"
              required
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="auth-input"
              required
            >
              <option value="user">user</option>
              <option value="admin">Admin</option>
            </select>
          </>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="auth-input"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="auth-input"
          required
        />

        <button type="submit" className="auth-button">
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>

      <p className="auth-toggle">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <span
          className="auth-link"
          onClick={() => {
            setIsLogin(!isLogin);
            setName("");
            setEmail("");
            setPassword("");
            setRole("user");
          }}
        >
          {isLogin ? "Signup here" : "Login here"}
        </span>
      </p>
    </div>
  );
}
