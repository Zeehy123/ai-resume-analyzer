export default function InsightCard({ title, items, type }) {
  const styles =
    type === "positive"
      ? "bg-emerald-50 text-emerald-700"
      : "bg-rose-50 text-rose-700";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="mb-4 font-semibold">{title}</h3>

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className={`rounded-lg px-3 py-2 text-sm ${styles}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
