import React, { useState } from "react";
import {
  Sparkles,
  TrendingUp,
  Target,
  RefreshCcw,
  ShieldCheck,
  Search,
  Users,
  Settings,
  Plus,
  Trash2,
  Download,
  Share2,
  Calendar,
  Zap,
  CheckCircle2,
  Lock,
  FileText,
  DollarSign,
  AlertTriangle,
  PieChart,
  Eye,
  Volume2,
  VolumeX,
  Sliders,
  Award
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

export default function PersonalFinanceManager({ lang = "en", currentUser }: { lang?: string; currentUser?: any }) {
  const [activeTab, setActiveTab] = useState<"briefing" | "goals" | "subscriptions" | "safe" | "family" | "accessibility">("briefing");

  // --- SMART GOALS STATE ---
  const [goals, setGoals] = useState([
    { id: "G1", title: "Emergency Savings Fund", target: 10000, current: 6800, category: "Emergency Fund", deadline: "Dec 2026", color: "from-blue-600 to-indigo-600" },
    { id: "G2", title: "Home Down Payment", target: 45000, current: 22500, category: "Buy a House", deadline: "June 2027", color: "from-amber-500 to-yellow-500" },
    { id: "G3", title: "Electric SUV Purchase", target: 28000, current: 14000, category: "Buy a Car", deadline: "Mar 2027", color: "from-emerald-500 to-teal-500" }
  ]);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState(5000);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle) return;
    const newG = {
      id: `G-${Math.floor(100 + Math.random() * 900)}`,
      title: newGoalTitle,
      target: Number(newGoalTarget),
      current: 0,
      category: "Personal Goal",
      deadline: "2027",
      color: "from-purple-600 to-pink-600"
    };
    setGoals([...goals, newG]);
    setNewGoalTitle("");
    alert("Smart Financial Goal Created!");
  };

  // --- SUBSCRIPTIONS STATE ---
  const [subscriptions, setSubscriptions] = useState([
    { id: "S1", name: "Netflix Premium 4K", cost: 22.99, cycle: "Monthly", renewalDate: "Aug 12, 2026", category: "Entertainment" },
    { id: "S2", name: "AWS Cloud Hosting", cost: 145.00, cycle: "Monthly", renewalDate: "Aug 05, 2026", category: "Infrastructure" },
    { id: "S3", name: "Spotify Family Plan", cost: 16.99, cycle: "Monthly", renewalDate: "Aug 20, 2026", category: "Music" },
    { id: "S4", name: "Gym & Wellness Club", cost: 65.00, cycle: "Monthly", renewalDate: "Aug 01, 2026", category: "Health" }
  ]);

  const totalMonthlySubscriptions = subscriptions.reduce((acc, curr) => acc + curr.cost, 0);

  // --- DIGITAL SAFE DOCUMENTS STATE ---
  const [vaultDocs, setVaultDocs] = useState([
    { id: "D1", title: "Aadhaar / National ID Card", type: "Identity Document", status: "256-Bit Encrypted", dateAdded: "July 2026" },
    { id: "D2", title: "PAN Card / Tax Identifier", type: "Tax Records", status: "256-Bit Encrypted", dateAdded: "July 2026" },
    { id: "D3", title: "Salary Slips (Q2 2026)", type: "Income Proof", status: "256-Bit Encrypted", dateAdded: "June 2026" }
  ]);

  // --- ACCESSIBILITY & PERSONALIZATION STATE ---
  const [highContrast, setHighContrast] = useState(false);
  const [voiceAssist, setVoiceAssist] = useState(true);
  const [fontSize, setFontSize] = useState<"Normal" | "Large" | "Extra Large">("Normal");

  return (
    <div className={`w-full space-y-8 text-slate-100 ${highContrast ? "bg-black p-4 rounded-3xl" : ""}`}>
      
      {/* Top Section Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 border border-indigo-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/40 shadow-lg">
            <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                AI Personal Financial Manager
              </h2>
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                Ultra Premium
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Autonomous money coach, smart goal tracker, subscription optimizer & encrypted digital safe
            </p>
          </div>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab("briefing")}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "briefing" ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            AI Briefing
          </button>
          <button
            onClick={() => setActiveTab("goals")}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "goals" ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            Smart Goals ({goals.length})
          </button>
          <button
            onClick={() => setActiveTab("subscriptions")}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "subscriptions" ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            Subscriptions
          </button>
          <button
            onClick={() => setActiveTab("safe")}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "safe" ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            Digital Safe
          </button>
          <button
            onClick={() => setActiveTab("accessibility")}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === "accessibility" ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            Accessibility
          </button>
        </div>
      </div>

      {/* --- TAB 1: AI DAILY BRIEFING --- */}
      {activeTab === "briefing" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-3">
              <span className="text-xs font-black uppercase text-amber-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>AI Daily Financial Briefing</span>
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                "Good morning! Your liquid cash reserves are <strong className="text-emerald-400">$24,500</strong>. You have 1 EMI payment ($11,400) coming up in 8 days. AI predicts you will save <strong>+$1,280</strong> this month."
              </p>
            </div>

            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-3">
              <span className="text-xs font-black uppercase text-blue-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                <span>Expense & Savings Prediction</span>
              </span>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Predicted Monthly Expense:</span>
                  <span className="font-bold text-white">$4,120</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Predicted Monthly Savings:</span>
                  <span className="font-bold text-emerald-400">$3,380</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-3">
              <span className="text-xs font-black uppercase text-purple-400 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-purple-400" />
                <span>Budget Optimization Tip</span>
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                "You spent 12% less on dining out this week compared to last month. Diverting $150 to your Emergency Fund goal will complete it 2 months early!"
              </p>
            </div>

          </div>
        </div>
      )}

      {/* --- TAB 2: SMART GOALS --- */}
      {activeTab === "goals" && (
        <div className="space-y-6">
          
          {/* Create Goal Form */}
          <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl">
            <h3 className="text-sm font-black uppercase text-white mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-amber-400" />
              <span>Create New Smart Goal</span>
            </h3>

            <form onSubmit={handleAddGoal} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder="Goal Name (e.g. Vacation to Europe)"
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-indigo-500"
              />
              <input
                type="number"
                required
                min={100}
                value={newGoalTarget}
                onChange={(e) => setNewGoalTarget(Number(e.target.value))}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-black rounded-xl text-xs transition-all cursor-pointer"
              >
                + Add Smart Goal
              </button>
            </form>
          </div>

          {/* Goal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {goals.map((g) => {
              const pct = Math.min(100, Math.round((g.current / g.target) * 100));

              return (
                <div key={g.id} className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="px-2.5 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-[10px] font-black uppercase">
                        {g.category}
                      </span>
                      <h4 className="text-base font-black text-white mt-1">{g.title}</h4>
                    </div>
                    <span className="text-xs font-black text-amber-400">{pct}%</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Saved: ${g.current.toLocaleString()}</span>
                      <span>Target: ${g.target.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${g.color} rounded-full transition-all duration-500`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500">
                    <span>Deadline: {g.deadline}</span>
                    <span className="text-emerald-400 font-bold">+100 Reward Points on completion</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* --- TAB 3: SUBSCRIPTIONS MANAGER --- */}
      {activeTab === "subscriptions" && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
                  <RefreshCcw className="w-4 h-4 text-indigo-400" />
                  <span>Auto-Detected Active Subscriptions</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Total Monthly Recurring Spend: <strong className="text-amber-400">${totalMonthlySubscriptions.toFixed(2)}/mo</strong>
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-800">
              {subscriptions.map((s) => (
                <div key={s.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white">{s.name}</h4>
                    <span className="text-[10px] text-slate-500">Renews on {s.renewalDate} ({s.category})</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black text-emerald-400">${s.cost.toFixed(2)} / mo</span>
                    <button
                      onClick={() => alert(`Cancel reminder set for ${s.name} before ${s.renewalDate}`)}
                      className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded-xl text-[10px] font-bold hover:bg-red-500/30 cursor-pointer"
                    >
                      Remind to Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 4: DIGITAL SAFE --- */}
      {activeTab === "safe" && (
        <div className="space-y-6">
          <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
            <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Encrypted Digital Safe & Document Storage</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {vaultDocs.map((d) => (
                <div key={d.id} className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <FileText className="w-5 h-5 text-indigo-400" />
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {d.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white">{d.title}</h4>
                    <span className="text-[10px] text-slate-500">{d.type}</span>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => alert(`Downloading encrypted file: ${d.title}`)}
                      className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 5: ACCESSIBILITY & CONTROLS --- */}
      {activeTab === "accessibility" && (
        <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>Accessibility & Display Controls</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 bg-slate-900 rounded-2xl border border-slate-800">
              <div>
                <span className="font-bold text-white block">High Contrast Mode</span>
                <span className="text-[11px] text-slate-400">Enhance visual readability with deep black canvas</span>
              </div>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${
                  highContrast ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"
                }`}
              >
                {highContrast ? "Enabled" : "Disabled"}
              </button>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-900 rounded-2xl border border-slate-800">
              <div>
                <span className="font-bold text-white block">AI Voice Assistant Feedback</span>
                <span className="text-[11px] text-slate-400">Spoken responses for financial briefings & advice</span>
              </div>
              <button
                onClick={() => setVoiceAssist(!voiceAssist)}
                className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${
                  voiceAssist ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                {voiceAssist ? "ON" : "OFF"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
