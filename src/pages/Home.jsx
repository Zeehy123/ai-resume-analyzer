import { useState } from "react";
import AnalysisResults from "../components/AnalysisPanel";
import Features from "../components/Features";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import UploadSection from "../components/UploadSection";

export default function Home() {
  const [showResults, setShowResults] = useState(false);
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <UploadSection onAnalysisComplete={() => setShowResults(true)} />
      {showResults && <AnalysisResults />}
    </>
  );
}
