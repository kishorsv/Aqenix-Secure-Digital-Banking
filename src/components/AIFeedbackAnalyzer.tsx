import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";
import {
  PieChart,
  TrendingUp,
  MessageSquare,
  ThumbsUp,
  Clock,
  Sparkles,
  BarChart3,
  Award,
  CheckCircle2,
  Users
} from "lucide-react";

export default function AIFeedbackAnalyzer() {
  const csatScore = 4.85; // Out of 5.0
  const totalReviews = 1420;
  const positiveSentimentPct = 94.2;

  const topRequestedFeatures = [
    { title: "UPI Auto-Debit Repayments", votes: 482, status: "Planned for Q3", color: "#3b82f6" },
    { title: "Joint Loan Applications (Co-borrower)", votes: 310, status: "Under Review", color: "#8b5cf6" },
    { title: "Custom Monthly Repayment Date", votes: 265, status: "In Development", color: "#10b981" },
    { title: "Instant Loan Top-Up via WhatsApp", votes: 198, status: "Planned for Q4", color: "#f59e0b" }
  ];

  const sentimentData = [
    { month: "Jan", positive: 88, neutral: 8, negative: 4 },
    { month: "Feb", positive: 91, neutral: 6, negative: 3 },
    { month: "Mar", positive: 92, neutral: 6, negative: 2 },
    { month: "Apr", positive: 94, neutral: 4, negative: 2 },
    { month: "May", positive: 95, neutral: 4, negative: 1 }
  ];

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-950 via-slate-900 to-purple-950 border border-blue-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/40 shadow-lg">
            <BarChart3 className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                AI Feedback Analyzer & Sentiment Intelligence
              </h2>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-black uppercase tracking-widest">
                Real-Time NLP
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Natural language synthesis converts feedback logs into actionable feature priorities & CSAT benchmarks
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">Customer CSAT Score</span>
          <p className="text-3xl font-black text-amber-400">{csatScore} / 5.0</p>
          <span className="text-[11px] text-emerald-400 font-bold block">Based on {totalReviews} reviews</span>
        </div>

        <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">Positive Sentiment</span>
          <p className="text-3xl font-black text-emerald-400">{positiveSentimentPct}%</p>
          <span className="text-[11px] text-slate-400 block">+2.4% increase this month</span>
        </div>

        <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">AI Response Speed</span>
          <p className="text-3xl font-black text-blue-400">&lt; 1.2 Secs</p>
          <span className="text-[11px] text-slate-400 block">Instant solution resolution</span>
        </div>

        <div className="p-5 bg-slate-950/80 rounded-3xl border border-slate-800 space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">Human Live Chat Wait</span>
          <p className="text-3xl font-black text-purple-400">1m 45s</p>
          <span className="text-[11px] text-emerald-400 font-bold block">99.1% First Contact Resolution</span>
        </div>

      </div>

      {/* Top Requested Features & Sentiment Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Ranked Feature Roadmap (6 Cols) */}
        <div className="lg:col-span-6 p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Most Requested Features (Ranked by Community Votes)</span>
          </h3>

          <div className="space-y-3">
            {topRequestedFeatures.map((f, idx) => (
              <div key={f.title} className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold text-white flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 text-[10px] flex items-center justify-center font-black">
                      #{idx + 1}
                    </span>
                    {f.title}
                  </span>
                  <span className="text-xs font-black text-amber-400">{f.votes} Votes</span>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>Status: <strong className="text-blue-300">{f.status}</strong></span>
                  <div className="w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(f.votes / 500) * 100}%`, backgroundColor: f.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sentiment Trend Chart (6 Cols) */}
        <div className="lg:col-span-6 p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>Monthly User Sentiment %</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentimentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "1px solid #334155" }} />
                <Bar dataKey="positive" name="Positive %" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="neutral" name="Neutral %" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="negative" name="Negative %" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
