import React, { useState, useMemo } from "react";
import {
  Sparkles,
  TrendingDown,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Calendar,
  Percent,
  Sliders,
  ChevronRight,
  Lightbulb,
  Coins
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

interface AIEmiSavingsInsightsBannerProps {
  loanAmount: number;
  loanTenure: number;
  interestRate: number;
  activeScenarioName?: string;
  onApplyPrepayment?: (extraAmount: number) => void;
  onApplyTenure?: (newTenure: number) => void;
  lang?: string;
  compact?: boolean;
}

export default function AIEmiSavingsInsightsBanner({
  loanAmount,
  loanTenure,
  interestRate,
  activeScenarioName = "Standard Plan",
  onApplyPrepayment,
  onApplyTenure,
  lang = "en",
  compact = false
}: AIEmiSavingsInsightsBannerProps) {
  // Simulator State
  const [extraPayment, setExtraPayment] = useState<number>(100);
  const [simulatedTenureShift, setSimulatedTenureShift] = useState<number>(0); // -6, 0, +6, +12
  const [appliedNotice, setAppliedNotice] = useState<string | null>(null);

  const currencySymbol = lang === "hi" ? "₹" : "$";
  const formatCurrency = (val: number) => `${currencySymbol}${Math.round(val).toLocaleString()}`;

  // Helper Math
  const calculateEMI = (amount: number, months: number, rate: number) => {
    if (months <= 0) return amount;
    const r = rate / 12 / 100;
    if (r === 0) return Math.round(amount / months);
    const emi = (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    return isFinite(emi) && !isNaN(emi) ? Math.round(emi) : 0;
  };

  // Base Numbers
  const baseEMI = useMemo(
    () => calculateEMI(loanAmount, loanTenure, interestRate),
    [loanAmount, loanTenure, interestRate]
  );
  const baseTotalInterest = Math.max(0, baseEMI * loanTenure - loanAmount);

  // Prepayment Simulation Math
  const prepaymentMetrics = useMemo(() => {
    const r = interestRate / 12 / 100;
    let balance = loanAmount;
    let month = 0;
    let totalInterest = 0;

    while (balance > 0 && month < 360) {
      month++;
      const interest = balance * r;
      let principal = baseEMI + extraPayment - interest;
      if (principal > balance) {
        principal = balance;
      }
      balance -= principal;
      totalInterest += interest;
      if (balance <= 0) break;
    }

    const actualMonths = month;
    const monthsSaved = Math.max(0, loanTenure - actualMonths);
    const interestSaved = Math.max(0, baseTotalInterest - totalInterest);

    return {
      actualMonths,
      monthsSaved,
      totalInterest: Math.round(totalInterest),
      interestSaved: Math.round(interestSaved)
    };
  }, [loanAmount, loanTenure, interestRate, baseEMI, baseTotalInterest, extraPayment]);

  // Tenure Adjustment Simulation Math
  const modifiedTenure = Math.max(3, Math.min(120, loanTenure + simulatedTenureShift));
  const modifiedEMI = calculateEMI(loanAmount, modifiedTenure, interestRate);
  const modifiedTotalInterest = Math.max(0, modifiedEMI * modifiedTenure - loanAmount);
  const emiDifference = modifiedEMI - baseEMI;
  const interestDifference = modifiedTotalInterest - baseTotalInterest;

  // AI Advice Generator based on scenario
  const aiAdvice = useMemo(() => {
    const isAggressive = activeScenarioName.toLowerCase().includes("aggressive");
    const isBudget = activeScenarioName.toLowerCase().includes("budget");

    if (isAggressive) {
      return {
        headline: "High-Speed Repayment Strategy Active",
        summary: `Your chosen "${activeScenarioName}" minimizes overall interest. Prepaying an extra ${formatCurrency(
          extraPayment
        )}/mo cuts an additional ${prepaymentMetrics.monthsSaved} months off your loan and saves ${formatCurrency(
          prepaymentMetrics.interestSaved
        )}!`,
        actionTag: "Optimal Choice for Interest Savings"
      };
    } else if (isBudget) {
      return {
        headline: "Cashflow Protection Strategy Active",
        summary: `Your "${activeScenarioName}" keeps monthly commitment low. If you make voluntary prepayments of ${formatCurrency(
          extraPayment
        )}/mo during bonus months, you keep low required EMIs while saving ${formatCurrency(
          prepaymentMetrics.interestSaved
        )} in total interest!`,
        actionTag: "Flexible Cashflow + Interest Savings"
      };
    } else {
      return {
        headline: "Balanced AI Optimization Insights",
        summary: `Prepaying just ${formatCurrency(
          extraPayment
        )}/mo slashes your loan term by ${prepaymentMetrics.monthsSaved} months and saves ${formatCurrency(
          prepaymentMetrics.interestSaved
        )} in total interest charges.`,
        actionTag: "AI Recommended Adjustment"
      };
    }
  }, [activeScenarioName, extraPayment, prepaymentMetrics, formatCurrency]);

  const handleApplyStrategy = () => {
    if (onApplyPrepayment) {
      onApplyPrepayment(extraPayment);
    }
    if (simulatedTenureShift !== 0 && onApplyTenure) {
      onApplyTenure(modifiedTenure);
    }
    setAppliedNotice(`AI Strategy Applied: +${formatCurrency(extraPayment)}/mo Prepayment (${prepaymentMetrics.monthsSaved} mos saved)`);
    setTimeout(() => setAppliedNotice(null), 4000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950/90 to-slate-900 border border-emerald-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl text-white space-y-5 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20 flex-shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base sm:text-lg font-black tracking-tight text-white">
                AI EMI & Savings Advisor
              </h4>
              <span className="px-2.5 py-0.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-wider">
                {aiAdvice.actionTag}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Tailored guidance for <strong className="text-emerald-400">{activeScenarioName}</strong>
            </p>
          </div>
        </div>

        {appliedNotice && (
          <div className="p-2.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{appliedNotice}</span>
          </div>
        )}
      </div>

      {/* Primary AI Recommendation Box */}
      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-400">
          <Lightbulb className="w-4 h-4 fill-emerald-400 text-slate-950" />
          <span>{aiAdvice.headline}</span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed font-medium">
          {aiAdvice.summary}
        </p>
      </div>

      {/* Grid: 2 Interactive Simulators */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        
        {/* SIMULATOR 1: Prepayment Savings */}
        <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-slate-300 flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-amber-400" />
              Prepayment Impact Simulator
            </span>
            <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
              +{formatCurrency(extraPayment)}/mo
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {[0, 50, 100, 200, 300].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setExtraPayment(val)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold transition-all border cursor-pointer ${
                  extraPayment === val
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-md"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                }`}
              >
                {val === 0 ? "None" : `+${formatCurrency(val)}`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-850">
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold block">Interest Saved:</span>
              <span className="text-sm font-black text-emerald-400">
                <AnimatedCounter value={prepaymentMetrics.interestSaved} formatter={(v) => formatCurrency(v)} />
              </span>
            </div>

            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold block">Tenure Reduced:</span>
              <span className="text-sm font-black text-blue-400">
                {prepaymentMetrics.monthsSaved} Months
              </span>
            </div>
          </div>
        </div>

        {/* SIMULATOR 2: Tenure Tweak Trade-off */}
        <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-400" />
              Tenure Trade-off Simulator
            </span>
            <span className="text-[10px] font-black text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
              {modifiedTenure} Mos
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {[-6, 0, 6, 12].map((shift) => (
              <button
                key={shift}
                type="button"
                onClick={() => setSimulatedTenureShift(shift)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-extrabold transition-all border cursor-pointer ${
                  simulatedTenureShift === shift
                    ? "bg-blue-600 text-white border-blue-500 font-black shadow-md"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                }`}
              >
                {shift === 0 ? "Current" : shift > 0 ? `+${shift} Mos` : `${shift} Mos`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-850">
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold block">Monthly EMI:</span>
              <span className="text-sm font-black text-slate-100">
                {formatCurrency(modifiedEMI)}/mo
                {emiDifference !== 0 && (
                  <span className={`text-[10px] ml-1 font-bold ${emiDifference < 0 ? "text-emerald-400" : "text-amber-400"}`}>
                    ({emiDifference > 0 ? "+" : ""}{formatCurrency(emiDifference)})
                  </span>
                )}
              </span>
            </div>

            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold block">Total Interest:</span>
              <span className="text-sm font-black text-slate-100">
                {formatCurrency(modifiedTotalInterest)}
                {interestDifference !== 0 && (
                  <span className={`text-[10px] ml-1 font-bold ${interestDifference < 0 ? "text-emerald-400" : "text-amber-400"}`}>
                    ({interestDifference > 0 ? "+" : ""}{formatCurrency(interestDifference)})
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Action Footer */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800">
        <p className="text-[11px] text-slate-400">
          💡 Prepayments carry <strong>0% prepayment penalty fees</strong> under Aqenix guidelines.
        </p>

        <button
          onClick={handleApplyStrategy}
          className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>Apply AI Savings Strategy</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5px]" />
        </button>
      </div>

    </div>
  );
}
