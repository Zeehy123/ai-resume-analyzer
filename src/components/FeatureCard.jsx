export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
        {icon}
      </div>

      <h3 className="text-base font-semibold">{title}</h3>

      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
