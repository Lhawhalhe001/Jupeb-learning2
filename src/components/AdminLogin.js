// AdminLogin.js - simple admin login (frontend demo). Replace with backend auth later.
import React, { useState } from "react";
import "../style.css";

export default function AdminLogin({ onAdminSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handle = (e) => {
    e.preventDefault();
    setError("");

    // 🔗 BACKEND: Replace with real admin auth endpoint: POST /api/admin/login
    // Expected response: { success: true, token: "..." }
    if (username === "admin" && password === "1234") {
      onAdminSuccess();
    } else {
      setError("Invalid admin credentials (demo).");
    }
  };

  return (
    <div className="login-screen">
      <div className="card">
        <h2>Admin Login</h2>
        <form onSubmit={handle}>
          <input className="input" placeholder="Admin username" value={username} onChange={(e)=>setUsername(e.target.value)} />
          <input className="input" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button className="btn" type="submit">Login</button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
