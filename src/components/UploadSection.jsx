import UploadDrop from "./UploadDrop";

export default function UploadSection({ onAnalysisComplete }) {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-semibold">Analyze Your Resume</h2>
        <p className="mt-3 text-slate-600">
          Upload your resume to get started with AI-powered Analysis
        </p>
        <div className="mt-10">
          <UploadDrop onComplete={onAnalysisComplete} />
        </div>
      </div>
    </section>
  );
}
