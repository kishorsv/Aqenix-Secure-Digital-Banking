import React, { useState } from "react";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Brain,
  Zap,
  Target,
  ShieldCheck,
  AlertCircle,
  BarChart3,
  PieChart,
  DollarSign,
  Calendar,
  CheckCircle2,
  Sliders,
  Bell,
  ArrowRight,
  MessageSquare,
  Bot
} from "lucide-react";

export default function AILifeAssistantSuite({ lang = "en" }: { lang?: string }) {
  const [activeTab, setActiveTab] = useState<
    "summaries" | "budgeting" | "goals" | "debt" | "affordability"
  >("summaries");

  const [aiPersonality, setAiPersonality] = useState<"Professional" | "Friendly" | "Simple">("Professional");

  // Affordability Checker State
  const [desiredLoanAmount, setDesiredLoanAmount] = useState<number>(25000);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(6500);
  const [existingEMIs, setExistingEMIs] = useState<number>(850);

  // Affordability Calculation Math
  const estimatedNewEMI = Math.round((desiredLoanAmount * 0.09) / 12);
  const totalProposedEMIs = existingEMIs + estimatedNewEMI;
  const dtiRatio = Math.round((totalProposedEMIs / monthlyIncome) * 100);
  const isAffordable = dtiRatio <= 40;

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 z-10">
          <div className="p-4 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/40 shadow-lg">
            <Brain className="w-8 h-8 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                AI Life Assistant & Financial Advisor
              </h2>
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                Gemini Powered
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Personalized summaries, income analysis, budget suggestions, debt planners, & loan affordability.
            </p>
          </div>
        </div>

        {/* AI Personality Switcher */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 z-10">
          <span className="text-[10px] font-black uppercase text-slate-400 px-2">Tone:</span>
          {(["Professional", "Friendly", "Simple"] as const).map((style) => (
            <button
              key={style}
              onClick={() => setAiPersonality(style)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                aiPersonality === style
                  ? "bg-indigo-600 text-white shadow-md font-extrabold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-Tabs Navigation */}
      <div className="flex items-center gap-2 bg-slate-900/90 p-2 rounded-2xl border border-slate-800 overflow-x-auto">
        {[
          { id: "summaries", label: "AI Financial Summaries", icon: Sparkles },
          { id: "budgeting", label: "Budget & Income Categorization", icon: PieChart },
          { id: "goals", label: "Goal & Emergency Advisor", icon: Target },
          { id: "debt", label: "Debt Reduction Planner", icon: TrendingDown },
          { id: "affordability", label: "Loan Affordability Checker", icon: ShieldCheck }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md font-extrabold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: AI FINANCIAL SUMMARIES */}
      {activeTab === "summaries" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Daily Summary */}
          <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                Daily Summary
              </span>
              <span className="text-xs text-slate-500">Today</span>
            </div>
            <h4 className="text-sm font-black text-white">Daily Cashflow Briefing</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {aiPersonality === "Friendly"
                ? "Hey there! You're doing great today. Total spend is $38.50 on groceries. Your balance is looking healthy at $24,850."
                : aiPersonality === "Simple"
                ? "Today: Spent $38.50. Total Balance: $24,850. All good!"
                : "Daily net change: +$0.00. Total outgoing transactions: 1 ($38.50). Available liquidity remains stable."}
            </p>
          </div>

          {/* Weekly Report */}
          <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                Weekly Report
              </span>
              <span className="text-xs text-slate-500">This Week</span>
            </div>
            <h4 className="text-sm font-black text-white">Weekly Spending Analysis</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {aiPersonality === "Friendly"
                ? "Awesome news! You spent 12% less on dining out compared to last week. You saved $140 toward your SUV goal!"
                : aiPersonality === "Simple"
                ? "Weekly Spend: $620 (Down 12%). $140 moved to SUV goal."
                : "Weekly expenditure dropped by 12.4% YoY. Discretionary food & beverage spend reduced by $140.00."}
            </p>
          </div>

          {/* Monthly Report */}
          <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                Monthly Report
              </span>
              <span className="text-xs text-slate-500">July 2026</span>
            </div>
            <h4 className="text-sm font-black text-white">Monthly Net Worth Velocity</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {aiPersonality === "Friendly"
                ? "What a stellar month! Net worth increased by $2,850. Your loan debt decreased by $420 via on-time EMI."
                : aiPersonality === "Simple"
                ? "Net Worth: +$2,850 this month. Loan reduced by $420."
                : "Monthly Net Capital Gain: +$2,850.00. Debt amortized according to schedule."}
            </p>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: BUDGET & INCOME CATEGORIZATION */}
      {activeTab === "budgeting" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6">
          <h3 className="text-base font-black text-white flex items-center gap-2">
            <PieChart className="w-5 h-5 text-indigo-400" />
            <span>AI Smart Budget & Income Categorization Engine</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <span className="font-extrabold text-amber-300 block">AI Budget Optimization Suggestions</span>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Cap Entertainment spending at $120/mo to save $80/mo.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Redirect unused subscription fees ($39.98) straight to emergency fund.</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <span className="font-extrabold text-blue-400 block">AI Expense Auto-Categorization</span>
              <div className="space-y-2">
                <div className="flex justify-between p-2 bg-slate-900 rounded-xl border border-slate-850">
                  <span>Housing & Rent</span>
                  <span className="font-bold text-white">$1,450.00 (35%)</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-900 rounded-xl border border-slate-850">
                  <span>Loan EMIs & Debt</span>
                  <span className="font-bold text-white">$420.00 (10%)</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-900 rounded-xl border border-slate-850">
                  <span>Investments & Savings</span>
                  <span className="font-bold text-emerald-400">$1,200.00 (29%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: LOAN AFFORDABILITY CHECKER */}
      {activeTab === "affordability" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>AI Instant Loan Affordability Calculator</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Simulate debt-to-income (DTI) ratio before applying for new credit lines.
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                isAffordable ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
              }`}
            >
              DTI Ratio: {dtiRatio}%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Monthly Income ($)</label>
              <input
                type="number"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Existing Monthly EMIs ($)</label>
              <input
                type="number"
                value={existingEMIs}
                onChange={(e) => setExistingEMIs(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Desired New Loan Amount ($)</label>
              <input
                type="number"
                value={desiredLoanAmount}
                onChange={(e) => setDesiredLoanAmount(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <span className="font-extrabold text-white block">AI Affordability Verdict:</span>
            <p className="text-slate-300 leading-relaxed">
              {isAffordable ? (
                <span className="text-emerald-400 font-bold">
                  ✓ Excellent Affordability! Your total debt commitments (${totalProposedEMIs}/mo) are {dtiRatio}% of your monthly income, well below the 40% risk cap. High approval likelihood!
                </span>
              ) : (
                <span className="text-rose-400 font-bold">
                  ⚠️ High Risk (DTI {dtiRatio}%). Your total proposed EMIs (${totalProposedEMIs}/mo) exceed 40% of income. Consider increasing tenure or prepaying existing debt first.
                </span>
              )}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
