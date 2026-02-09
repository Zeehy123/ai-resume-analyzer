export default function Hero() {
  return (
    <section className="relative-py-4">
      <div className="max-w-3xl mx-auto text-center px-6">
        <span className="inline-block mb-4 rounded-full bg-slate-100 px-4 py-1 text-sm">
          AI-powered Resume Intelligence
        </span>
        <h1 className="text-4xl lg:text-5xl font-semibold leading-tight">
          Land Your Dream Job with{""}
          <span className="tex-teal-500">AI Resume Analysis</span>
        </h1>

        <p className="mt-6 text-slate-600 leading-relaxed">
          Upload your resume and get instant, actionable insights on ATS
          compatibility, keyword optimization, and personalized tips to help you
          stand out in the job market.
        </p>
      </div>
    </section>
  );
}
