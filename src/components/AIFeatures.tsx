import React, { useState } from "react";
import {
  Brain,
  Zap,
  TrendingUp,
  PieChart,
  ShieldAlert,
  Bot,
  FileSearch,
  BarChart3,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  X,
  Play,
  Activity,
  DollarSign
} from "lucide-react";

interface AIFeaturesProps {
  onSelectFeatureDemo?: (featureId: string) => void;
  onApplyNow?: () => void;
}

export default function AIFeatures({ onSelectFeatureDemo, onApplyNow }: AIFeaturesProps) {
  const [activeModalFeature, setActiveModalFeature] = useState<any | null>(null);

  const features = [
    {
      id: "advisor",
      title: "AI Financial Advisor",
      badge: "Wealth Copilot",
      desc: "Autonomous portfolio allocation and personalized wealth-building strategies engineered with neural financial models.",
      icon: Brain,
      color: "from-blue-600 to-cyan-500",
      accent: "#3B82F6",
      metrics: "99.4% Accuracy • Real-Time Rebalancing",
      demoTitle: "Simulate AI Wealth Advisor",
      demoContent: "Analyzing monthly income of $8,500 with $2,100 expenses. Recommendation: Reallocate $650 to high-yield auto-yield vault for an extra $1,840 annual return."
    },
    {
      id: "recommendation",
      title: "AI Loan Recommendation",
      badge: "Smart Match",
      desc: "Instant multi-tier risk evaluation matching applicants to optimal loan products, lowest interest rates, and tailored terms.",
      icon: Zap,
      color: "from-amber-400 to-yellow-500",
      accent: "#FFD700",
      metrics: "Sub-Second Decision • 99.8% Approval Match",
      demoTitle: "AI Instant Loan Evaluation",
      demoContent: "Based on your verified credit profile and steady cashflow, you qualify for $45,000 at 7.8% APR (36 months). Estimated monthly EMI: $1,406."
    },
    {
      id: "credit",
      title: "AI Credit Score Prediction",
      badge: "12-Mo Forecast",
      desc: "Predictive credit trajectory simulation modeling how timely repayments, debt reduction, and credit utilization impact your score.",
      icon: TrendingUp,
      color: "from-indigo-500 to-purple-600",
      accent: "#818CF8",
      metrics: "Score Forecast: +68 Pts in 6 Months",
      demoTitle: "12-Month Credit Simulator",
      demoContent: "Current Score: 742. Forecasted Score in 180 Days: 810 (+68 pts) upon completing 6 consecutive on-time loan repayments."
    },
    {
      id: "budget",
      title: "AI Budget & Expense Planner",
      badge: "Auto Categorize",
      desc: "Automated transaction classification, cash-flow forecasting, and smart spending limit alerts before overbudgeting occurs.",
      icon: PieChart,
      color: "from-emerald-500 to-teal-600",
      accent: "#10B981",
      metrics: "Saves Average $420/Month",
      demoTitle: "Cashflow Optimizer",
      demoContent: "Detected 3 recurring unused subscriptions ($48/mo). Auto-pause alert enabled. Budget efficiency improved by 14%."
    },
    {
      id: "fraud",
      title: "AI Fraud & Threat Detection",
      badge: "Zero Trust",
      desc: "Real-time neural network anomaly detection constantly safeguarding transactions against unauthorized access and identity theft.",
      icon: ShieldAlert,
      color: "from-rose-500 to-pink-600",
      accent: "#F43F5E",
      metrics: "0.0001% False Positive • 24/7 Sentinel",
      demoTitle: "Neural Security Shield",
      demoContent: "Status: 100% Secure. Encrypted via AES-256 GCM. Biometric Passkey hardware verification active."
    },
    {
      id: "chat",
      title: "AI Chat Assistant & Copilot",
      badge: "Voice & Text",
      desc: "Interactive conversational FinTech assistant powered by Gemini AI to compute EMIs, answer loan queries, and provide instant advice.",
      icon: Bot,
      color: "from-blue-500 to-indigo-600",
      accent: "#3B82F6",
      metrics: "Instant Response • 12+ Languages",
      demoTitle: "Conversational Financial Bot",
      demoContent: "Prompt: 'How much can I borrow with a $70,000 salary?' AI Response: 'You qualify for up to $85,000 with a monthly payment of approx $1,620.'"
    },
    {
      id: "scanner",
      title: "AI Document & OCR Scanner",
      badge: "Instant Verification",
      desc: "Automated computer vision extraction for IDs, bank statements, and tax forms with instant fraud and document validity checks.",
      icon: FileSearch,
      color: "from-amber-400 to-orange-500",
      accent: "#F59E0B",
      metrics: "3-Second OCR Scan • 100% Tamper Check",
      demoTitle: "Automated Document Authenticator",
      demoContent: "Document Processed: Passport / Government ID. Verification Status: PASSED. Facial match confidence: 99.8%."
    },
    {
      id: "analytics",
      title: "AI Spending Analytics",
      badge: "Real-Time Insights",
      desc: "Deep behavioral spending analytics, predictive cashflow projections, and automated micro-investment triggers.",
      icon: BarChart3,
      color: "from-cyan-400 to-blue-600",
      accent: "#06B6D4",
      metrics: "Behavioral Heatmap • Micro-Investing",
      demoTitle: "Real-Time Spending Analytics",
      demoContent: "Category Breakdown: Housing (38%), Investments (25%), Dining (12%), Savings (25%). Optimal financial stability reached."
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-[#0A0A0A]">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/10">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Autonomous Intelligence Suite</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Next-Gen <span className="text-gradient-gold">AI FinTech</span> Capabilities
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-medium">
            Powered by advanced neural financial models, our multi-agent AI architecture automates risk assessment, credit building, and smart wealth allocation in real time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={feat.id}
                className="group relative bg-[#18181B]/80 hover:bg-[#18181B] border border-white/10 hover:border-amber-400/40 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-600/15 flex flex-col justify-between"
              >
                {/* Glowing border indicator on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-600/0 via-amber-400/0 to-blue-600/0 group-hover:from-blue-600/10 group-hover:via-amber-400/10 group-hover:to-blue-600/10 transition-all pointer-events-none"></div>

                <div>
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} p-0.5 shadow-lg`}>
                      <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-amber-400 uppercase tracking-wider">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors mb-2">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed font-medium mb-4">
                    {feat.desc}
                  </p>
                </div>

                {/* Footer Metrics & Demo Trigger */}
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <span className="text-[10px] font-extrabold text-blue-400 block tracking-wide">
                    {feat.metrics}
                  </span>

                  <button
                    onClick={() => setActiveModalFeature(feat)}
                    className="w-full py-2.5 px-3 bg-zinc-900 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 text-slate-200 hover:text-white border border-white/10 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer group/btn"
                  >
                    <Play className="w-3 h-3 text-amber-400 group-hover/btn:scale-110 transition-transform" />
                    <span>Try Interactive Demo</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Interactive Modal Simulation */}
        {activeModalFeature && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-lg bg-[#18181B] border border-amber-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-blue-600/30 space-y-6">
              
              <button
                onClick={() => setActiveModalFeature(null)}
                className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white bg-zinc-900 rounded-full border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeModalFeature.color} p-0.5 shadow-md`}>
                  <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center">
                    <activeModalFeature.icon className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">{activeModalFeature.title}</h3>
                  <span className="text-xs text-blue-400 font-bold">{activeModalFeature.badge}</span>
                </div>
              </div>

              <div className="p-4 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <Activity className="w-3.5 h-3.5 animate-pulse" /> Live AI Engine Active
                  </span>
                  <span>Latency: 1.2ms</span>
                </div>
                <div className="p-3 bg-zinc-900/90 border border-amber-400/20 rounded-xl text-xs text-slate-200 font-mono leading-relaxed">
                  {activeModalFeature.demoContent}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setActiveModalFeature(null)}
                  className="px-4 py-2.5 bg-zinc-900 text-slate-300 rounded-xl text-xs font-bold hover:bg-zinc-800 cursor-pointer"
                >
                  Close Simulation
                </button>
                <button
                  onClick={() => {
                    setActiveModalFeature(null);
                    if (onApplyNow) onApplyNow();
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <span>Apply with AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
