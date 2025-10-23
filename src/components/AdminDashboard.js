// AdminDashboard.js - generate codes and manage them (frontend only)
import React, { useState } from "react";
import "../style.css";

export default function AdminDashboard({ onLogout }) {
  const [codes, setCodes] = useState([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");

  // generate a new code (frontend-only). Backend should store generated codes in DB.
  const generateCode = () => {
    const newCode = "JUPEB-" + Math.random().toString(36).substring(2, 9).toUpperCase();
    setCodes((c) => [newCode, ...c]);

    // 🔗 BACKEND: POST /api/admin/generate-code { code }
    // When backend ready, send this code to the server so it can be activated/stored.
    // fetch("https://your-backend.com/api/admin/generate-code", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ code: newCode })})
  };

  // Example: upload a note (frontend demo)
  const uploadNote = () => {
    if (!noteTitle || !noteBody) return alert("Fill title and body");
    // 🔗 BACKEND: POST /api/admin/notes { title, body }
    alert("Note upload simulated (connect real backend).");
    setNoteTitle(""); setNoteBody("");
  };

  return (
    <div style={{padding: 20}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h2>Admin Dashboard</h2>
        <div>
          <button className="btn" onClick={onLogout}>Logout</button>
        </div>
      </div>

      <section style={{marginTop:20}}>
        <h3>Generate Student Access Code</h3>
        <button className="btn" onClick={generateCode}>Generate Code</button>

        <div style={{marginTop: 12}}>
          <h4>Generated Codes</h4>
          <ul>
            {codes.map((c, i) => <li key={i}><code>{c}</code></li>)}
          </ul>
        </div>
      </section>

      <section style={{marginTop:20}}>
        <h3>Upload Notes (demo)</h3>
        <input className="input" placeholder="Title" value={noteTitle} onChange={(e)=>setNoteTitle(e.target.value)} />
        <textarea className="input" placeholder="Body" value={noteBody} onChange={(e)=>setNoteBody(e.target.value)} />
        <button className="btn" onClick={uploadNote}>Upload Note</button>
      </section>
    </div>
  );
}
