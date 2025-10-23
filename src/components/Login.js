// Login.js - student login page (frontend-only, clearly commented)
// components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onStudentLogin, onAdminLogin }) {
  const [code, setCode] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (isAdmin) {
      if (code === "admin123") {
        onAdminLogin();
        navigate("/admin/dashboard");
      } else {
        setError("Invalid admin code ❌");
      }
    } else {
      if (code.trim() !== "") {
        onStudentLogin(code);
        navigate("/dashboard");
      } else {
        setError("Please enter your student access code");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {isAdmin ? "Admin Login" : "Student Login"}
        </h2>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={
              isAdmin ? "Enter admin access code" : "Enter student access code"
            }
            style={styles.input}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            {isAdmin ? "Login as Admin" : "Login as Student"}
          </button>
        </form>

        <button
          onClick={() => {
            setIsAdmin(!isAdmin);
            setError("");
            setCode("");
          }}
          style={styles.toggleButton}
        >
          {isAdmin ? "Switch to Student Login" : "Switch to Admin Login"}
        </button>
      </div>
    </div>
  );
}

// 🌈 Inline Styles — simple, responsive, modern look
const styles = {
  container: {
    height: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    background: "#fff",
    padding: "2.5rem 2rem",
    borderRadius: "1rem",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    width: "90%",
    maxWidth: "400px",
    textAlign: "center",
  },
  title: {
    fontSize: "1.8rem",
    marginBottom: "1.5rem",
    color: "#1e3c72",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.8rem",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    transition: "0.3s",
  },
  button: {
    padding: "0.8rem",
    backgroundColor: "#1e3c72",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.3s",
  },
  toggleButton: {
    marginTop: "1rem",
    background: "none",
    border: "none",
    color: "#2a5298",
    fontSize: "0.9rem",
    cursor: "pointer",
    textDecoration: "underline",
  },
  error: {
    color: "red",
    fontSize: "0.85rem",
  },
};
