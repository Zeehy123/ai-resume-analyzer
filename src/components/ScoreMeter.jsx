import { useEffect, useState } from "react";

export default function ScoreMeter({ score }) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 800;
    const stepTime = 20;
    const increment = score / (duration / stepTime);

    const counter = setInterval(() => {
      start += increment;
      if (start >= score) {
        setDisplayScore(score);
        clearInterval(counter);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(counter);
  }, [score]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-sm font-medium text-slate-600">Resume Score</h3>

      <div className="mt-4 flex items-end gap-2">
        <span className="text-4xl font-semibold">{displayScore}</span>
        <span className="text-slate-500">/ 100</span>
      </div>

      <div className="mt-4 h-2 w-full rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-teal-500 transition-all duration-700"
          style={{ width: `${displayScore}%` }}
        />
      </div>
    </div>
  );
}
