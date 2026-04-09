"use client";

import React, { useState } from "react";
import { Upload, X, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface UploaderProps {
  onFilesSelected: (files: { original: string; amendment: string }) => void;
  isProcessing: boolean;
}

export const Uploader: React.FC<UploaderProps> = ({ onFilesSelected, isProcessing }) => {
  const [original, setOriginal] = useState<string | null>(null);
  const [amendment, setAmendment] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "original" | "amendment") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Quitamos el prefijo data:image/...;base64, si es necesario o lo dejamos para la UI
        if (type === "original") setOriginal(base64String);
        else setAmendment(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartAnalysis = () => {
    if (original && amendment) {
      // Enviamos solo la parte base64 (sin el prefijo data:image/...)
      onFilesSelected({
        original: original.split(",")[1],
        amendment: amendment.split(",")[1],
      });
    }
  };

  return (
    <div className="flex flex-col gap-8 items-center py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Dropzone Contrato Original */}
        <UploadCard
          title="Contrato Original"
          image={original}
          onUpload={(e) => handleFileChange(e, "original")}
          onClear={() => setOriginal(null)}
          color="indigo"
        />

        {/* Dropzone Enmienda */}
        <UploadCard
          title="Enmienda / Adenda"
          image={amendment}
          onUpload={(e) => handleFileChange(e, "amendment")}
          onClear={() => setAmendment(null)}
          color="emerald"
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={!original || !amendment || isProcessing}
        onClick={handleStartAnalysis}
        className={`premium-button flex items-center gap-2 ${
          (!original || !amendment || isProcessing) && "opacity-50 cursor-not-allowed"
        }`}
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analizando con IA...
          </>
        ) : (
          <>
            <CheckCircle2 size={20} />
            Iniciar Comparación
          </>
        )}
      </motion.button>
    </div>
  );
};

interface CardProps {
  title: string;
  image: string | null;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
  color: "indigo" | "emerald";
}

const UploadCard: React.FC<CardProps> = ({ title, image, onUpload, onClear, color }) => {
  return (
    <div className={`glass-card p-6 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden transition-all duration-500 ${image ? 'border-' + color + '-500/50' : ''}`}>
      <AnimatePresence mode="wait">
        {image ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-4 w-full h-full"
          >
            <button
              onClick={onClear}
              className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={16} />
            </button>
            <div className="w-full h-48 rounded-lg overflow-hidden border border-white/10">
              <img src={image} alt={title} className="w-full h-full object-contain bg-slate-900" />
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <FileText size={16} className={`text-${color}-500`} />
              <span>{title} Cargado</span>
            </div>
          </motion.div>
        ) : (
          <motion.label
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-4 cursor-pointer group"
          >
            <input type="file" className="hidden" accept="image/*" onChange={onUpload} />
            <div className={`w-16 h-16 rounded-2xl bg-${color}-500/10 flex items-center justify-center group-hover:bg-${color}-500/20 transition-all duration-300`}>
              <Upload size={32} className={`text-${color}-500`} />
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-200">{title}</p>
              <p className="text-xs text-slate-400 mt-1">Haz clic para subir o arrastra una imagen</p>
            </div>
          </motion.label>
        )}
      </AnimatePresence>
    </div>
  );
};
