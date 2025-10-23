// PastQuestionSection.js - list past papers; backend hook included
import React, { useEffect, useState } from "react";

export default function PastQuestionSection({ studentCode }) {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 🔗 BACKEND: GET /api/past-questions
    setLoading(true);
    setTimeout(() => {
      setPapers([
        { id: 1, title: "JUPEB Physics 2023", fileUrl: "#" },
        { id: 2, title: "JUPEB Chemistry 2022", fileUrl: "#" },
      ]);
      setLoading(false);
    }, 400);
  }, [studentCode]);

  return (
    <div className="section">
      <h3>Past Questions</h3>
      {loading && <p>Loading past questions...</p>}
      {!loading && papers.length === 0 && <p>No past questions yet.</p>}
      <ul className="paper-list">
        {papers.map((p) => (
          <li key={p.id} className="paper-item">
            <span>{p.title}</span>
            {p.fileUrl && <a href={p.fileUrl} target="_blank" rel="noreferrer">Open</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}
