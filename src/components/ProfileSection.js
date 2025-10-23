// ProfileSection.js - simple profile; explains where single-device check details go
import React from "react";

export default function ProfileSection({ studentCode }) {
  return (
    <div className="section">
      <h3>Profile</h3>
      <p><strong>Access code:</strong> {studentCode}</p>

      <p>
        <strong>Single-device rule:</strong> The backend must bind each code to a device identifier (e.g. device fingerprint)
        when the student first logs in. Here (frontend) the typical flow:
      </p>
      <ol>
        <li>Frontend collects a lightweight device fingerprint (or generates & stores a random client token in localStorage).</li>
        <li>Send fingerprint + code to backend on login verification.</li>
        <li>Backend stores the binding (code → deviceId) and refuses use of same code from different deviceId.</li>
      </ol>

      <p><em>Note:</em> collecting fingerprints has privacy implications — coordinate with the backend dev for the method (device token or secure cookie recommended).</p>
    </div>
  );
}
