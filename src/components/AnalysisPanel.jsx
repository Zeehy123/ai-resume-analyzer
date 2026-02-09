import mockAnalysis from "../data/Analysis";
import InsightCard from "./ICard";
import JobMatch from "./jobMatch";
import ScoreMeter from "./ScoreMeter";
import Suggestions from "./Suggest";

export default function AnalysisResults() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="mb-8 text-2xl font-semibold">Analysis Results</h2>

        <div className="grid gap-6 lg:grid-cols-3">
          <ScoreMeter score={mockAnalysis.score} />

          <InsightCard
            title="Strengths"
            items={mockAnalysis.strengths}
            type="positive"
          />

          <InsightCard
            title="Weaknesses"
            items={mockAnalysis.weaknesses}
            type="negative"
          />
        </div>

        <div className="mt-6">
          <Suggestions items={mockAnalysis.suggestions} />
          <JobMatch />
        </div>
      </div>
    </section>
  );
}
