// NotesSection.js - lists notes / materials; shows where to integrate upload/fetch
// NotesSection.js - lists notes / materials; shows where to integrate upload/fetch
import React, { useEffect, useState } from "react";

export default function NotesSection({ studentCode }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // 🔗 BACKEND: Fetch notes for students
    // Example: GET /api/notes  (optionally filtered by subject/year)
    // Expected: { success: true, notes: [ { id, title, body, fileUrl } ] }
    // Replace this with fetch when backend ready.

    setLoading(true);
    setTimeout(() => {
      setNotes([
        { id: 1, title: "Physics - Waves", body: "Short summary on waves and sound..." },
        { id: 2, title: "Chemistry - Hydrocarbons", body: "Notes about alkanes/alkenes..." },
      ]);
      setLoading(false);
    }, 500);
  }, [studentCode]);

  return (
    <div className="section">
      <h3>Notes</h3>
      {loading && <p>Loading notes...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && notes.length === 0 && <p>No notes available.</p>}

      <div className="notes-list">
        {notes.map((n) => (
          <div key={n.id} className="note-card">
            <h4>{n.title}</h4>
            <p>{n.body}</p>
            {/* If backend provides fileUrl: show download link */}
            {n.fileUrl && <a href={n.fileUrl} target="_blank" rel="noreferrer">Download</a>}
          </div>
        ))}
      </div>
    </div>
  );
}
