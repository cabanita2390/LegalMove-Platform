"use client";

import React from "react";
import { 
  Activity, 
  Search, 
  Zap, 
  Map, 
  Cpu, 
  FileCheck 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Step {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
}

const STEPS: Step[] = [
  { 
    id: "contextualizer", 
    name: "Agente 1: Contextualización", 
    description: "Mapeando estructura y correspondencias entre documentos.",
    icon: Map
  },
  { 
    id: "extractor", 
    name: "Agente 2: Extracción", 
    description: "Identificando cambios específicos y análisis legal.",
    icon: Search
  },
  { 
    id: "finalize", 
    name: "Validación Final", 
    description: "Estructurando reporte y asegurando trazabilidad.",
    icon: FileCheck
  }
];

interface ProcessSidebarProps {
  currentStep: string;
  completedSteps: string[];
}

export const ProcessSidebar: React.FC<ProcessSidebarProps> = ({ currentStep, completedSteps }) => {
  return (
    <div className="glass-card p-6 h-fit sticky top-8">
      <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-4">
        <Cpu className="text-indigo-400" size={24} />
        <h3 className="font-bold text-lg tracking-tight">Estado del Agente</h3>
      </div>

      <div className="space-y-8">
        {STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isActive = currentStep === step.id;
          
          return (
            <div key={step.id} className="relative">
              {/* Línea de conexión */}
              {index !== STEPS.length - 1 && (
                <div className={`absolute left-5 top-10 w-[2px] h-12 bg-white/5 ${isCompleted ? 'bg-indigo-500/30' : ''}`} />
              )}
              
              <div className="flex gap-4">
                <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-500 ${
                  isCompleted ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400 shadow-lg shadow-indigo-500/20' :
                  isActive ? 'bg-white/10 border-white/30 text-white animate-pulse' :
                  'bg-white/5 border-white/5 text-slate-500'
                }`}>
                  <step.icon size={20} />
                </div>
                
                <div className="flex flex-col">
                  <span className={`text-sm font-bold ${isActive ? 'text-white' : isCompleted ? 'text-slate-200' : 'text-slate-500'}`}>
                    {step.name}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                  
                  {isActive && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="flex items-center gap-2 mt-2"
                    >
                      <div className="flex gap-1">
                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      </div>
                      <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest">Procesando</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-4 bg-white/5 rounded-xl border border-white/5">
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
          <Activity size={12} className="text-emerald-500" />
          Métricas del Sistema
        </div>
        <div className="space-y-2">
          <Metric label="Latencia Promedio" value="1.2s" />
          <Metric label="Versión Modelo" value="GPT-4o Vision" />
          <Metric label="Vigilancia" value="Langfuse Activado" />
        </div>
      </div>
    </div>
  );
};

const Metric = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-[11px]">
    <span className="text-slate-500">{label}</span>
    <span className="text-slate-300 font-mono">{value}</span>
  </div>
);
