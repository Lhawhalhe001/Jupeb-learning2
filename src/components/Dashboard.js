// Dashboard.js - student dashboard shell with Navbar and section switching
import React, { useState } from "react";
import "./Dashboard.css";
import Navbar from "./Navbar";
import QuizSection from "./QuizSection";
import NotesSection from "./NotesSection";
import PastQuestionSection from "./PastQuestionSection";
import ProfileSection from "./ProfileSection";

// studentCode comes from App-level state and onLogout clears it
export default function Dashboard({ studentCode, onLogout }) {
  const [active, setActive] = useState("home"); // home | quiz | notes | past | profile

  return (
    <div className="dashboard-layout">
      <Navbar onLogout={onLogout} setActive={setActive} />

      <main className="dashboard-main">
        {active === "home" && (
          <div className="welcome">
            <h2>Welcome to JUPEB Learning</h2>
            <p>Your access code: <strong>{studentCode}</strong></p>
            <p>Select a section from the navigation bar to continue.</p>
          </div>
        )}

        {active === "quiz" && <QuizSection studentCode={studentCode} />}
        {active === "notes" && <NotesSection studentCode={studentCode} />}
        {active === "past" && <PastQuestionSection studentCode={studentCode} />}
        {active === "profile" && <ProfileSection studentCode={studentCode} />}
      </main>
    </div>
  );
}
