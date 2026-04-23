"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UploadSection from "@/components/UploadSection";
import AnalysisResult from "@/components/AnalysisResult";
import Footer from "@/components/Footer";
import { Toaster, toast } from "react-hot-toast";

export default function Home() {
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (image: File) => {
    setIsAnalyzing(true);
    setDiagnosis(null);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setDiagnosis(data.diagnosis);
      toast.success("Analysis complete!");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setDiagnosis(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen flex flex-col pt-24">
      <Toaster position="top-right" />
      <Navbar />
      
      {!diagnosis ? (
        <>
          <Hero />
          <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </>
      ) : (
        <AnalysisResult diagnosis={diagnosis} onReset={handleReset} />
      )}

      <Footer />
    </main>
  );
}
