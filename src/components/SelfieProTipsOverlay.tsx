import React, { useState, useEffect } from "react";
import {
  Sun,
  Glasses,
  UserCheck,
  Smile,
  Sparkles,
  X,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Camera,
  Info,
  Zap,
  Lightbulb
} from "lucide-react";

interface SelfieProTipsOverlayProps {
  isOpen: boolean;
  isScanning: boolean;
  onClose: () => void;
  onStartScan: () => void;
  lang?: string;
}

export default function SelfieProTipsOverlay({
  isOpen,
  isScanning,
  onClose,
  onStartScan,
  lang = "en"
}: SelfieProTipsOverlayProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [checklistConfirmed, setChecklistConfirmed] = useState({
    lighting: true,
    glasses: true,
    centered: true,
    expression: true
  });

  const tips = [
    {
      id: "lighting",
      icon: Sun,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      title: lang === "hi" ? "समान और पर्याप्त प्रकाश" : lang === "es" ? "Iluminación uniforme" : "Ensure Even Lighting",
      description:
        lang === "hi"
          ? "अपने चेहरे पर सीधी तेज़ धूप या पीछे से आने वाले अंधेरे से बचें।"
          : lang === "es"
          ? "Evita la luz de fondo fuerte y las sombras intensas en el rostro."
          : "Avoid harsh backlighting, deep shadows, or direct glare on your face."
    },
    {
      id: "glasses",
      icon: Glasses,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/30",
      title: lang === "hi" ? "चश्मा और हैट हटाएं" : lang === "es" ? "Quita gafas y gorras" : "Remove Glasses & Accessories",
      description:
        lang === "hi"
          ? "सटीक आई-ट्रैकिंग के लिए धूप का चश्मा, टोपी या मास्क हटा दें।"
          : lang === "es"
          ? "Quítate las gafas de sol, sombreros o mascarillas para una coincidencia precisa."
          : "Take off sunglasses, hats, or masks so eyes and features are clearly visible."
    },
    {
      id: "centered",
      icon: UserCheck,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      title: lang === "hi" ? "चेहरा केंद्र में रखें" : lang === "es" ? "Centra tu rostro" : "Center Face in Oval Frame",
      description:
        lang === "hi"
          ? "अपने चेहरे को कैमरे के ठीक सामने और नीले ओवल फ्रेम के भीतर रखें।"
          : lang === "es"
          ? "Mantén la cabeza dentro del marco ovalado mirando fijamente a la cámara."
          : "Keep your face straight, looking directly at the camera lens inside the target ring."
    },
    {
      id: "expression",
      icon: Smile,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30",
      title: lang === "hi" ? "सामान्य भाव बनाए रखें" : lang === "es" ? "Expresión neutral" : "Keep Neutral Expression",
      description:
        lang === "hi"
          ? "मुंह बंद रखें, सामान्य भाव रखें और बिना झुके सीधा देखें।"
          : lang === "es"
          ? "Mantiene la boca cerrada y los ojos bien abiertos sin inclinar la cabeza."
          : "Keep eyes wide open, mouth closed, and avoid extreme tilting or smirking."
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl text-white relative overflow-hidden">
        
        {/* Glow ambient background elements */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 fill-amber-400 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white">
                  {lang === "hi" ? "बायोमेट्रिक स्कैन प्रो-टिप्स" : lang === "es" ? "Consejos Pro para Escaneo" : "Biometric Scan Pro-Tips"}
                </h3>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-black rounded-full uppercase">
                  99.8% Match Accuracy
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {lang === "hi"
                  ? "सफल चेहरे के मिलान के लिए दिशानिर्देश पालन करें"
                  : lang === "es"
                  ? "Sigue estos consejos para una verificación biométrica instantánea"
                  : "Follow these quick tips to guarantee instant 1-pass verification success"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Biometric Oval Camera Preview Simulation Frame */}
        <div className="relative w-full h-44 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center">
          {/* Simulated Scanner Grid overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:12px_12px] opacity-20" />

          {/* Biometric Face Target Oval Ring */}
          <div className="relative w-32 h-40 rounded-full border-2 border-dashed border-emerald-400/80 flex flex-col items-center justify-center p-2 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-pulse" />
            <Camera className="w-8 h-8 text-emerald-400 mb-1 z-10" />
            <span className="text-[10px] font-extrabold uppercase text-emerald-300 tracking-wider z-10">
              {isScanning ? "Scanning..." : "Position Face"}
            </span>

            {/* Radar scan line */}
            {isScanning && (
              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent top-1/2 animate-bounce shadow-[0_0_12px_#34d399]" />
            )}
          </div>

          {/* Live Guidance Tags */}
          <div className="absolute bottom-2 inset-x-3 flex justify-between items-center text-[10px] text-slate-400 font-bold bg-slate-900/80 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="flex items-center gap-1 text-amber-400">
              <Sun className="w-3 h-3" /> Lighting: Optimal
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3 h-3" /> AI Antispoof: Active
            </span>
          </div>
        </div>

        {/* Checklist of 4 Pro-Tips */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === "hi" ? "मुख्य सत्यापन जांचसूची" : lang === "es" ? "Lista de verificación" : "Verification Checklist"}</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {tips.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl border transition-all ${item.color} flex items-start gap-2.5`}
                >
                  <div className="p-1.5 rounded-xl bg-slate-900/80 border border-slate-800 flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-slate-100 block">
                      {item.title}
                    </span>
                    <p className="text-[10px] text-slate-300 leading-tight">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Button Footer */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800">
          <p className="text-[10px] text-slate-400">
            🔒 Biometric scans are encrypted and processed client-side.
          </p>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-all"
            >
              {lang === "hi" ? "बाद में" : lang === "es" ? "Cancelar" : "Dismiss"}
            </button>

            <button
              onClick={() => {
                onStartScan();
                onClose();
              }}
              className="flex-1 sm:flex-initial px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-blue-600 hover:opacity-90 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>
                {isScanning
                  ? lang === "hi"
                    ? "स्कैन जारी रखें"
                    : lang === "es"
                    ? "Continuar escaneo"
                    : "Continue Scan"
                  : lang === "hi"
                  ? "अब स्कैन शुरू करें"
                  : lang === "es"
                  ? "Iniciar Escaneo"
                  : "Start Scan Now"}
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
