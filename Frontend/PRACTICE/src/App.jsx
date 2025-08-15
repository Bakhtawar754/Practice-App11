import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/home.jsx";
import AuthForm from "./pages/authForm.jsx";
import UserDashboard from "./pages/userDashboard.jsx";
import AdminDashboard from "./pages/adminDashboard.jsx";

export default function App() {
  const [auth, setAuth] = useState({ token: null, role: null });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role) setAuth({ token, role });
  }, []);

  const handleLogin = (token, role) => {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
    setAuth({ token, role });
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<AuthForm onLogin={handleLogin} />} />

      {/* User Dashboard */}
      <Route
        path="/user"
        element={
          auth.token && auth.role === "user" ? (
            <UserDashboard />
          ) : (
            <Navigate to="/auth" replace />
          )
        }
      />

      {/* Admin Dashboard */}
      <Route
        path="/admin"
        element={
          auth.token && auth.role === "admin" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/auth" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
