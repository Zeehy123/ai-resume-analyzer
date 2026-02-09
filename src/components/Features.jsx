import {
  BoltIcon,
  CheckCircleIcon,
  ChartBarIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import FeatureCard from "./FeatureCard";

export default function Features() {
  const features = [
    {
      title: "Instant Analysis",
      description:
        "Get comprehensive resume feedback in seconds powered by advanced AI algorithms.",
      icon: <BoltIcon className="h-5 w-5 text-slate-700" />,
    },
    {
      title: "ATS Compatibility",
      description:
        "Ensure your resume passes Applicant Tracking Systems used by top companies.",
      icon: <CheckCircleIcon className="h-5 w-5 text-slate-700" />,
    },
    {
      title: "Keyword Scoring",
      description:
        "Match your resume keywords against job descriptions for maximum relevance.",
      icon: <ChartBarIcon className="h-5 w-5 text-slate-700" />,
    },
    {
      title: "Smart Suggestions",
      description:
        "Receive actionable recommendations to improve content, formatting, and impact.",
      icon: <SparklesIcon className="h-5 w-5 text-slate-700" />,
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
