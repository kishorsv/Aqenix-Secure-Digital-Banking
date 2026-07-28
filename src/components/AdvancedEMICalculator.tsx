import React, { useState, useMemo } from "react";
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
  Tooltip,
  Legend
} from "recharts";
import {
  Calculator,
  Calendar,
  TrendingDown,
  PieChart as PieIcon,
  BarChart3,
  Table as TableIcon,
  Zap,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  Download,
  Percent,
  Coins,
  ArrowRight,
  RefreshCw,
  Sliders,
  DollarSign,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { Language } from "../types";
import AnimatedCounter from "./AnimatedCounter";
import AIEmiSavingsInsightsBanner from "./AIEmiSavingsInsightsBanner";

interface AdvancedEMICalculatorProps {
  initialAmount?: number;
  initialTenure?: number; // in months
  initialRate?: number; // annual percentage
  lang?: Language;
  onApplyWithConfig?: (amount: number, tenure: number, rate: number) => void;
}

export default function AdvancedEMICalculator({
  initialAmount = 50000,
  initialTenure = 24,
  initialRate = 11.5,
  lang = "en",
  onApplyWithConfig
}: AdvancedEMICalculatorProps) {
  // Calculator Core State
  const [amount, setAmount] = useState<number>(initialAmount);
  const [tenureMonths, setTenureMonths] = useState<number>(initialTenure);
  const [interestRate, setInterestRate] = useState<number>(initialRate);
  const [tenureUnit, setTenureUnit] = useState<"months" | "years">("months");

  // Chart & View State
  const [scheduleType, setScheduleType] = useState<"monthly" | "yearly">("monthly");
  const [chartMode, setChartMode] = useState<"balance" | "breakdown" | "pie">("balance");
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState<number>(0);
  const [showTable, setShowTable] = useState<boolean>(false);
  const [tableSearch, setTableSearch] = useState<string>("");
  const [showAllTableRows, setShowAllTableRows] = useState<boolean>(false);

  // Currency Formatter
  const formatCurrency = (val: number) => {
    if (lang === "hi") {
      return `₹${Math.round(val).toLocaleString()}`;
    }
    return `$${Math.round(val).toLocaleString()}`;
  };

  // Convert tenure display unit
  const displayTenure = tenureUnit === "years" ? Math.round((tenureMonths / 12) * 10) / 10 : tenureMonths;

  const handleTenureChange = (val: number) => {
    if (tenureUnit === "years") {
      setTenureMonths(Math.max(3, Math.min(360, Math.round(val * 12))));
    } else {
      setTenureMonths(Math.max(3, Math.min(360, val)));
    }
  };

  // EMI Math Formula
  // EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const monthlyEMI = useMemo(() => {
    if (interestRate <= 0) return amount / (tenureMonths || 1);
    const r = interestRate / 12 / 100;
    const n = tenureMonths;
    const emi = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return isFinite(emi) && !isNaN(emi) ? Math.round(emi) : 0;
  }, [amount, tenureMonths, interestRate]);

  // Monthly Amortization Schedule with optional extra prepayment
  const monthlyData = useMemo(() => {
    const data = [];
    const r = interestRate / 12 / 100;
    let balance = amount;
    let cumInterest = 0;
    let cumPrincipal = 0;

    data.push({
      period: 0,
      label: lang === "hi" ? "प्रारंभ" : lang === "es" ? "Inicio" : "Start",
      shortLabel: "0",
      balance: Math.round(balance),
      principalPaid: 0,
      interestPaid: 0,
      totalPayment: 0,
      cumInterest: 0,
      cumPrincipal: 0
    });

    let month = 1;
    const baseEMI = monthlyEMI;

    while (balance > 0 && month <= 480) {
      const interest = balance * r;
      let totalPay = baseEMI + extraMonthlyPayment;
      let principal = totalPay - interest;

      if (principal > balance) {
        principal = balance;
        totalPay = principal + interest;
      }

      balance -= principal;
      if (balance < 0) balance = 0;

      cumInterest += interest;
      cumPrincipal += principal;

      data.push({
        period: month,
        label: `${lang === "hi" ? "महीना" : lang === "es" ? "Mes" : "Month"} ${month}`,
        shortLabel: `M${month}`,
        balance: Math.round(balance),
        principalPaid: Math.round(principal),
        interestPaid: Math.round(interest),
        totalPayment: Math.round(totalPay),
        cumInterest: Math.round(cumInterest),
        cumPrincipal: Math.round(cumPrincipal)
      });

      if (balance <= 0) break;
      month++;
    }

    return data;
  }, [amount, tenureMonths, interestRate, monthlyEMI, extraMonthlyPayment, lang]);

  // Aggregate into Yearly Schedule
  const yearlyData = useMemo(() => {
    const yearly = [];
    let currentYear = 1;
    let yearPrincipal = 0;
    let yearInterest = 0;
    let yearPayment = 0;

    const months = monthlyData.filter((d) => d.period > 0);

    months.forEach((m, idx) => {
      yearPrincipal += m.principalPaid;
      yearInterest += m.interestPaid;
      yearPayment += m.totalPayment;

      const isYearEnd = (idx + 1) % 12 === 0 || idx === months.length - 1;
      if (isYearEnd) {
        yearly.push({
          period: currentYear,
          label: `${lang === "hi" ? "वर्ष" : lang === "es" ? "Año" : "Year"} ${currentYear}`,
          shortLabel: `Y${currentYear}`,
          balance: m.balance,
          principalPaid: Math.round(yearPrincipal),
          interestPaid: Math.round(yearInterest),
          totalPayment: Math.round(yearPayment),
          cumInterest: m.cumInterest,
          cumPrincipal: m.cumPrincipal
        });
        currentYear++;
        yearPrincipal = 0;
        yearInterest = 0;
        yearPayment = 0;
      }
    });

    return yearly;
  }, [monthlyData, lang]);

  // Total Interest & Total Payable without extra payments
  const totalInterestStandard = useMemo(() => {
    return Math.max(0, monthlyEMI * tenureMonths - amount);
  }, [monthlyEMI, tenureMonths, amount]);

  const totalPayableStandard = amount + totalInterestStandard;

  // Actual totals with extra payments
  const actualPayoffMonths = monthlyData.length - 1;
  const actualTotalInterest = monthlyData[monthlyData.length - 1]?.cumInterest || 0;
  const actualTotalPayable = amount + actualTotalInterest;

  // Impact of Prepayments
  const monthsSaved = Math.max(0, tenureMonths - actualPayoffMonths);
  const interestSaved = Math.max(0, totalInterestStandard - actualTotalInterest);

  const activeSchedule = scheduleType === "monthly" ? monthlyData : yearlyData;

  // Pie Chart Data
  const pieData = [
    { name: lang === "hi" ? "मूलधन" : lang === "es" ? "Capital" : "Principal", value: amount, color: "#10b981" },
    { name: lang === "hi" ? "ब्याज" : lang === "es" ? "Interés" : "Interest", value: actualTotalInterest, color: "#3b82f6" }
  ];

  // Filtered Table Data
  const tableRows = useMemo(() => {
    const raw = scheduleType === "monthly" ? monthlyData.filter((d) => d.period > 0) : yearlyData;
    if (!tableSearch.trim()) return raw;
    const query = tableSearch.toLowerCase();
    return raw.filter(
      (r) =>
        r.label.toLowerCase().includes(query) ||
        r.period.toString().includes(query) ||
        r.balance.toString().includes(query)
    );
  }, [scheduleType, monthlyData, yearlyData, tableSearch]);

  const displayedRows = showAllTableRows ? tableRows : tableRows.slice(0, 12);

  // Preset quick selection options
  const amountPresets = lang === "hi"
    ? [50000, 100000, 250000, 500000, 1000000]
    : [10000, 25000, 50000, 100000, 250000];

  const tenurePresets = [
    { label: "6 Mo", months: 6 },
    { label: "12 Mo", months: 12 },
    { label: "24 Mo", months: 24 },
    { label: "36 Mo", months: 36 },
    { label: "60 Mo", months: 60 }
  ];

  const productRatePresets = [
    { label: "Personal Loan (11.5%)", rate: 11.5 },
    { label: "Home Loan (8.25%)", rate: 8.25 },
    { label: "Auto Loan (7.5%)", rate: 7.5 },
    { label: "Business Loan (12.0%)", rate: 12.0 }
  ];

  // CSV Export
  const handleExportCSV = () => {
    const headers = [
      "Period",
      "Label",
      "Total EMI Payment",
      "Principal Paid",
      "Interest Paid",
      "Remaining Balance",
      "Cumulative Interest",
      "Cumulative Principal"
    ];

    const rows = monthlyData.map((r) => [
      r.period,
      `"${r.label}"`,
      r.totalPayment,
      r.principalPaid,
      r.interestPaid,
      r.balance,
      r.cumInterest,
      r.cumPrincipal
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Aqenix_Amortization_Schedule_${amount}_${tenureMonths}m_${interestRate}pct.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-[32px] p-5 sm:p-8 shadow-2xl space-y-8 text-slate-100">
      
      {/* Title & Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 text-emerald-400 rounded-2xl border border-emerald-500/30 shadow-inner">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Interactive EMI & Repayment Cockpit
              </h3>
              <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
                Real-Time AI Math
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Customize loan parameters, simulate extra prepayments, and analyze full amortization schedules
            </p>
          </div>
        </div>

        {/* Action Button to apply config */}
        {onApplyWithConfig && (
          <button
            id="apply-emi-config-btn"
            onClick={() => onApplyWithConfig(amount, tenureMonths, interestRate)}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 hover:from-emerald-400 hover:to-blue-500 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/30"
          >
            <Sparkles className="w-4 h-4 text-emerald-200" />
            <span>Apply With This Configuration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Main Grid Layout: Left Controls + Right Amortization Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Input Sliders & Controls (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 bg-slate-950/70 p-5 sm:p-6 rounded-3xl border border-slate-850 shadow-inner">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/60">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>Loan Parameters</span>
            </h4>
            <button
              onClick={() => {
                setAmount(initialAmount);
                setTenureMonths(initialTenure);
                setInterestRate(initialRate);
                setExtraMonthlyPayment(0);
              }}
              className="text-[10px] font-bold text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition-colors"
              title="Reset parameters"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* 1. Principal Amount Input & Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="emi-principal-input" className="text-xs font-bold text-slate-300">
                Loan Amount (Principal)
              </label>
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1 text-emerald-400 font-extrabold text-sm focus-within:ring-2 focus-within:ring-emerald-500">
                <span className="text-xs text-slate-400">{lang === "hi" ? "₹" : "$"}</span>
                <input
                  id="emi-principal-input"
                  type="number"
                  min={1000}
                  max={2000000}
                  step={1000}
                  value={amount}
                  onChange={(e) => setAmount(Math.max(1000, Number(e.target.value) || 0))}
                  className="w-24 bg-transparent outline-none text-right font-black text-emerald-400"
                />
              </div>
            </div>

            <input
              id="emi-principal-slider"
              type="range"
              min={5000}
              max={1000000}
              step={5000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />

            {/* Quick Amount Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {amountPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-all border ${
                    amount === preset
                      ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm"
                      : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {formatCurrency(preset)}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Loan Tenure Input & Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <label htmlFor="emi-tenure-input" className="text-xs font-bold text-slate-300">
                  Loan Tenure
                </label>
                <div className="p-0.5 bg-slate-900 rounded-lg border border-slate-800 flex text-[9px] font-extrabold">
                  <button
                    type="button"
                    onClick={() => setTenureUnit("months")}
                    className={`px-2 py-0.5 rounded-md transition-colors ${
                      tenureUnit === "months" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Months
                  </button>
                  <button
                    type="button"
                    onClick={() => setTenureUnit("years")}
                    className={`px-2 py-0.5 rounded-md transition-colors ${
                      tenureUnit === "years" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Years
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1 text-blue-400 font-extrabold text-sm">
                <input
                  id="emi-tenure-input"
                  type="number"
                  min={1}
                  max={30}
                  value={displayTenure}
                  onChange={(e) => handleTenureChange(Number(e.target.value) || 1)}
                  className="w-14 bg-transparent outline-none text-right font-black text-blue-400"
                />
                <span className="text-xs text-slate-400 font-normal">
                  {tenureUnit === "years" ? "Yrs" : "Mos"}
                </span>
              </div>
            </div>

            <input
              id="emi-tenure-slider"
              type="range"
              min={3}
              max={240}
              step={3}
              value={tenureMonths}
              onChange={(e) => setTenureMonths(Number(e.target.value))}
              className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />

            {/* Quick Tenure Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {tenurePresets.map((preset) => (
                <button
                  key={preset.months}
                  onClick={() => setTenureMonths(preset.months)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-all border ${
                    tenureMonths === preset.months
                      ? "bg-blue-600 text-white border-blue-500 shadow-sm"
                      : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Interest Rate Input & Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="emi-rate-input" className="text-xs font-bold text-slate-300">
                Interest Rate (% p.a.)
              </label>
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1 text-amber-400 font-extrabold text-sm">
                <input
                  id="emi-rate-input"
                  type="number"
                  min={1}
                  max={36}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(0.1, Number(e.target.value) || 0))}
                  className="w-14 bg-transparent outline-none text-right font-black text-amber-400"
                />
                <span className="text-xs text-amber-400">%</span>
              </div>
            </div>

            <input
              id="emi-rate-slider"
              type="range"
              min={3}
              max={28}
              step={0.25}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />

            {/* Product Rate Presets */}
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {productRatePresets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setInterestRate(preset.rate)}
                  className={`px-2 py-1.5 rounded-xl text-[9px] font-bold truncate transition-all text-left border ${
                    interestRate === preset.rate
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/50"
                      : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Calculated Output Cards inside Left Column */}
          <div className="pt-4 border-t border-slate-800/80 space-y-3">
            <div className="p-4 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-indigo-500/10 rounded-2xl border border-slate-800">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Monthly EMI Payment
                </span>
                <span className="text-xs text-emerald-400 font-bold">
                  {tenureMonths} Months
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-white mt-1 tracking-tight">
                <AnimatedCounter
                  value={monthlyEMI + extraMonthlyPayment}
                  formatter={(v) => formatCurrency(v)}
                />
                <span className="text-xs text-slate-400 font-normal"> /mo</span>
              </p>

              {extraMonthlyPayment > 0 && (
                <p className="text-[10px] font-bold text-emerald-400 mt-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Includes +{formatCurrency(extraMonthlyPayment)} extra principal
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                  Total Interest
                </span>
                <span className="text-sm sm:text-base font-extrabold text-blue-400 mt-0.5 block">
                  {formatCurrency(extraMonthlyPayment > 0 ? actualTotalInterest : totalInterestStandard)}
                </span>
              </div>

              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                  Total Amount Payable
                </span>
                <span className="text-sm sm:text-base font-extrabold text-indigo-300 mt-0.5 block">
                  {formatCurrency(extraMonthlyPayment > 0 ? actualTotalPayable : totalPayableStandard)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Charts & Amortization Analytics (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Chart Header & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-950/70 rounded-2xl border border-slate-850">
            
            {/* View Mode Switcher */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 mr-1">
                Chart:
              </span>
              <button
                type="button"
                onClick={() => setChartMode("balance")}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  chartMode === "balance"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                <TrendingDown className="w-3.5 h-3.5" />
                <span>Balance Curve</span>
              </button>

              <button
                type="button"
                onClick={() => setChartMode("breakdown")}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  chartMode === "breakdown"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Breakdown</span>
              </button>

              <button
                type="button"
                onClick={() => setChartMode("pie")}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  chartMode === "pie"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                <PieIcon className="w-3.5 h-3.5" />
                <span>Ratio</span>
              </button>
            </div>

            {/* Schedule Toggle: Monthly vs Yearly */}
            <div className="p-1 bg-slate-900 rounded-xl border border-slate-800 flex items-center text-xs font-extrabold self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setScheduleType("monthly")}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  scheduleType === "monthly" ? "bg-slate-800 text-emerald-400" : "text-slate-400 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setScheduleType("yearly")}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  scheduleType === "yearly" ? "bg-slate-800 text-emerald-400" : "text-slate-400 hover:text-white"
                }`}
              >
                Yearly
              </button>
            </div>
          </div>

          {/* Active Chart Canvas Container */}
          <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-850 shadow-inner">
            
            {/* 1. Remaining Balance Area Chart */}
            {chartMode === "balance" && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-400 font-bold px-1">
                  <span>Loan Amortization Balance Trend</span>
                  <span className="text-emerald-400">{activeSchedule.length - 1} Periods</span>
                </div>
                <div className="h-64 sm:h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activeSchedule} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="emiBalanceGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.08)" />
                      <XAxis
                        dataKey="shortLabel"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "rgba(148, 163, 184, 0.7)", fontSize: 10, fontWeight: "bold" }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(val) => `${Math.round(val / 1000)}k`}
                        tick={{ fill: "rgba(148, 163, 184, 0.7)", fontSize: 10, fontWeight: "bold" }}
                      />
                      <Tooltip
                        formatter={(value: any) => [formatCurrency(Number(value)), "Remaining Balance"]}
                        contentStyle={{
                          backgroundColor: "rgba(15, 23, 42, 0.95)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          borderRadius: "14px",
                          color: "#fff",
                          fontSize: "11px",
                          fontWeight: "bold"
                        }}
                        labelStyle={{ color: "#38bdf8", fontWeight: "extrabold", marginBottom: "4px" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="balance"
                        stroke="#10b981"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#emiBalanceGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* 2. Principal vs Interest Stacked Bar Chart */}
            {chartMode === "breakdown" && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-400 font-bold px-1">
                  <span>Principal Paid (Green) vs Interest Paid (Blue)</span>
                  <span className="text-blue-400">{activeSchedule.length - 1} Periods</span>
                </div>
                <div className="h-64 sm:h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={activeSchedule.filter((d) => d.period > 0)}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.08)" />
                      <XAxis
                        dataKey="shortLabel"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "rgba(148, 163, 184, 0.7)", fontSize: 10, fontWeight: "bold" }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(val) => `${Math.round(val / 1000)}k`}
                        tick={{ fill: "rgba(148, 163, 184, 0.7)", fontSize: 10, fontWeight: "bold" }}
                      />
                      <Tooltip
                        formatter={(value: any, name: any) => [
                          formatCurrency(Number(value)),
                          name === "principalPaid" ? "Principal Paid" : "Interest Paid"
                        ]}
                        contentStyle={{
                          backgroundColor: "rgba(15, 23, 42, 0.95)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          borderRadius: "14px",
                          color: "#fff",
                          fontSize: "11px",
                          fontWeight: "bold"
                        }}
                      />
                      <Legend
                        formatter={(value) =>
                          value === "principalPaid" ? (
                            <span className="text-xs font-bold text-emerald-400">Principal</span>
                          ) : (
                            <span className="text-xs font-bold text-blue-400">Interest</span>
                          )
                        }
                      />
                      <Bar dataKey="principalPaid" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="interestPaid" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* 3. Payment Ratio Donut Pie Chart */}
            {chartMode === "pie" && (
              <div className="h-64 sm:h-72 w-full flex flex-col sm:flex-row items-center justify-around gap-6">
                <div className="h-56 w-56 relative flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={90}
                        paddingAngle={6}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: any) => [formatCurrency(Number(value)), ""]}
                        contentStyle={{
                          backgroundColor: "rgba(15, 23, 42, 0.95)",
                          borderRadius: "12px",
                          color: "#fff",
                          fontSize: "11px",
                          fontWeight: "bold"
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                      Total Repay
                    </span>
                    <span className="text-base font-black text-white mt-1">
                      {formatCurrency(actualTotalPayable)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 w-full sm:w-auto">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] font-extrabold uppercase text-slate-400">
                        Principal Loan
                      </p>
                      <p className="text-sm font-black text-white">
                        {formatCurrency(amount)} ({((amount / actualTotalPayable) * 100).toFixed(1)}%)
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-blue-500 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] font-extrabold uppercase text-slate-400">
                        Total Interest Cost
                      </p>
                      <p className="text-sm font-black text-white">
                        {formatCurrency(actualTotalInterest)} (
                        {((actualTotalInterest / actualTotalPayable) * 100).toFixed(1)}%)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI-Driven EMI & Prepayment Insights Banner */}
          <AIEmiSavingsInsightsBanner
            loanAmount={amount}
            loanTenure={tenureMonths}
            interestRate={interestRate}
            activeScenarioName="Calculator Configuration"
            onApplyPrepayment={(extra) => setExtraMonthlyPayment(extra)}
            onApplyTenure={(newTenure) => setTenureMonths(newTenure)}
            lang={lang}
          />

          {/* Pre-Payment & Prepay Simulator Module */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-emerald-950/40 border border-blue-800/50 rounded-2xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-600 text-white rounded-xl shadow-sm">
                  <Zap className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h5 className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-1.5">
                    Extra Principal Pre-Payment Simulator
                  </h5>
                  <p className="text-[10px] text-slate-400">
                    See how adding extra monthly principal reduces tenure and saves total interest
                  </p>
                </div>
              </div>

              {extraMonthlyPayment > 0 && (
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-full text-[10px] font-extrabold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    Saved {monthsSaved} Months
                  </span>
                  <span className="px-2.5 py-1 bg-blue-500/20 border border-blue-500/40 text-blue-300 rounded-full text-[10px] font-extrabold">
                    Saved {formatCurrency(interestSaved)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap pt-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Extra Monthly:
              </span>
              {[0, 50, 100, 250, 500, 1000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setExtraMonthlyPayment(preset)}
                  className={`px-3 py-1 rounded-xl text-xs font-extrabold border transition-all ${
                    extraMonthlyPayment === preset
                      ? "bg-blue-600 text-white border-blue-500 shadow-md scale-105"
                      : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  {preset === 0 ? "+$0" : `+${formatCurrency(preset)}`}
                </button>
              ))}
            </div>
          </div>

          {/* Amortization Table Accordion */}
          <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950/60">
            <button
              type="button"
              onClick={() => setShowTable(!showTable)}
              className="w-full p-4 flex items-center justify-between text-left font-extrabold text-white hover:bg-slate-900/60 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-blue-500/20 text-blue-400 rounded-lg">
                  <TableIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs sm:text-sm">Complete Amortization Schedule Table</span>
                  <span className="block text-[10px] text-slate-400 font-normal mt-0.5">
                    View payment breakdown by {scheduleType}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-400 font-bold">
                <span>{showTable ? "Hide Schedule" : "Show Schedule"}</span>
                {showTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>

            {showTable && (
              <div className="p-4 border-t border-slate-800 space-y-3.5 bg-slate-950">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={tableSearch}
                      onChange={(e) => setTableSearch(e.target.value)}
                      placeholder="Search month or period..."
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <span className="text-[10px] text-slate-400 font-bold">
                      Showing {displayedRows.length} of {tableRows.length} periods
                    </span>

                    <button
                      type="button"
                      onClick={handleExportCSV}
                      className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-400 font-extrabold uppercase text-[9px] tracking-wider border-b border-slate-800">
                      <tr>
                        <th className="px-3.5 py-2.5">Period</th>
                        <th className="px-3.5 py-2.5">Total Payment</th>
                        <th className="px-3.5 py-2.5 text-emerald-400">Principal Paid</th>
                        <th className="px-3.5 py-2.5 text-blue-400">Interest Paid</th>
                        <th className="px-3.5 py-2.5 text-right">Remaining Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-medium text-slate-300">
                      {displayedRows.length > 0 ? (
                        displayedRows.map((row) => (
                          <tr key={row.period} className="hover:bg-slate-900/60 transition-colors">
                            <td className="px-3.5 py-2 font-bold text-white">{row.label}</td>
                            <td className="px-3.5 py-2 font-bold">{formatCurrency(row.totalPayment)}</td>
                            <td className="px-3.5 py-2 font-bold text-emerald-400">
                              {formatCurrency(row.principalPaid)}
                            </td>
                            <td className="px-3.5 py-2 font-bold text-blue-400">
                              {formatCurrency(row.interestPaid)}
                            </td>
                            <td className="px-3.5 py-2 font-black text-right text-white">
                              {formatCurrency(row.balance)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="text-center py-6 text-slate-500 italic">
                            No matching periods found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {tableRows.length > 12 && (
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAllTableRows(!showAllTableRows)}
                      className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-extrabold transition-colors border border-slate-800"
                    >
                      {showAllTableRows ? "Show Top 12 Rows" : `Show All ${tableRows.length} Rows`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
