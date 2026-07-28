import React, { useState } from "react";
import {
  Wallet,
  TrendingUp,
  ShieldCheck,
  CreditCard,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  RefreshCw,
  PieChart as PieIcon,
  Activity,
  Layers,
  Award
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from "recharts";

interface LiveDashboardProps {
  onApplyClick?: () => void;
}

export default function LiveDashboard({ onApplyClick }: LiveDashboardProps) {
  const [currency, setCurrency] = useState<"USD" | "EUR" | "INR">("USD");
  const [chartType, setChartType] = useState<"area" | "bar">("area");
  const [timeframe, setTimeframe] = useState<"6M" | "1Y">("6M");

  // Currency multiplier
  const mult = currency === "EUR" ? 0.92 : currency === "INR" ? 83.5 : 1;
  const currSymbol = currency === "EUR" ? "€" : currency === "INR" ? "₹" : "$";

  const formatAmount = (num: number) => {
    const val = num * mult;
    return `${currSymbol}${val.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  };

  const chartData = [
    { month: "Jan", income: 12500, expense: 4200, savings: 8300 },
    { month: "Feb", income: 14200, expense: 4800, savings: 9400 },
    { month: "Mar", income: 15800, expense: 5100, savings: 10700 },
    { month: "Apr", income: 16500, expense: 4900, savings: 11600 },
    { month: "May", income: 18200, expense: 5300, savings: 12900 },
    { month: "Jun", income: 21000, expense: 5800, savings: 15200 }
  ];

  return (
    <section id="dashboard" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-500/10 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest mb-3">
              <Activity className="w-3.5 h-3.5 text-amber-400" />
              <span>Real-Time FinTech Cockpit</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Live AI <span className="text-gradient-blue">Financial Dashboard</span>
            </h2>
          </div>

          {/* Controls: Multi-Currency & Chart Type */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-zinc-900 border border-white/10 p-1 rounded-xl flex items-center gap-1 text-xs font-bold">
              <button
                onClick={() => setCurrency("USD")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  currency === "USD" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                USD ($)
              </button>
              <button
                onClick={() => setCurrency("EUR")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  currency === "EUR" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                EUR (€)
              </button>
              <button
                onClick={() => setCurrency("INR")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  currency === "INR" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                INR (₹)
              </button>
            </div>

            <div className="bg-zinc-900 border border-white/10 p-1 rounded-xl flex items-center gap-1 text-xs font-bold">
              <button
                onClick={() => setChartType("area")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  chartType === "area" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-400 hover:text-white"
                }`}
              >
                Growth
              </button>
              <button
                onClick={() => setChartType("bar")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  chartType === "bar" ? "bg-amber-500 text-slate-950 font-black" : "text-slate-400 hover:text-white"
                }`}
              >
                Bars
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Shell Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Column 1: Financial Health & Credit Score Dial (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Credit Score Card */}
            <div className="bg-[#18181B] border border-white/10 rounded-3xl p-6 relative overflow-hidden shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" /> AI Credit Score
                </span>
                <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[10px] font-black uppercase">
                  Excellent
                </span>
              </div>

              {/* Gauge Gauge Dial Graphic */}
              <div className="relative py-4 flex flex-col items-center justify-center">
                <div className="w-40 h-40 rounded-full border-8 border-zinc-800 border-t-amber-400 border-r-blue-600 border-b-blue-500 flex flex-col items-center justify-center shadow-lg shadow-amber-400/10">
                  <span className="text-4xl font-black text-white tracking-tight">785</span>
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">/ 850 Max</span>
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs text-emerald-400 font-extrabold flex items-center justify-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Top 4% Nationwide
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed text-center font-medium">
                Your AI Credit Trajectory indicates high eligibility for prime-rate personal and business loans.
              </p>
            </div>

            {/* Wallet Balance Card */}
            <div className="bg-[#18181B] border border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-blue-400" /> Total Liquid Net Worth
                </span>
                <span className="text-xs text-emerald-400 font-extrabold flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +14.2%
                </span>
              </div>

              <div>
                <span className="text-3xl sm:text-4xl font-black text-white tracking-tight block">
                  {formatAmount(148250)}
                </span>
                <span className="text-xs text-slate-400 font-medium mt-1 block">
                  Vault Balance: {formatAmount(92100)} • Investment Yield: {formatAmount(56150)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-zinc-900 border border-white/5 rounded-2xl">
                  <span className="text-[10px] text-slate-400 block font-bold">Monthly Income</span>
                  <span className="text-sm font-extrabold text-white">{formatAmount(21000)}</span>
                </div>
                <div className="p-3 bg-zinc-900 border border-white/5 rounded-2xl">
                  <span className="text-[10px] text-slate-400 block font-bold">Monthly Expenses</span>
                  <span className="text-sm font-extrabold text-slate-300">{formatAmount(5800)}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: Recharts Financial Performance Chart (8 cols) */}
          <div className="lg:col-span-8 bg-[#18181B] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-white">Cashflow & Wealth Growth Analysis</h3>
                <p className="text-xs text-slate-400 font-medium">Visualizing income trajectories versus expense optimizations</p>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-blue-400 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Income
                </span>
                <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Savings
                </span>
              </div>
            </div>

            {/* Interactive Recharts Canvas */}
            <div className="h-64 sm:h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === "area" ? (
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.5} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD700" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#FFD700" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                    <XAxis dataKey="month" stroke="#71717A" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#71717A" tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181B",
                        borderColor: "rgba(255,255,255,0.1)",
                        borderRadius: "16px",
                        color: "#FFF",
                        fontSize: "12px"
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="income"
                      stroke="#2563EB"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorIncome)"
                    />
                    <Area
                      type="monotone"
                      dataKey="savings"
                      stroke="#FFD700"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorSavings)"
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                    <XAxis dataKey="month" stroke="#71717A" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#71717A" tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181B",
                        borderColor: "rgba(255,255,255,0.1)",
                        borderRadius: "16px",
                        color: "#FFF"
                      }}
                    />
                    <Bar dataKey="income" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expense" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="savings" fill="#FFD700" radius={[6, 6, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* AI Insights Ticker */}
            <div className="p-4 bg-zinc-900/90 border border-amber-400/30 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div>
                  <span className="font-extrabold text-amber-400 block">AI FinTech Real-Time Insight</span>
                  <span className="text-slate-300">You saved $2,300 more this month than projected. Consider expanding your yield vault.</span>
                </div>
              </div>

              <button
                onClick={onApplyClick}
                className="px-4 py-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-xl text-xs hover:scale-105 transition-transform flex-shrink-0 cursor-pointer"
              >
                Apply for Loan
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
