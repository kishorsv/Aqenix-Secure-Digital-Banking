import React, { useState } from "react";
import {
  Mic,
  MicOff,
  Wallet,
  Users,
  Store,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  Globe,
  Grid,
  CreditCard,
  Building2,
  DollarSign
} from "lucide-react";

export default function FutureModulesSuite({ lang = "en" }: { lang?: string }) {
  const [activeTab, setActiveTab] = useState<"wallet" | "voice" | "family" | "merchant" | "challenges">("wallet");
  
  // Voice Banking Simulator State
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>("");
  const [voiceResponse, setVoiceResponse] = useState<string | null>(null);

  // Digital Identity Credentials State
  const [credentials, setCredentials] = useState([
    { id: "VC1", title: "Verifiable National ID Credential", issuer: "Govt Identity Authority", verifiedDate: "July 2026", status: "Zero-Knowledge Active" },
    { id: "VC2", title: "Credit Bureau Score Verification Proof", issuer: "CIBIL / Experian Registry", verifiedDate: "July 2026", status: "Zero-Knowledge Active" },
    { id: "VC3", title: "Verified Employer Income Proof (Q2)", issuer: "Acme Corp HR Portal", verifiedDate: "June 2026", status: "Zero-Knowledge Active" }
  ]);

  // Family Finance Workspace State
  const [familyMembers, setFamilyMembers] = useState([
    { name: "Alex (Spouse)", role: "Co-Owner", monthlyAllowance: "$1,800", spent: "$1,120" },
    { name: "Sam (Child)", role: "Dependant", monthlyAllowance: "$250", spent: "$140" }
  ]);

  // Challenges State
  const [challenges, setChallenges] = useState([
    { id: "CH1", title: "52-Week Savings Ramp", goal: "Save $1,378 in 52 Weeks", progress: 68, badge: "Master Saver" },
    { id: "CH2", title: "Weekend No-Spend Challenge", goal: "0 non-essential spending Sat-Sun", progress: 100, badge: "Zen Wallet" },
    { id: "CH3", title: "Coffee & Dining Out Cutback", goal: "Reduce dining out by 30%", progress: 45, badge: "Smart Diner" }
  ]);

  const handleVoiceCommand = (cmd: string) => {
    setIsListening(true);
    setVoiceTranscript(cmd);
    setVoiceResponse("Processing voice request with Gemini AI...");

    setTimeout(() => {
      setIsListening(false);
      if (cmd.toLowerCase().includes("balance")) {
        setVoiceResponse("Your total liquid balance across checking and savings is $24,850.00.");
      } else if (cmd.toLowerCase().includes("emi")) {
        setVoiceResponse("Your next EMI of $420.00 for Personal Loan #LN-9042 is due in 8 days.");
      } else {
        setVoiceResponse(`Understood: "${cmd}". Your request has been processed securely.`);
      }
    }, 2000);
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 z-10">
          <div className="p-4 bg-purple-500/20 text-purple-400 rounded-2xl border border-purple-500/40 shadow-lg">
            <Sparkles className="w-8 h-8 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Future Financial Ecosystem & Enterprise Suite
              </h2>
              <span className="px-3 py-1 bg-purple-400/20 text-purple-300 border border-purple-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                Next-Gen Modules
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Explore Digital Identity Wallets, AI Voice Banking, Family Finance Workspaces, & Merchant Portals.
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto z-10">
          {[
            { id: "wallet", label: "Identity Wallet", icon: Wallet },
            { id: "voice", label: "AI Voice Banking", icon: Mic },
            { id: "family", label: "Family Workspace", icon: Users },
            { id: "merchant", label: "Merchant Portal", icon: Store },
            { id: "challenges", label: "Challenges", icon: Award }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeTab === item.id
                    ? "bg-purple-600 text-white shadow-md font-extrabold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MODULE 1: DIGITAL IDENTITY WALLET */}
      {activeTab === "wallet" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Wallet className="w-5 h-5 text-purple-400" />
                <span>Zero-Knowledge Digital Identity Wallet</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Cryptographically signed credentials stored in device Secure Enclave for instant 1-click KYC reuse.
              </p>
            </div>
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold">
              ZK-Proof Verified
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {credentials.map((cred) => (
              <div
                key={cred.id}
                className="p-5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-3 relative overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-black text-white">{cred.title}</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Issuer: {cred.issuer}</span>
                </div>

                <div className="pt-2 border-t border-slate-850 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Issued: {cred.verifiedDate}</span>
                  <Lock className="w-3 h-3 text-slate-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 2: AI VOICE BANKING */}
      {activeTab === "voice" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6 text-center">
          <div className="max-w-md mx-auto space-y-3">
            <h3 className="text-lg font-black text-white flex items-center justify-center gap-2">
              <Mic className="w-5 h-5 text-amber-400 animate-pulse" />
              <span>AI Voice Banking Assistant</span>
            </h3>
            <p className="text-xs text-slate-400">
              Speak naturally to check balances, upcoming EMI due dates, or loan repayment statuses.
            </p>

            <div className="py-6">
              <button
                onClick={() => handleVoiceCommand("Check my total balance and upcoming EMI")}
                className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center shadow-2xl transition-transform cursor-pointer ${
                  isListening
                    ? "bg-amber-400 text-slate-950 animate-ping"
                    : "bg-gradient-to-tr from-amber-400 to-yellow-500 text-slate-950 hover:scale-105"
                }`}
              >
                <Mic className="w-10 h-10 stroke-[2.5px]" />
              </button>
            </div>

            {voiceTranscript && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono">
                "<strong>{voiceTranscript}</strong>"
              </div>
            )}

            {voiceResponse && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-amber-200 rounded-2xl text-xs font-bold leading-relaxed">
                🤖 AI Speech Engine: {voiceResponse}
              </div>
            )}

            <div className="pt-2 flex flex-wrap justify-center gap-2 text-[11px]">
              <button
                onClick={() => handleVoiceCommand("What is my next EMI due date?")}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 hover:text-white"
              >
                "What is my next EMI due date?"
              </button>
              <button
                onClick={() => handleVoiceCommand("Check my total available liquid balance")}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 hover:text-white"
              >
                "Check total balance"
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 3: FAMILY FINANCE WORKSPACE */}
      {activeTab === "family" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-400" />
                <span>Family Finance Workspace</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Manage shared household budgets, allowance controls, and co-borrower loan accounts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {familyMembers.map((mem, idx) => (
              <div key={idx} className="p-5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-black text-white text-sm">{mem.name}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                    {mem.role}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2 bg-slate-900 rounded-xl border border-slate-850">
                    <span className="text-[10px] text-slate-400 font-bold block">Monthly Allowance:</span>
                    <span className="font-black text-white">{mem.monthlyAllowance}</span>
                  </div>
                  <div className="p-2 bg-slate-900 rounded-xl border border-slate-850">
                    <span className="text-[10px] text-slate-400 font-bold block">Spent This Month:</span>
                    <span className="font-black text-emerald-400">{mem.spent}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 4: MERCHANT PORTAL & BUSINESS FINANCE */}
      {activeTab === "merchant" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Store className="w-5 h-5 text-emerald-400" />
                <span>Merchant & Business Finance Suite</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Commercial line of credit, invoice discounting, and point-of-sale settlement monitoring.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Active Working Capital Credit:</span>
              <span className="text-xl font-black text-emerald-400">$250,000.00</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">POS Daily Settlements:</span>
              <span className="text-xl font-black text-blue-400">$18,420.00</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Pending Invoices Discounted:</span>
              <span className="text-xl font-black text-amber-400">$45,000.00</span>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 5: SMART BUDGET CHALLENGES */}
      {activeTab === "challenges" && (
        <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span>Gamified Smart Budget Challenges</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Join financial wellness challenges, earn cashback rewards, and level up your financial score.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {challenges.map((c) => (
              <div key={c.id} className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-black text-white">{c.title}</h4>
                  <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                    Badge: {c.badge}
                  </span>
                </div>

                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>{c.goal}</span>
                  <span className="font-bold text-white">{c.progress}% Completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
