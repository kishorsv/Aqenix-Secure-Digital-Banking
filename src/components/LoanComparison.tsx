import React, { useState } from "react";
import { Briefcase, GraduationCap, Activity, Check, ArrowRight, Percent, BarChart3, Layers, Zap } from "lucide-react";
import { Language } from "../types";
import TenureComparisonChart from "./TenureComparisonChart";
import WhatIfScenarioBuilder from "./WhatIfScenarioBuilder";

interface LoanComparisonProps {
  loanAmount: number;
  loanTenure: number;
  currentInterestRate: number;
  onSelectInterestRate: (rate: number) => void;
  onSelectTenure?: (tenure: number) => void;
  lang: Language;
}

export default function LoanComparison({
  loanAmount,
  loanTenure,
  currentInterestRate,
  onSelectInterestRate,
  onSelectTenure = () => {},
  lang
}: LoanComparisonProps) {
  const [activeTab, setActiveTab] = useState<"scenarios" | "tenure" | "rates">("scenarios");

  // Function to calculate EMI & Interest dynamically
  const calculateMetrics = (rate: number) => {
    const monthlyRate = rate / 12 / 100;
    const n = loanTenure;
    if (monthlyRate === 0) {
      return {
        emi: Math.round(loanAmount / n),
        totalInterest: 0,
        totalRepay: loanAmount
      };
    } else {
      const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
      const totalRepay = emi * n;
      const totalInterest = totalRepay - loanAmount;
      return {
        emi: Math.round(emi),
        totalInterest: Math.round(totalInterest),
        totalRepay: Math.round(totalRepay)
      };
    }
  };

  // Static content translations
  const labels = {
    en: {
      title: "Interactive Loan Comparison",
      subtitle: "Compare side-by-side with industry-standard product profiles",
      desc: "Customize your loan setup. Select an alternative loan structure below to automatically apply its APR and parameters to your active application.",
      emiLabel: "Monthly EMI",
      interestLabel: "Total Interest",
      payableLabel: "Total Payable",
      feeLabel: "Processing Fee",
      selected: "Currently Selected",
      apply: "Apply APR Structure",
      personalTitle: "Personal Loan (Prime)",
      personalDesc: "Flexible capital for general purchases, debt consolidation, or travel.",
      educationTitle: "Education Loan (Scholar)",
      educationDesc: "Highly competitive rate for academics, professional courses, and skills.",
      emergencyTitle: "Emergency Loan (Express)",
      emergencyDesc: "Instant medical or urgent capital with priority approval processing."
    },
    es: {
      title: "Comparación Interactiva de Préstamos",
      subtitle: "Compare en paralelo con los perfiles estándar de la industria",
      desc: "Personalice su préstamo. Seleccione una estructura alternativa a continuación para aplicar automáticamente su APR y parámetros a su solicitud activa.",
      emiLabel: "EMI Mensual",
      interestLabel: "Interés Total",
      payableLabel: "Total a Pagar",
      feeLabel: "Tarifa de Procesamiento",
      selected: "Seleccionado",
      apply: "Aplicar Estructura APR",
      personalTitle: "Préstamo Personal (Prime)",
      personalDesc: "Capital flexible para compras generales, consolidación de deuda o viajes.",
      educationTitle: "Préstamo Educativo (Scholar)",
      educationDesc: "Tasa competitiva para cursos académicos, profesionales y habilidades.",
      emergencyTitle: "Préstamo de Emergencia (Express)",
      emergencyDesc: "Capital médico o urgente instantáneo con procesamiento de aprobación prioritario."
    },
    hi: {
      title: "इंटरएक्टिव ऋण तुलना",
      subtitle: "उद्योग मानक उत्पाद प्रोफाइल के साथ साथ-साथ तुलना करें",
      desc: "अपनी ऋण संरचना अनुकूलित करें। अपनी सक्रिय फ़ाइल पर इसकी ब्याज दर (APR) लागू करने के लिए नीचे से एक वैकल्पिक प्रकार चुनें।",
      emiLabel: "मासिक किश्त (EMI)",
      interestLabel: "कुल ब्याज",
      payableLabel: "कुल देय राशि",
      feeLabel: "प्रोसेसिंग शुल्क",
      selected: "वर्तमान में चयनित",
      apply: "यह ब्याज दर लागू करें",
      personalTitle: "व्यक्तिगत ऋण (Prime)",
      personalDesc: "सामान्य खरीदारी, ऋण समेकन, या यात्रा के लिए लचीली पूंजी।",
      educationTitle: "शिक्षा ऋण (Scholar)",
      educationDesc: "शिक्षा, व्यावसायिक पाठ्यक्रमों और कौशल विकास के लिए अत्यधिक प्रतिस्पर्धी दर।",
      emergencyTitle: "आपातकालीन ऋण (Express)",
      emergencyDesc: "त्वरित चिकित्सा या तत्काल जरूरतों के लिए सर्वोच्च प्राथमिकता वाली पूंजी।"
    }
  };

  const text = labels[lang] || labels.en;

  const loanTypes = [
    {
      id: "personal",
      title: text.personalTitle,
      description: text.personalDesc,
      rate: 11.5,
      processingFee: "1.5%",
      icon: Briefcase,
      color: "emerald"
    },
    {
      id: "education",
      title: text.educationTitle,
      description: text.educationDesc,
      rate: 8.5,
      processingFee: "0.5%",
      icon: GraduationCap,
      color: "blue"
    },
    {
      id: "emergency",
      title: text.emergencyTitle,
      description: text.emergencyDesc,
      rate: 14.5,
      processingFee: "2.5%",
      icon: Activity,
      color: "purple"
    }
  ];

  const formatCurrency = (value: number) => {
    if (lang === "hi") {
      return `₹${value.toLocaleString()}`;
    }
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Tab Switcher for Loan Comparison Tools */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/60 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1">
          <button
            id="tab-btn-what-if-scenarios"
            onClick={() => setActiveTab("scenarios")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "scenarios"
                ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
            <span>{lang === "hi" ? "व्हाट-इफ़ परिदृश्य (Scenarios)" : lang === "es" ? "Escenarios 'What-If'" : "'What-If' Scenarios"}</span>
          </button>

          <button
            id="tab-btn-tenure-chart"
            onClick={() => setActiveTab("tenure")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "tenure"
                ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{lang === "hi" ? "अवधि तुलना चार्ट" : lang === "es" ? "Gráfico de Plazos" : "Tenure Split Chart"}</span>
          </button>

          <button
            id="tab-btn-rate-profiles"
            onClick={() => setActiveTab("rates")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "rates"
                ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{lang === "hi" ? "उत्पाद APR प्रोफाइल" : lang === "es" ? "Perfiles APR" : "Product APR Profiles"}</span>
          </button>
        </div>

        <span className="hidden sm:inline-block text-[10px] font-bold text-slate-400 dark:text-slate-500 px-3">
          Step 1 Decision Matrix
        </span>
      </div>

      {/* What-If Scenario Builder View */}
      {activeTab === "scenarios" && (
        <WhatIfScenarioBuilder
          loanAmount={loanAmount}
          loanTenure={loanTenure}
          currentInterestRate={currentInterestRate}
          onSelectInterestRate={onSelectInterestRate}
          onSelectTenure={onSelectTenure}
          lang={lang}
        />
      )}

      {/* Primary Feature: Recharts Tenure Comparison Bar Chart */}
      {activeTab === "tenure" && (
        <TenureComparisonChart
          loanAmount={loanAmount}
          currentTenure={loanTenure}
          interestRate={currentInterestRate}
          onSelectTenure={onSelectTenure}
          lang={lang}
        />
      )}

      {/* Alternative View: Product Rate Profiles Comparison */}
      {activeTab === "rates" && (
        <div className="bg-white/40 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
          {/* Header */}
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
              {text.title}
            </h3>
            <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">
              {text.subtitle}
            </p>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            {text.desc}
          </p>

          {/* Grid comparing the options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {loanTypes.map((type) => {
              const metrics = calculateMetrics(type.rate);
              const isSelected = Math.abs(currentInterestRate - type.rate) < 0.01;
              const IconComponent = type.icon;

              // Color themes for design
              const themeClass =
                type.color === "emerald"
                  ? {
                      border: isSelected ? "border-emerald-500 dark:border-emerald-500 ring-4 ring-emerald-500/10" : "border-slate-100 dark:border-slate-800/80 hover:border-emerald-200 dark:hover:border-emerald-950",
                      bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                      button: "bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/15"
                    }
                  : type.color === "blue"
                  ? {
                      border: isSelected ? "border-blue-500 dark:border-blue-500 ring-4 ring-blue-500/10" : "border-slate-100 dark:border-slate-800/80 hover:border-blue-200 dark:hover:border-blue-950",
                      bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                      button: "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/15"
                    }
                  : {
                      border: isSelected ? "border-purple-500 dark:border-purple-500 ring-4 ring-purple-500/10" : "border-slate-100 dark:border-slate-800/80 hover:border-purple-200 dark:hover:border-purple-950",
                      bg: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
                      button: "bg-purple-600 text-white hover:bg-purple-700 shadow-purple-500/15"
                    };

              return (
                <div
                  key={type.id}
                  className={`flex flex-col justify-between p-4 bg-white/70 dark:bg-slate-950/40 border rounded-2xl transition-all duration-300 relative overflow-hidden ${themeClass.border}`}
                >
                  {/* Selected overlay pill */}
                  {isSelected && (
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-slate-900 to-slate-850 dark:from-slate-800 dark:to-slate-900 text-white px-3 py-1 rounded-bl-xl text-[9px] font-extrabold uppercase tracking-widest flex items-center gap-1">
                      <Check className="w-3 h-3 text-emerald-400 stroke-[3px]" />
                      {text.selected}
                    </div>
                  )}

                  {/* Icon & Title */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${themeClass.bg}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">
                          {type.title}
                        </h4>
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-slate-400 mt-0.5">
                          <Percent className="w-3 h-3" /> {type.rate}% APR
                        </span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug min-h-[32px]">
                      {type.description}
                    </p>

                    {/* Metrics comparison cards */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="p-2 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">
                          {text.emiLabel}
                        </span>
                        <span className="text-xs font-black text-slate-800 dark:text-slate-200 mt-0.5 block">
                          {formatCurrency(metrics.emi)}<span className="text-[9px] font-medium text-slate-400">/mo</span>
                        </span>
                      </div>

                      <div className="p-2 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl">
                        <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider block">
                          {text.interestLabel}
                        </span>
                        <span className="text-xs font-black text-slate-800 dark:text-slate-200 mt-0.5 block">
                          {formatCurrency(metrics.totalInterest)}
                        </span>
                      </div>
                    </div>

                    {/* Additional metrics */}
                    <div className="space-y-1.5 pt-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      <div className="flex justify-between">
                        <span>{text.payableLabel}:</span>
                        <span className="text-slate-700 dark:text-slate-300 font-bold">{formatCurrency(metrics.totalRepay)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{text.feeLabel}:</span>
                        <span className="text-slate-750 dark:text-slate-350 font-bold">{type.processingFee}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4">
                    {isSelected ? (
                      <div className="w-full text-center py-2 bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-xs font-bold rounded-xl border border-slate-200/50 dark:border-slate-800/50">
                        ✓ Active Setup
                      </div>
                    ) : (
                      <button
                        id={`apply-rate-btn-${type.id}`}
                        onClick={() => onSelectInterestRate(type.rate)}
                        className={`w-full py-2 text-xs font-bold rounded-xl transition-all duration-250 flex items-center justify-center gap-1 shadow-sm active:scale-[0.98] cursor-pointer ${themeClass.button}`}
                      >
                        {text.apply}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
