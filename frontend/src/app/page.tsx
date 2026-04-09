"use client";

import React, { useState } from "react";
import { Uploader } from "@/components/Uploader";
import { ComparisonView } from "@/components/ComparisonView";
import { ProcessSidebar } from "@/components/ProcessSidebar";
import { Shield, Sparkles, Scale, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState("");
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = async (files: { original: string; amendment: string }) => {
    setIsProcessing(true);
    setAnalysisResult(null);
    setError(null);
    
    // Simulación de pasos iniciales para la transparencia agentica
    setCurrentStep("contextualizer");
    setCompletedSteps([]);

    try {
      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          original_image: files.original,
          amendment_image: files.amendment,
        }),
      });

      if (!response.ok) throw new Error("Error en el servidor de análisis");

      // Simulamos una demora para que el usuario pueda apreciar los estados
      // setTimeout(() => {
      //   setCompletedSteps(["contextualizer"]);
      //   setCurrentStep("extractor");
      // }, 2000);

      const result = await response.json();
      
      setTimeout(() => {
        setCompletedSteps(["contextualizer", "extractor", "finalize"]);
        setCurrentStep("");
        setAnalysisResult(result);
        setIsProcessing(false);
      }, 4000);

    } catch (err: any) {
      setError(err.message || "Ocurrió un error inesperado.");
      setIsProcessing(false);
      setCurrentStep("");
    }
  };

  return (
    <main className="min-h-screen bg-[#020617] text-slate-100 overflow-x-hidden">
      {/* Background Decorativo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navbar Premium */}
      <header className="border-b border-white/5 backdrop-blur-md bg-white/2 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="p-1.5 bg-indigo-600 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Scale size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tighter">LegalMove</span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Playbook</a>
              <a href="#" className="hover:text-white transition-colors">Historial</a>
              <a href="#" className="hover:text-white transition-colors">Soporte</a>
            </nav>
            <button className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all">
              <Shield size={14} className="text-indigo-400" />
              <span>Acceso VIP</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section / Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <AnimatePresence mode="wait">
          {!analysisResult && !isProcessing ? (
            <motion.div 
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-4 mb-12"
            >
              <div className="flex justify-center">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center gap-2">
                  <Sparkles size={12} />
                  IA Multi-Agente de Próxima Generación
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                Análisis Inteligente de <br /> Enmiendas Contractuales
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Transforma documentos escaneados en reportes detallados, validados y trazables en segundos. 
                Optimizado para equipos legales de alto rendimiento.
              </p>
              
              <Uploader onFilesSelected={handleStartAnalysis} isProcessing={isProcessing} />
            </motion.div>
          ) : (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-4 gap-8"
            >
              {/* Sidebar de Estados (Si es relevante o hay datos) */}
              <div className="lg:col-span-1">
                <ProcessSidebar currentStep={currentStep} completedSteps={completedSteps} />
                
                {error && (
                  <div className="mt-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex gap-2">
                    <Info size={18} className="flex-shrink-0" />
                    {error}
                  </div>
                )}
              </div>

              {/* Área de Visualización */}
              <div className="lg:col-span-3">
                {isProcessing ? (
                  <div className="flex flex-col items-center justify-center min-h-[400px] gap-6 glass-card p-12">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Scale size={24} className="text-indigo-400 animate-pulse" />
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-white mb-2">Orquestando Agentes Legales</h3>
                      <p className="text-sm text-slate-400">Nuestro sistema está procesando cada cláusula y validando contra el contexto original.</p>
                    </div>
                  </div>
                ) : (
                  <ComparisonView result={analysisResult} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Footer Minimalista */}
      <footer className="mt-24 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Scale size={16} />
            <span className="text-sm font-bold tracking-tighter">LegalMove 2026</span>
          </div>
          <div className="flex gap-8 text-xs text-slate-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Seguridad de Datos</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
