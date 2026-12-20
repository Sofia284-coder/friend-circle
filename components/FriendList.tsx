"use client";

import Link from "next/link";
import { useState } from "react";
import type { Friend } from "@/lib/friends";
import { CIRCLES } from "@/lib/friends";
import Avatar from "./Avatar";
import ContactBar from "./ContactBar";

export default function FriendList({ friends }: { friends: Friend[] }) {
  const [query, setQuery] = useState("");
  const [circle, setCircle] = useState("All");

  const text = query.trim().toLowerCase();
  const visible = friends.filter((f) => {
    const matchesCircle = circle === "All" || f.circle === circle;
    const matchesText =
      text === "" ||
      f.name.toLowerCase().includes(text) ||
      f.city.toLowerCase().includes(text) ||
      f.relationship.toLowerCase().includes(text) ||
      f.interests.some((i) => i.toLowerCase().includes(text));
    return matchesCircle && matchesText;
  });

  return (
    <section>
      <div className="filters">
        <label className="field">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, city, relationship or interest"
          />
        </label>
        <label className="field">
          <span>Circle</span>
          <select value={circle} onChange={(e) => setCircle(e.target.value)}>
            <option value="All">All circles</option>
            {CIRCLES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {visible.length} of {friends.length} people
      </p>

      {visible.length === 0 ? (
        <p className="empty">
          No one matches that search. Clear the search box or choose another
          circle.
        </p>
      ) : (
        <ul className="friend-grid">
          {visible.map((f) => (
            <li key={f.id} className="friend-card">
              <Link href={`/friends/${f.id}`} className="friend-link">
                <Avatar name={f.name} circle={f.circle} />
                <div className="friend-body">
                  <h3>{f.name}</h3>
                  <p className="muted">
                    {f.relationship}, {f.city}
                  </p>
                  <p className="tag">{f.circle}</p>
                  <ContactBar friend={f} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
