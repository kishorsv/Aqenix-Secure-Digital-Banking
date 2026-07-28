import React, { useState, useEffect } from "react";
import AIEmiSavingsInsightsBanner from "./AIEmiSavingsInsightsBanner";
import {
  Sparkles,
  Calculator,
  ArrowRight,
  Check,
  RotateCcw,
  Sliders,
  TrendingDown,
  Percent,
  Calendar,
  DollarSign,
  Zap,
  Info,
  Layers,
  Edit3,
  Save,
  Trash2,
  BarChart2
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell
} from "recharts";

export interface Scenario {
  id: string;
  name: string;
  amount: number;
  tenureMonths: number;
  interestRate: number;
  badge?: string;
  colorTheme: "emerald" | "blue" | "amber" | "purple";
}

interface WhatIfScenarioBuilderProps {
  loanAmount: number;
  loanTenure: number;
  currentInterestRate: number;
  onSelectInterestRate: (rate: number) => void;
  onSelectTenure: (tenure: number) => void;
  lang?: string;
}

export default function WhatIfScenarioBuilder({
  loanAmount,
  loanTenure,
  currentInterestRate,
  onSelectInterestRate,
  onSelectTenure,
  lang = "en"
}: WhatIfScenarioBuilderProps) {
  // Helper to calculate EMI
  const calculateEMI = (amount: number, months: number, rate: number) => {
    const monthlyRate = rate / 12 / 100;
    if (monthlyRate === 0 || months === 0) return Math.round(amount / (months || 1));
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  // Helper to calculate Interest & Total
  const getMetrics = (amount: number, months: number, rate: number) => {
    const emi = calculateEMI(amount, months, rate);
    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - amount);
    return { emi, totalPayable, totalInterest };
  };

  // Pre-generate 3 default scenarios based on current loan parameters
  const generateDefaults = (): Scenario[] => {
    const aggressiveTenure = Math.max(6, Math.round(loanTenure * 0.5));
    const budgetTenure = Math.min(84, Math.round(loanTenure * 1.67));

    return [
      {
        id: "scenario-1",
        name: "Aggressive Repayment",
        amount: loanAmount,
        tenureMonths: aggressiveTenure,
        interestRate: Math.max(5, Number((currentInterestRate - 0.5).toFixed(1))),
        badge: "Lowest Total Interest",
        colorTheme: "emerald"
      },
      {
        id: "scenario-2",
        name: "Standard Plan",
        amount: loanAmount,
        tenureMonths: loanTenure,
        interestRate: currentInterestRate,
        badge: "Current Application Choice",
        colorTheme: "blue"
      },
      {
        id: "scenario-3",
        name: "Budget-Friendly",
        amount: loanAmount,
        tenureMonths: budgetTenure,
        interestRate: Number((currentInterestRate + 0.5).toFixed(1)),
        badge: "Lowest Monthly Payment",
        colorTheme: "amber"
      }
    ];
  };

  const [scenarios, setScenarios] = useState<Scenario[]>(generateDefaults);
  const [activeScenarioId, setActiveScenarioId] = useState<string>("scenario-2");
  const [editingScenario, setEditingScenario] = useState<Scenario | null>(null);
  const [appliedFeedback, setAppliedFeedback] = useState<string | null>(null);

  // Synchronize defaults if external loanAmount changes drastically
  useEffect(() => {
    setScenarios((prev) =>
      prev.map((s) => ({ ...s, amount: loanAmount }))
    );
  }, [loanAmount]);

  const currencySymbol = lang === "hi" ? "₹" : "$";
  const formatCurrency = (val: number) => `${currencySymbol}${val.toLocaleString()}`;

  // Find lowest interest scenario
  const scenarioMetrics = scenarios.map((s) => ({
    ...s,
    ...getMetrics(s.amount, s.tenureMonths, s.interestRate)
  }));

  const lowestInterestScenario = [...scenarioMetrics].sort((a, b) => a.totalInterest - b.totalInterest)[0];
  const highestInterestScenario = [...scenarioMetrics].sort((a, b) => b.totalInterest - a.totalInterest)[0];
  const maxInterestSavings = Math.max(0, highestInterestScenario.totalInterest - lowestInterestScenario.totalInterest);

  const activeScenario = scenarioMetrics.find((s) => s.id === activeScenarioId) || scenarioMetrics[0];

  // Apply scenario to active app
  const handleApplyScenario = (sc: Scenario) => {
    onSelectTenure(sc.tenureMonths);
    onSelectInterestRate(sc.interestRate);
    setActiveScenarioId(sc.id);
    setAppliedFeedback(`Applied "${sc.name}" (${sc.tenureMonths} mos @ ${sc.interestRate}% APR) to your active application!`);
    setTimeout(() => setAppliedFeedback(null), 4000);
  };

  // Reset scenarios to defaults
  const handleResetDefaults = () => {
    setScenarios(generateDefaults());
    setActiveScenarioId("scenario-2");
    setEditingScenario(null);
  };

  // Save changes from editing modal/drawer
  const handleSaveEditedScenario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScenario) return;
    setScenarios((prev) => prev.map((s) => (s.id === editingScenario.id ? editingScenario : s)));
    setEditingScenario(null);
  };

  // Recharts Chart Data formatting
  const chartData = scenarioMetrics.map((s) => ({
    name: s.name,
    "Principal Loan": s.amount,
    "Total Interest": s.totalInterest,
    "Monthly EMI": s.emi,
    color: s.colorTheme === "emerald" ? "#10b981" : s.colorTheme === "blue" ? "#3b82f6" : "#f59e0b"
  }));

  return (
    <div className="bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 rounded-full text-[11px] font-black uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 fill-amber-400" />
            What-If Scenario Engine
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-800 dark:text-slate-100 mt-1">
            Compare 3 Loan Calculation Scenarios Side-By-Side
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Evaluate how different repayment tenures & APRs alter your total interest costs before finalizing.
          </p>
        </div>

        <button
          onClick={handleResetDefaults}
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Presets</span>
        </button>
      </div>

      {/* Applied Feedback Notification */}
      {appliedFeedback && (
        <div className="p-3.5 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40 rounded-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-emerald-500 stroke-[3px]" />
          <span>{appliedFeedback}</span>
        </div>
      )}

      {/* Insight Highlight Box */}
      {maxInterestSavings > 0 && (
        <div className="p-4 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 border border-emerald-500/20 dark:border-emerald-500/30 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-5 h-5 stroke-[2.5px]" />
            </div>
            <div>
              <span className="font-extrabold text-slate-800 dark:text-slate-100 block">
                Potential Interest Savings: <strong className="text-emerald-600 dark:text-emerald-400">{formatCurrency(maxInterestSavings)}</strong>
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Choosing <strong>"{lowestInterestScenario.name}"</strong> saves {formatCurrency(maxInterestSavings)} in interest vs <strong>"{highestInterestScenario.name}"</strong>.
              </span>
            </div>
          </div>

          <button
            onClick={() => handleApplyScenario(lowestInterestScenario)}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm flex-shrink-0 cursor-pointer"
          >
            <span>Apply Lowest Interest</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3 Scenario Comparison Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scenarioMetrics.map((sc) => {
          const isCurrentActive = sc.id === activeScenarioId;
          const isLowestInterest = sc.id === lowestInterestScenario.id;

          const themeBorder =
            sc.colorTheme === "emerald"
              ? "border-emerald-500/50 hover:border-emerald-500"
              : sc.colorTheme === "blue"
              ? "border-blue-500/50 hover:border-blue-500"
              : "border-amber-500/50 hover:border-amber-500";

          const themeBadge =
            sc.colorTheme === "emerald"
              ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
              : sc.colorTheme === "blue"
              ? "bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30"
              : "bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30";

          return (
            <div
              key={sc.id}
              className={`p-5 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between space-y-4 ${
                isCurrentActive
                  ? "bg-slate-900 text-white border-blue-500 ring-2 ring-blue-500/30 shadow-lg"
                  : "bg-white/90 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800"
              } ${themeBorder}`}
            >
              {/* Badge & Title */}
              <div className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${themeBadge}`}>
                    {sc.badge || sc.name}
                  </span>

                  <button
                    onClick={() => setEditingScenario(sc)}
                    className="p-1 text-slate-400 hover:text-blue-500 rounded-lg transition-colors"
                    title="Customize Scenario"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 flex items-center justify-between">
                  <span>{sc.name}</span>
                  {isLowestInterest && (
                    <span className="text-[9px] font-black uppercase text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
                      ★ Best Value
                    </span>
                  )}
                </h4>

                <div className="flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    {sc.tenureMonths} Mos
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 text-emerald-500" />
                    {sc.interestRate}% APR
                  </span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Monthly EMI:</span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400">
                    {formatCurrency(sc.emi)}/mo
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Total Interest:</span>
                  <span className={`font-extrabold ${isLowestInterest ? "text-emerald-500" : "text-slate-700 dark:text-slate-200"}`}>
                    {formatCurrency(sc.totalInterest)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Total Payable:</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-100">
                    {formatCurrency(sc.totalPayable)}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => handleApplyScenario(sc)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isCurrentActive
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                      : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  {isCurrentActive ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3px]" />
                      <span>Active Choice</span>
                    </>
                  ) : (
                    <>
                      <span>Apply Scenario</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Dynamic AI-Driven EMI Insights & Prepayment/Tenure Savings Banner */}
      <AIEmiSavingsInsightsBanner
        loanAmount={activeScenario.amount}
        loanTenure={activeScenario.tenureMonths}
        interestRate={activeScenario.interestRate}
        activeScenarioName={activeScenario.name}
        onApplyPrepayment={(extra) => {
          setAppliedFeedback(`AI Prepayment Plan Saved (+${currencySymbol}${extra}/mo)!`);
          setTimeout(() => setAppliedFeedback(null), 3500);
        }}
        onApplyTenure={(newTenure) => {
          onSelectTenure(newTenure);
          setAppliedFeedback(`Adjusted loan tenure to ${newTenure} months!`);
          setTimeout(() => setAppliedFeedback(null), 3500);
        }}
        lang={lang}
      />

      {/* Visual Recharts Bar Chart Comparison */}
      <div className="p-5 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-3">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-500" />
            <span>Total Cost Breakdown Across 3 Saved Scenarios</span>
          </h4>
          <span className="text-[10px] text-slate-400 font-bold">Principal vs Interest</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickFormatter={(v) => `${currencySymbol}${v / 1000}k`} />
              <Tooltip
                formatter={(value: any) => [`${currencySymbol}${Number(value).toLocaleString()}`, ""]}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "12px",
                  color: "#f8fafc",
                  fontSize: "12px"
                }}
              />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "10px" }} />
              <Bar dataKey="Principal Loan" stackId="a" fill="#3b82f6" radius={[0, 0, 4, 4]} />
              <Bar dataKey="Total Interest" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* EDIT SCENARIO MODAL / DRAWER */}
      {editingScenario && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl text-white animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h4 className="text-sm font-black uppercase text-amber-400 flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                <span>Customize Scenario Parameters</span>
              </h4>
              <button
                onClick={() => setEditingScenario(null)}
                className="text-slate-400 hover:text-white font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEditedScenario} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Scenario Name</label>
                <input
                  type="text"
                  required
                  value={editingScenario.name}
                  onChange={(e) => setEditingScenario({ ...editingScenario, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white font-semibold outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span className="text-slate-400">Tenure (Months)</span>
                  <span className="text-blue-400">{editingScenario.tenureMonths} Mos</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="84"
                  step="3"
                  value={editingScenario.tenureMonths}
                  onChange={(e) => setEditingScenario({ ...editingScenario, tenureMonths: Number(e.target.value) })}
                  className="w-full accent-blue-500"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span className="text-slate-400">Interest Rate (APR %)</span>
                  <span className="text-emerald-400">{editingScenario.interestRate}% APR</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="24"
                  step="0.25"
                  value={editingScenario.interestRate}
                  onChange={(e) => setEditingScenario({ ...editingScenario, interestRate: Number(e.target.value) })}
                  className="w-full accent-emerald-500"
                />
              </div>

              {/* Calculated Preview */}
              {(() => {
                const m = getMetrics(editingScenario.amount, editingScenario.tenureMonths, editingScenario.interestRate);
                return (
                  <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
                    <div className="flex justify-between text-slate-400">
                      <span>Monthly EMI:</span>
                      <strong className="text-white">{formatCurrency(m.emi)}/mo</strong>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Total Interest:</span>
                      <strong className="text-amber-400">{formatCurrency(m.totalInterest)}</strong>
                    </div>
                  </div>
                );
              })()}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingScenario(null)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-black rounded-xl hover:opacity-90 transition-opacity"
                >
                  Save Scenario
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
