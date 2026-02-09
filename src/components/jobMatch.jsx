import { useState } from "react";

export default function JobMatch() {
  const [text, setText] = useState("");

  const keywords = ["React", "JavaScript", "CSS", "API", "Git"];
  const matched = keywords.filter((k) =>
    text.toLowerCase().includes(k.toLowerCase()),
  );

  const percentage = Math.round((matched.length / keywords.length) * 100);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="font-semibold mb-4">Job Description Match</h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste job description here…"
        className="w-full h-28 rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
      />

      <div className="mt-4 text-sm text-slate-600">
        Match Score:{" "}
        <span className="font-semibold text-slate-900">{percentage}%</span>
      </div>

      <div className="mt-2 text-sm text-slate-500">
        Matched Keywords: {matched.join(", ") || "None"}
      </div>
    </div>
  );
}
