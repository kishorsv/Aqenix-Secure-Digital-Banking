import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Calculator,
  ArrowRight,
  Zap,
  Award,
  DollarSign,
  Info,
  Sliders,
  Check,
  Building2,
  Briefcase
} from "lucide-react";

interface SmartLoanRecommendationProps {
  onSelectLoan?: (amount: number, termMonths: number, rate: number) => void;
  onApplyLoan?: () => void;
  lang?: string;
}

export default function SmartLoanRecommendation({ onSelectLoan, onApplyLoan, lang = "en" }: SmartLoanRecommendationProps) {
  // Input parameters for AI engine
  const [monthlyIncome, setMonthlyIncome] = useState<number>(75000);
  const [existingEMIs, setExistingEMIs] = useState<number>(12000);
  const [monthlyExpenses, setMonthlyExpenses] = useState<number>(28000);
  const [employmentType, setEmploymentType] = useState<string>("Salaried - Corporate");
  const [creditTier, setCreditTier] = useState<string>("750+ Excellent");

  // Requested loan amount slider
  const [requestedAmount, setRequestedAmount] = useState<number>(300000);
  const [tenureMonths, setTenureMonths] = useState<number>(24);

  // AI Calculations
  const availableIncome = Math.max(0, monthlyIncome - existingEMIs - monthlyExpenses);
  const dtiRatio = Math.round(((existingEMIs) / monthlyIncome) * 100);
  const maxSafeEmi = Math.round(monthlyIncome * 0.4 - existingEMIs);

  // Interest rate calculated based on credit score tier
  const interestRate = creditTier.includes("750") ? 9.5 : creditTier.includes("700") ? 11.5 : 14.5;

  // EMI Math
  const r = interestRate / 12 / 100;
  const emiNumerator = requestedAmount * r * Math.pow(1 + r, tenureMonths);
  const emiDenominator = Math.pow(1 + r, tenureMonths) - 1;
  const calculatedEmi = emiDenominator > 0 ? Math.round(emiNumerator / emiDenominator) : 0;
  const totalRepayment = calculatedEmi * tenureMonths;
  const totalInterest = Math.max(0, totalRepayment - requestedAmount);

  // Safe EMI compliance check
  const isEmiAffordable = calculatedEmi <= maxSafeEmi;

  const formatCurrency = (val: number) => {
    return lang === "hi" ? `₹${Math.round(val).toLocaleString()}` : `$${Math.round(val).toLocaleString()}`;
  };

  const handleApply = (amount: number, tenure: number, rate: number) => {
    if (onSelectLoan) {
      onSelectLoan(amount, tenure, rate);
    }
    if (onApplyLoan) {
      onApplyLoan();
    }
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 border border-indigo-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/40 shadow-lg">
            <Zap className="w-8 h-8 text-amber-400 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                AI Smart Loan Recommendation
              </h2>
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                0% Manual Delay
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Neural profile matcher analyzes cashflow & credit tier to prescribe risk-optimized loan packages
            </p>
          </div>
        </div>

        <div className="px-4 py-3 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div>
            <span className="font-bold text-white block">Pre-Approved Guarantee</span>
            <span className="text-slate-400 text-[11px]">No impact on credit score during analysis</span>
          </div>
        </div>
      </div>

      {/* Grid: Financial Profile Input (Left 5 Cols) vs AI Analysis & Recommended Packages (Right 7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Interactive Profile Inputs */}
        <div className="lg:col-span-5 p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-xl space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-black uppercase text-white">Your Financial Profile</h3>
          </div>

          {/* Monthly Income Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex justify-between">
              <span>Monthly Gross Income</span>
              <strong className="text-emerald-400">{formatCurrency(monthlyIncome)}</strong>
            </label>
            <input
              type="range"
              min={25000}
              max={250000}
              step={5000}
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Existing Monthly EMIs */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex justify-between">
              <span>Existing Monthly Loan EMIs</span>
              <strong className="text-amber-400">{formatCurrency(existingEMIs)}</strong>
            </label>
            <input
              type="range"
              min={0}
              max={80000}
              step={2000}
              value={existingEMIs}
              onChange={(e) => setExistingEMIs(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Monthly Expenses */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex justify-between">
              <span>Living Expenses & Utilities</span>
              <strong className="text-blue-400">{formatCurrency(monthlyExpenses)}</strong>
            </label>
            <input
              type="range"
              min={10000}
              max={100000}
              step={2500}
              value={monthlyExpenses}
              onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>

          {/* Employment Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Employment Type</label>
            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs font-bold text-white focus:border-indigo-500 outline-none"
            >
              <option>Salaried - Corporate / MNC</option>
              <option>Salaried - Government / PSU</option>
              <option>Self-Employed Professional</option>
              <option>Business Owner / Entrepreneur</option>
            </select>
          </div>

          {/* Credit Score Tier */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Credit Score Range</label>
            <select
              value={creditTier}
              onChange={(e) => setCreditTier(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs font-bold text-white focus:border-indigo-500 outline-none"
            >
              <option>750+ Excellent (Lowest Rates)</option>
              <option>700 - 749 Prime (Standard Rates)</option>
              <option>650 - 699 Fair (Moderate Rates)</option>
            </select>
          </div>

          {/* DTI Indicator Badge */}
          <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Debt-to-Income (DTI) Ratio:</span>
              <strong className={dtiRatio < 35 ? "text-emerald-400" : "text-amber-400"}>
                {dtiRatio}% ({dtiRatio < 35 ? "Optimal" : "Moderate"})
              </strong>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  dtiRatio < 35 ? "bg-emerald-500" : "bg-amber-500"
                }`}
                style={{ width: `${Math.min(100, dtiRatio)}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 pt-1">
              <span>Max Safe EMI Capacity:</span>
              <strong className="text-white">{formatCurrency(maxSafeEmi)}/mo</strong>
            </div>
          </div>

        </div>

        {/* Right Col: AI Calculation Cockpit & Recommended Packages */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Configurator */}
          <div className="p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-400" />
                <span>Simulate Custom Loan Amount</span>
              </h3>
              <span className="text-xs font-extrabold text-amber-400">{interestRate}% APR</span>
            </div>

            {/* Slider for Requested Loan */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-400">Desired Principal:</span>
                <span className="text-2xl font-black text-white">{formatCurrency(requestedAmount)}</span>
              </div>
              <input
                type="range"
                min={50000}
                max={1500000}
                step={25000}
                value={requestedAmount}
                onChange={(e) => setRequestedAmount(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Tenure Buttons */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400">Repayment Tenure:</span>
              <div className="grid grid-cols-4 gap-2">
                {[12, 24, 36, 48].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTenureMonths(t)}
                    className={`py-2 rounded-xl text-xs font-black border transition-all ${
                      tenureMonths === t
                        ? "bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30"
                        : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                    }`}
                  >
                    {t} Months
                  </button>
                ))}
              </div>
            </div>

            {/* EMI Result Summary Card */}
            <div className={`p-5 rounded-2xl border transition-all ${
              isEmiAffordable
                ? "bg-emerald-950/30 border-emerald-500/40"
                : "bg-amber-950/30 border-amber-500/40"
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">Estimated Monthly EMI</span>
                  <span className="text-3xl font-black text-white">{formatCurrency(calculatedEmi)}</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Total Repayment: <strong className="text-slate-200">{formatCurrency(totalRepayment)}</strong> (Interest: {formatCurrency(totalInterest)})
                  </span>
                </div>

                <button
                  onClick={() => handleApply(requestedAmount, tenureMonths, interestRate)}
                  className="px-6 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black rounded-2xl shadow-lg shadow-amber-500/20 text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Claim Pre-Approval</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {!isEmiAffordable && (
                <div className="mt-3 p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>EMI exceeds your safe monthly capacity ({formatCurrency(maxSafeEmi)}). We recommend extending tenure to 36 or 48 months.</span>
                </div>
              )}
            </div>

          </div>

          {/* AI Recommended Preset Loan Packages */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">
              Top AI-Matched Loan Offers for You
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Package 1: Express Instant Cash */}
              <div className="p-5 bg-slate-950/80 rounded-3xl border border-indigo-500/30 shadow-lg space-y-3 relative overflow-hidden">
                <span className="px-2.5 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-[10px] font-black uppercase tracking-wider">
                  Highest Approval Odds
                </span>
                <h4 className="text-base font-black text-white">Express Flexi-Loan</h4>
                <div className="space-y-1 text-xs">
                  <p className="text-slate-300">Amount: <strong className="text-white">{formatCurrency(250000)}</strong></p>
                  <p className="text-slate-300">Interest Rate: <strong className="text-emerald-400">8.9% APR</strong></p>
                  <p className="text-slate-300">EMI: <strong className="text-white">{formatCurrency(11400)}/mo</strong> (24 Mos)</p>
                </div>
                <button
                  onClick={() => handleApply(250000, 24, 8.9)}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Select Offer</span>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
                </button>
              </div>

              {/* Package 2: Debt Consolidation */}
              <div className="p-5 bg-slate-950/80 rounded-3xl border border-emerald-500/30 shadow-lg space-y-3 relative overflow-hidden">
                <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-[10px] font-black uppercase tracking-wider">
                  Lowest Monthly EMI
                </span>
                <h4 className="text-base font-black text-white">Debt Consolidation Booster</h4>
                <div className="space-y-1 text-xs">
                  <p className="text-slate-300">Amount: <strong className="text-white">{formatCurrency(500000)}</strong></p>
                  <p className="text-slate-300">Interest Rate: <strong className="text-emerald-400">9.2% APR</strong></p>
                  <p className="text-slate-300">EMI: <strong className="text-white">{formatCurrency(12480)}/mo</strong> (48 Mos)</p>
                </div>
                <button
                  onClick={() => handleApply(500000, 48, 9.2)}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Select Offer</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
