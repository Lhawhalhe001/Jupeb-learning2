// Navbar.js - top navigation used in Dashboard
import React from "react";

export default function Navbar({ onLogout, setActive }) {
  return (
    <nav className="nav">
      <div className="nav-left">
        <h3 className="brand">JUPEB Learning</h3>
      </div>

      <div className="nav-center">
        <button onClick={() => setActive("home")}>Home</button>
        <button onClick={() => setActive("quiz")}>Quiz</button>
        <button onClick={() => setActive("notes")}>Notes</button>
        <button onClick={() => setActive("past")}>Past Questions</button>
        <button onClick={() => setActive("profile")}>Profile</button>
      </div>

      <div className="nav-right">
        <button className="btn-logout" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}
