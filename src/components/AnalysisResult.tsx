"use client";

import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, RotateCcw, ShieldCheck, Activity, Stethoscope } from "lucide-react";
import TiltCard from "./TiltCard";

interface AnalysisResultProps {
  diagnosis: string;
  onReset: () => void;
}

export default function AnalysisResult({ diagnosis, onReset }: AnalysisResultProps) {
  const isOffTopic = diagnosis.includes("This is not a plant image") || diagnosis.includes("I can only analyze plant images");
  
  return (
    <section className="premium-container py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-6xl mx-auto"
      >
        <div className={`p-10 mb-8 rounded-[32px] glass-card flex flex-col md:flex-row items-center gap-8 ${isOffTopic ? 'bg-red-50/50' : ''}`}>
          <div className={`w-24 h-24 rounded-3xl flex items-center justify-center ${isOffTopic ? 'bg-red-100 text-red-600' : 'bg-primary text-white shadow-2xl shadow-primary/30'}`}>
            {isOffTopic ? <AlertCircle size={48} /> : <Stethoscope size={48} />}
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-4xl font-bold mb-2">{isOffTopic ? 'Scan Rejected' : 'Diagnosis Complete'}</h3>
            <p className="text-gray-500 font-medium tracking-wide uppercase text-sm">Plant Health Intelligence Protocol</p>
          </div>
          {!isOffTopic && (
            <div className="ml-auto flex items-center gap-3 px-6 py-3 bg-white/50 rounded-2xl border border-white">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-bold text-primary">High Confidence</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 space-y-8">
            <TiltCard>
              <div className="glass-card p-10 md:p-14">
                <div className="prose prose-xl prose-stone max-w-none">
                  {diagnosis.split('\n').map((line, i) => {
                    const trimmed = line.trim();
                    if (trimmed.startsWith('**')) {
                      return (
                        <h4 key={i} className="text-2xl font-bold mt-12 mb-6 text-primary flex items-center gap-4">
                          <span className="w-1.5 h-8 bg-primary rounded-full" />
                          {trimmed.replace(/\*\*/g, '')}
                        </h4>
                      );
                    }
                    if (trimmed === '') return <br key={i} />;
                    return (
                      <p key={i} className="text-gray-400 leading-relaxed text-lg mb-4">
                        {trimmed}
                      </p>
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="md:col-span-4 space-y-8">
            <TiltCard>
              <div className="glass-card p-8 bg-[#0a140a]/80 text-white border-primary/20">
                <h4 className="text-xl font-bold mb-4 text-primary">Urgent Actions</h4>
                <p className="text-white/70 text-sm mb-6">Immediate steps required to stabilize your plant's condition.</p>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/10">
                      <CheckCircle2 size={18} className="text-accent" />
                      <span className="text-sm font-medium">Protocol Step 0{i}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>

            <button
              onClick={onReset}
              className="w-full py-6 rounded-[32px] bg-white border border-gray-100 shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 text-primary font-bold"
            >
              <RotateCcw className="w-5 h-5" />
              Reset Analysis
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
