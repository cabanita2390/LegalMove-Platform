"use client";

import React from "react";
import { 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  FileSearch, 
  Hash, 
  MessageSquare, 
  Check, 
  X,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

interface ChangeDetail {
  section_name: str;
  change_type: str;
  original_text?: string;
  amended_text?: string;
  summary: string;
  confidence: number;
}

interface AnalysisResult {
  sections_changed: string[];
  topics_touched: string[];
  summary_of_changes: string;
  detailed_changes: ChangeDetail[];
}

interface ComparisonViewProps {
  result: AnalysisResult | null;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ result }) => {
  if (!result) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8"
    >
      {/* Columna Izquierda: Resumen y Temas */}
      <div className="lg:col-span-1 space-y-6">
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
            <FileSearch className="text-indigo-500" />
            Resumen Ejecutivo
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            {result.summary_of_changes}
          </p>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
            <Hash className="text-emerald-500" />
            Temas Afectados
          </h2>
          <div className="flex flex-wrap gap-2">
            {result.topics_touched.map((topic, i) => (
              <span key={i} className="status-tag border-emerald-500/30 text-emerald-400">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Columna Derecha: Detalles de Cambios (Side-by-Side Mock) */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-6 ml-2">
          <MessageSquare className="text-indigo-400" />
          Cambios Detectados
        </h2>
        
        {result.detailed_changes.map((change, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card overflow-hidden border-white/5 hover:border-indigo-500/30 transition-colors"
          >
            {/* Header del Cambio */}
            <div className="bg-white/5 px-6 py-4 flex justify-between items-center border-b border-white/10">
              <span className="font-bold text-indigo-300">{change.section_name}</span>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                  change.change_type === 'Modificación' ? 'bg-indigo-500/20 text-indigo-400' :
                  change.change_type === 'Adición' ? 'bg-emerald-500/20 text-emerald-400' :
                  'bg-rose-500/20 text-rose-400'
                }`}>
                  {change.change_type}
                </span>
                <span className="text-[10px] font-medium text-slate-400">
                  Confianza: {(change.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Comparación Visual */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 relative">
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Original</p>
                <div className="bg-slate-900/50 p-4 rounded-xl text-xs text-slate-400 border border-white/5 line-through decoration-rose-500/50">
                  {change.original_text || "(Sin texto previo)"}
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-emerald-500/70 uppercase tracking-widest">Enmienda</p>
                <div className="bg-emerald-500/5 p-4 rounded-xl text-xs text-emerald-100 border border-emerald-500/20">
                  {change.amended_text || "(Texto eliminado)"}
                </div>
              </div>
              
              {/* Flecha de Conexión */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center bg-indigo-600 rounded-full border-4 border-slate-900 z-10">
                <ChevronRight size={14} />
              </div>
            </div>

            {/* Análisis y Feedback Loop */}
            <div className="px-6 py-4 bg-white/5 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-slate-300 italic">
                <span className="font-bold text-indigo-400 mr-2">Impacto:</span>
                {change.summary}
              </p>
              
              <div className="flex gap-2">
                <button className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors" title="Aprobar sugerencia">
                  <Check size={18} />
                </button>
                <button className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors" title="Rechazar sugerencia">
                  <X size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
