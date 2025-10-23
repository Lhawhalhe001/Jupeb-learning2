// App.js - main app with routing and top-level state
// App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages / components
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import NotesSection from "./components/NotesSection";
import QuizSection from "./components/QuizSection";
import PastQuestionSection from "./components/PastQuestionSection";
import ProfileSection from "./components/ProfileSection";
import AdminDashboard from "./components/AdminDashboard";

// ✅ Global styles are already imported in index.js

export default function App() {
  // Who is logged in — student or admin
  const [userType, setUserType] = useState(null); // "student" or "admin"
  const [studentCode, setStudentCode] = useState(null);

  // 🔐 Protect routes
  const RequireStudent = ({ children }) =>
    userType === "student" && studentCode ? children : <Navigate to="/" replace />;

  const RequireAdmin = ({ children }) =>
    userType === "admin" ? children : <Navigate to="/" replace />;

  // 🚪 Logout handler (for both)
  const handleLogout = () => {
    setUserType(null);
    setStudentCode(null);
  };

  return (
    <Router>
      <Routes>
        {/* ✅ UNIVERSAL LOGIN PAGE */}
        <Route
          path="/"
          element={
            <Login
              onStudentLogin={(code) => {
                setStudentCode(code);
                setUserType("student");
              }}
              onAdminLogin={() => setUserType("admin")}
            />
          }
        />

        {/* 🎓 STUDENT ROUTES */}
        <Route
          path="/dashboard/*"
          element={
            <RequireStudent>
              <Dashboard studentCode={studentCode} onLogout={handleLogout} />
            </RequireStudent>
          }
        />
        <Route
          path="/notes"
          element={
            <RequireStudent>
              <NotesSection />
            </RequireStudent>
          }
        />
        <Route
          path="/quiz"
          element={
            <RequireStudent>
              <QuizSection />
            </RequireStudent>
          }
        />
        <Route
          path="/past-questions"
          element={
            <RequireStudent>
              <PastQuestionSection />
            </RequireStudent>
          }
        />
        <Route
          path="/profile"
          element={
            <RequireStudent>
              <ProfileSection studentCode={studentCode} />
            </RequireStudent>
          }
        />

        {/* 🧑‍💼 ADMIN ROUTE */}
        <Route
          path="/admin/dashboard"
          element={
            <RequireAdmin>
              <AdminDashboard onLogout={handleLogout} />
            </RequireAdmin>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
