import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";
import {
  HeartPulse,
  TrendingUp,
  ShieldCheck,
  PiggyBank,
  Target,
  Sparkles,
  Download,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  DollarSign,
  Lightbulb,
  Award,
  Calendar,
  FileSpreadsheet
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

interface FinancialHealthCenterProps {
  lang?: string;
  userIncome?: number;
}

export default function FinancialHealthCenter({ lang = "en", userIncome = 85000 }: FinancialHealthCenterProps) {
  const [activeReportTab, setActiveReportTab] = useState<"monthly" | "weekly">("monthly");
  const [emergencyMonthsTarget, setEmergencyMonthsTarget] = useState<number>(6);
  const [savedEmergencyAmount, setSavedEmergencyAmount] = useState<number>(18500);

  // Financial Health Score Calculation
  const healthScore = 82; // Score out of 100
  const scoreCategory = "Excellent";

  // Data for Income vs Expense
  const monthlyCashflowData = [
    { month: "Jan", income: 85000, expenses: 51000, savings: 34000 },
    { month: "Feb", income: 85000, expenses: 49500, savings: 35500 },
    { month: "Mar", income: 88000, expenses: 53000, savings: 35000 },
    { month: "Apr", income: 85000, expenses: 48000, savings: 37000 },
    { month: "May", income: 92000, expenses: 52000, savings: 40000 },
    { month: "Jun", income: 85000, expenses: 47000, savings: 38000 }
  ];

  // Spending Breakdown
  const spendingCategories = [
    { name: "Housing & Rent", value: 22000, color: "#3b82f6", pct: 45 },
    { name: "Debt Repayments (EMI)", value: 12500, color: "#10b981", pct: 25 },
    { name: "Utilities & Food", value: 8500, color: "#f59e0b", pct: 17 },
    { name: "Investments", value: 4000, color: "#8b5cf6", pct: 8 },
    { name: "Discretionary", value: 2500, color: "#ec4899", pct: 5 }
  ];

  // Financial Goals
  const goals = [
    { id: 1, title: "Emergency Fund (6 Mos)", current: savedEmergencyAmount, target: userIncome * 0.5 * emergencyMonthsTarget, icon: PiggyBank, color: "emerald" },
    { id: 2, title: "Home Down Payment", current: 350000, target: 500000, icon: Target, color: "blue" },
    { id: 3, title: "Debt Free (Zero Credit)", current: 85000, target: 100000, icon: Award, color: "amber" }
  ];

  // Monthly Emergency Target Amount
  const monthlyExpenseEstimate = userIncome * 0.55;
  const emergencyTargetTotal = monthlyExpenseEstimate * emergencyMonthsTarget;
  const emergencyProgressPct = Math.min(100, Math.round((savedEmergencyAmount / emergencyTargetTotal) * 100));

  const formatCurrency = (val: number) => {
    return lang === "hi" ? `₹${Math.round(val).toLocaleString()}` : `$${Math.round(val).toLocaleString()}`;
  };

  const handleDownloadReport = () => {
    const reportData = `Aqenix Financial Health Report (${activeReportTab.toUpperCase()})\n` +
      `Health Score: ${healthScore}/100 (${scoreCategory})\n` +
      `Monthly Income: ${formatCurrency(userIncome)}\n` +
      `Estimated Expenses: ${formatCurrency(monthlyExpenseEstimate)}\n` +
      `Savings Rate: 42%\n` +
      `Debt Ratio: 18%\n` +
      `Emergency Fund Progress: ${emergencyProgressPct}%\n\n` +
      `Generated on ${new Date().toLocaleDateString()}`;

    const blob = new Blob([reportData], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Aqenix_Financial_Health_Report_${activeReportTab}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-blue-950/80 border border-emerald-500/30 rounded-[32px] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/40 shadow-lg">
            <HeartPulse className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                AI Financial Health Center
              </h2>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-xs font-black uppercase tracking-widest">
                Live Analysis
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Personalized budget diagnostic, debt ratio monitoring, emergency buffer tracker & AI financial tips
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10 self-start md:self-auto">
          <div className="p-1 bg-slate-900/90 rounded-2xl border border-slate-800 flex text-xs font-bold">
            <button
              onClick={() => setActiveReportTab("weekly")}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeReportTab === "weekly" ? "bg-emerald-500 text-slate-950 font-black shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setActiveReportTab("monthly")}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeReportTab === "monthly" ? "bg-emerald-500 text-slate-950 font-black shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
          </div>

          <button
            onClick={handleDownloadReport}
            className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs rounded-2xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Top Grid: Health Score Ring + 4 Key Health Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Score Ring Gauge (5 Cols) */}
        <div className="lg:col-span-5 p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-xl flex flex-col items-center justify-center text-center relative">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">
            Overall Financial Health Index
          </span>

          <div className="relative w-48 h-48 flex items-center justify-center my-2">
            {/* SVG Ring background */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="8" className="text-slate-800" fill="transparent" />
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={264}
                strokeDashoffset={264 - (264 * healthScore) / 100}
                strokeLinecap="round"
                className="text-emerald-400 transition-all duration-1000 ease-out"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-5xl font-black text-white tracking-tighter">
                <AnimatedCounter value={healthScore} />
              </span>
              <span className="text-xs font-black text-emerald-400 uppercase tracking-widest mt-1">
                {scoreCategory}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-400 max-w-xs mt-3">
            You are in the top <strong className="text-emerald-300">12%</strong> of disciplined borrowers. Low debt-to-income and consistent savings!
          </p>

          <div className="grid grid-cols-2 gap-2 w-full mt-6 pt-4 border-t border-slate-800 text-xs">
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Payment Discipline</span>
              <span className="font-extrabold text-emerald-400 mt-0.5 block">100% On-Time</span>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Credit Utilization</span>
              <span className="font-extrabold text-blue-400 mt-0.5 block">18% (Optimal)</span>
            </div>
          </div>
        </div>

        {/* 4 Health Indicator Metric Cards (7 Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Card 1: Monthly Income vs Expenses */}
          <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-slate-400">Monthly Cashflow</span>
              <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
                <DollarSign className="w-4 h-4" />
              </span>
            </div>
            <p className="text-2xl font-black text-white">{formatCurrency(userIncome)}</p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
              <ArrowUpRight className="w-4 h-4" />
              <span>+12.4% vs last quarter</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Expenses: <strong className="text-slate-200">{formatCurrency(monthlyExpenseEstimate)}</strong> (55% ratio)
            </p>
          </div>

          {/* Card 2: Savings Rate */}
          <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-slate-400">Savings Rate</span>
              <span className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
                <PiggyBank className="w-4 h-4" />
              </span>
            </div>
            <p className="text-2xl font-black text-emerald-400">42.5%</p>
            <div className="flex items-center gap-1.5">
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[42.5%]" />
              </div>
            </div>
            <p className="text-[11px] text-slate-400">
              Benchmark target: <strong>20.0%+</strong> (Exceeding target)
            </p>
          </div>

          {/* Card 3: Debt-to-Income (DTI) Ratio */}
          <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-slate-400">Debt Ratio (DTI)</span>
              <span className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
                <CreditCard className="w-4 h-4" />
              </span>
            </div>
            <p className="text-2xl font-black text-purple-300">18.2%</p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Safe lending zone (&lt; 35%)</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Total monthly loan obligations: <strong className="text-slate-200">{formatCurrency(15470)}</strong>
            </p>
          </div>

          {/* Card 4: Emergency Fund Buffer */}
          <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-lg space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-slate-400">Emergency Fund Buffer</span>
              <span className="p-2 bg-amber-500/10 text-amber-400 rounded-xl">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>
            <p className="text-2xl font-black text-amber-300">
              {formatCurrency(savedEmergencyAmount)}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300 font-bold">
              <span>{emergencyProgressPct}% of 6-Mo Goal</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Target buffer: <strong className="text-slate-200">{formatCurrency(emergencyTargetTotal)}</strong>
            </p>
          </div>

        </div>
      </div>

      {/* Middle Section: Cashflow Area Chart & Spending Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Income vs Expense Chart (7 Cols) */}
        <div className="lg:col-span-7 p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-xl space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>6-Month Income vs Expenses & Savings</span>
              </h3>
              <p className="text-xs text-slate-400">Historical trend showing healthy positive net cash flow</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyCashflowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tickFormatter={(v) => `${Math.round(v / 1000)}k`} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(val: any) => [formatCurrency(Number(val)), ""]}
                  contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "1px solid #334155" }}
                />
                <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={3} fill="url(#incomeGrad)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} fill="url(#expenseGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Spending Pie Chart (5 Cols) */}
        <div className="lg:col-span-5 p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <PieChart className="w-4 h-4 text-blue-400" />
            <span>Monthly Spending Categories</span>
          </h3>

          <div className="space-y-3 pt-1">
            {spendingCategories.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between text-xs font-extrabold">
                  <span className="text-slate-300 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                    {cat.name}
                  </span>
                  <span className="text-white">{formatCurrency(cat.value)} ({cat.pct}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${cat.pct}%`, backgroundColor: cat.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-xs text-blue-300 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span>50/30/20 Rule: Your 25% debt allocation is well below the maximum recommended 36% limit.</span>
          </div>
        </div>

      </div>

      {/* Emergency Fund & Goal Tracking Interactive Module */}
      <div className="p-6 bg-slate-950/80 rounded-3xl border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl">
              <PiggyBank className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Emergency Fund & Goal Simulator</h3>
              <p className="text-xs text-slate-400">Configure target buffer months and track goal progress</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">Target Months:</span>
            {[3, 6, 9, 12].map((m) => (
              <button
                key={m}
                onClick={() => setEmergencyMonthsTarget(m)}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold border transition-all ${
                  emergencyMonthsTarget === m
                    ? "bg-amber-500 text-slate-950 border-amber-400 shadow-md"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800"
                }`}
              >
                {m} Months
              </button>
            ))}
          </div>
        </div>

        {/* Goals Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.current / g.target) * 100));
            return (
              <div key={g.id} className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <g.icon className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white">{g.title}</span>
                  </div>
                  <span className="text-xs font-black text-emerald-400">{pct}%</span>
                </div>

                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: `${pct}%` }} />
                </div>

                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Current: <strong>{formatCurrency(g.current)}</strong></span>
                  <span>Target: <strong>{formatCurrency(g.target)}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Personalized Tips & Credit Improvement Suggestions */}
      <div className="p-6 bg-gradient-to-r from-indigo-950/40 via-slate-950 to-purple-950/40 border border-indigo-500/30 rounded-3xl space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-black text-white">AI Credit & Financial Optimizations</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-start gap-3">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl flex-shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-white">Refinance Personal Loan #849</h4>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Your elevated Health Score qualifies you for an APR reduction from 12.5% to 8.9%. Refinancing saves ~{formatCurrency(1850)} in interest.
              </p>
            </div>
          </div>

          <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl flex items-start gap-3">
            <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl flex-shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-white">Set Up Auto-Pay for Next EMI</h4>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Enable 1-click Auto-Debit before the 5th of the month to unlock a +15 Credit Point bonus & 0.25% instant cashback reward.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
