// QuizSection.js - handles Objective / Theory / Practical tabs + backend hooks
import React, { useEffect, useState } from "react";

export default function QuizSection({ studentCode }) {
  const [tab, setTab] = useState("objective"); // objective | theory | practical
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // load questions when tab changes
    const load = async () => {
      setError("");
      setLoading(true);
      setQuestions([]);

      // 🔗 BACKEND: Replace URL with your backend endpoint
      // Example: GET /api/quizzes?type=objective (optionally include studentCode/token)
      // Expected response structure: { success: true, questions: [ { id, question, options (opt), answerType } ] }
      /*
      try {
        const res = await fetch(`https://your-backend.com/api/quizzes?type=${tab}`, {
          headers: { "Authorization": `Bearer ${studentToken}` }
        });
        const data = await res.json();
        if (data.success) setQuestions(data.questions);
        else setError(data.message || "Failed to load questions");
      } catch (e) {
        setError("Network error");
      } finally {
        setLoading(false);
      }
      */

      // TEMP DEMO (remove after backend hookup)
      setTimeout(() => {
        setLoading(false);
        setQuestions([
          {
            id: 1,
            question: `Sample ${tab} question: What is 2 + 2?`,
            options: ["2", "3", "4", "5"]
          },
        ]);
      }, 600);
    };

    load();
  }, [tab, studentCode]);

  return (
    <div className="section">
      <h3>Quiz - {tab.charAt(0).toUpperCase() + tab.slice(1)}</h3>

      <div className="tabs">
        <button className={tab === "objective" ? "active" : ""} onClick={() => setTab("objective")}>Objective</button>
        <button className={tab === "theory" ? "active" : ""} onClick={() => setTab("theory")}>Theory</button>
        <button className={tab === "practical" ? "active" : ""} onClick={() => setTab("practical")}>Practical</button>
      </div>

      {loading && <p>Loading {tab} questions...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && questions.length === 0 && <p>No questions yet.</p>}

      {!loading && !error && questions.length > 0 && (
        <div className="question-list">
          {questions.map((q, idx) => (
            <div key={q.id || idx} className="question-card">
              <p><strong>Q{idx + 1}:</strong> {q.question}</p>
              {q.options && (
                <ul>
                  {q.options.map((op, i) => (
                    <li key={i}>{op}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
