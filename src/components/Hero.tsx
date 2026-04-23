"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Heart } from "lucide-react";
import TiltCard from "./TiltCard";

export default function Hero() {
  return (
    <section className="relative pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
      <div className="premium-container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-8xl md:text-9xl font-bold tracking-tighter gradient-text text-neon mb-6">
                Plantiva
              </h1>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] mb-8 text-primary">
              Nurture Your <br /> 
              <span className="gradient-text italic font-medium">Secret Garden</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 max-w-lg leading-relaxed">
              Experience the future of botanical care. Our advanced AI provides surgical-grade insights for your plant's wellness.
            </p>

            <div className="flex flex-wrap gap-6 items-center">
              <button 
                className="btn-primary"
                onClick={() => document.getElementById('wellness-scan')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-8 pl-4">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-primary">99.9%</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-semibold">Precision</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-primary">Instant</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-semibold">Diagnosis</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <TiltCard className="z-20">
              <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-8 border-primary/5 bg-[#0a140a]">
                <img 
                  src="/hero-bg.png" 
                  alt="Healthy Plants" 
                  className="w-full h-[600px] object-cover opacity-80"
                />
              </div>
            </TiltCard>

            {/* Background blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
