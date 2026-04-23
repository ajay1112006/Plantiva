"use client";

import { useState, useRef } from "react";
import { Upload, X, Camera, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import TiltCard from "./TiltCard";

interface UploadSectionProps {
  onAnalyze: (image: File) => void;
  isAnalyzing: boolean;
}

export default function UploadSection({ onAnalyze, isAnalyzing }: UploadSectionProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <section id="wellness-scan" className="premium-container py-24">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-12 md:p-20 text-center max-w-4xl mx-auto"
      >
        <div className="flex justify-center mb-10">
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="w-20 h-20 bg-accent flex items-center justify-center rounded-3xl"
          >
            <Leaf className="w-10 h-10 text-primary" />
          </motion.div>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Wellness Scan</h2>
        <p className="text-xl text-gray-500 mb-12 max-w-lg mx-auto leading-relaxed">
          Capture high-fidelity images of your plant's foliage for a comprehensive health audit.
        </p>

        <div className="relative group max-w-2xl mx-auto">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
            ref={fileInputRef}
          />
          
          <TiltCard>
            <AnimatePresence mode="wait">
              {!selectedImage ? (
                <motion.div
                  key="dropzone"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-primary/10 rounded-[32px] p-20 hover:border-primary/30 transition-all cursor-pointer bg-white/5 hover:bg-white/10 group"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-xl font-semibold text-primary">Surrender your image here</p>
                    <p className="text-sm text-gray-400 mt-2 tracking-wide uppercase">High Resolution Recommended</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative rounded-[32px] overflow-hidden shadow-2xl border border-primary/10"
                >
                  <img 
                    src={selectedImage} 
                    alt="Preview" 
                    className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <button
                    onClick={handleClear}
                    className="absolute top-6 right-6 p-3 bg-black/50 backdrop-blur rounded-2xl shadow-xl text-red-500 hover:bg-black transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </TiltCard>
        </div>

        {selectedImage && file && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            disabled={isAnalyzing}
            onClick={() => onAnalyze(file)}
            className={`mt-12 btn-primary mx-auto ${isAnalyzing ? 'opacity-50 grayscale' : ''}`}
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                Orchestrating Analysis...
              </>
            ) : (
              <>
                <Camera className="w-5 h-5" />
                Initiate Diagnosis
              </>
            )}
          </motion.button>
        )}
      </motion.div>
    </section>
  );
}

