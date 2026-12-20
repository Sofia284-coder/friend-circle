"use client";

import { useState } from "react";

type Entry = { id: number; note: string; time: string };

export default function CheckIn({ name }: { name: string }) {
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);

  function addEntry() {
    const text = note.trim() || "Caught up";
    const time = new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setEntries([{ id: Date.now(), note: text, time }, ...entries]);
    setNote("");
  }

  return (
    <section className="checkin">
      <h2>Log a check-in with {name.split(" ")[0]}</h2>
      <div className="checkin-row">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What did you talk about?"
          aria-label="Check-in note"
        />
        <button type="button" onClick={addEntry}>
          Add check-in
        </button>
      </div>
      <p className="muted" aria-live="polite">
        {entries.length === 0
          ? "No check-ins logged in this session yet."
          : `${entries.length} logged in this session.`}
      </p>
      <ul className="entries">
        {entries.map((e) => (
          <li key={e.id}>
            <span className="entry-time">{e.time}</span> {e.note}
          </li>
        ))}
      </ul>
    </section>
  );
}
