"use client";

import { useState } from "react";

const QUESTIONS = [
  "How do you measure your students' English today?",
  "When a parent asks how their child is doing, what do you show them?",
  "Do you have students who read well but freeze when they speak?",
  "What happens to those students today?",
  "If you could see every skill for every student, what would change first?",
];

// Question cards a visitor can tap to mark as "this sounds like us".
export default function DiscoveryQuestions() {
  const [picked, setPicked] = useState([]);
  const toggle = (i) => setPicked((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  return (
    <div>
      <p className="ar-q-hint">Tap any question that sounds like your academy.</p>
      <ul className="ar-q-list">
        {QUESTIONS.map((q, i) => {
          const on = picked.includes(i);
          return (
            <li key={q}>
              <button type="button" aria-pressed={on} onClick={() => toggle(i)} className={on ? "ar-q ar-q-on" : "ar-q"}>
                <span aria-hidden="true" className="ar-q-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ar-q-text">{q}</span>
                <span aria-hidden="true" className="ar-q-mark">
                  {on ? "✓" : "+"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="ar-q-count" aria-live="polite">
        {picked.length > 0 ? `${picked.length} of ${QUESTIONS.length} sound familiar.` : ""}
      </p>
    </div>
  );
}
