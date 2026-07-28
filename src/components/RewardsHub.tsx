import React, { useState } from "react";
import {
  Coins,
  Award,
  CheckCircle2,
  Gift,
  Zap,
  Sparkles,
  Users,
  ChevronRight,
  TrendingUp,
  Percent,
  Check
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

export default function RewardsHub({ lang = "en" }: { lang?: string }) {
  const [points, setPoints] = useState<number>(1450);
  const [dailyClaimed, setDailyClaimed] = useState<boolean>(false);
  const [redeemedCoupons, setRedeemedCoupons] = useState<string[]>([]);

  // Gamification Tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete Full Profile & Income Details", pts: 100, completed: true },
    { id: 2, title: "Verify Aadhaar & Digital KYC Documents", pts: 250, completed: true },
    { id: 3, title: "Set Up Auto-Debit for On-Time EMI Repayment", pts: 500, completed: true },
    { id: 4, title: "Complete 1 Financial Learning Center Quiz", pts: 150, completed: true },
    { id: 5, title: "Refer a Friend to Aqenix Loan Platform", pts: 1000, completed: false }
  ]);

  // Redeemable Rewards Marketplace
  const rewards = [
    { id: "R1", title: "0.5% Interest Rate Reduction Coupon", cost: 500, icon: Percent, desc: "Applies instantly to your next loan application or current active loan EMI." },
    { id: "R2", title: "100% Processing Fee Waiver", cost: 750, icon: Zap, desc: "Waives all loan processing and documentation charges." },
    { id: "R3", title: "$25 Cashback Credit to Bank Account", cost: 1000, icon: Coins, desc: "Direct cash reward deposited to your linked savings bank account." },
    { id: "R4", title: "Amazon / UPI Gift Voucher ($50)", cost: 1500, icon: Gift, desc: "Instant digital gift card code delivered via SMS & email." }
  ];

  const handleClaimDailyCheckIn = () => {
    if (!dailyClaimed) {
      setPoints(points + 25);
      setDailyClaimed(true);
    }
  };

  const handleRedeem = (r: typeof rewards[0]) => {
    if (points < r.cost) {
      alert("You need more points to redeem this reward!");
      return;
    }
    setPoints(points - r.cost);
    setRedeemedCoupons([...redeemedCoupons, r.id]);
    alert(`Successfully redeemed: ${r.title}! Your voucher code is AQX-${Math.floor(100000 + Math.random() * 900000)}.`);
  };

  // Determine Tier
  const tier = points >= 3000 ? "Platinum" : points >= 1500 ? "Gold" : points >= 500 ? "Silver" : "Bronze";

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-amber-950 via-slate-900 to-yellow-950 border border-amber-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/40 shadow-lg">
            <Coins className="w-8 h-8 text-amber-400 animate-spin" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Rewards & Engagement Perks
              </h2>
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                {tier} Member Tier
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Earn points for on-time repayments, KYC verification & referrals. Redeem for interest rate cuts!
            </p>
          </div>
        </div>

        {/* Points Counter Badge */}
        <div className="px-6 py-4 bg-slate-900/90 rounded-2xl border border-amber-500/40 text-right">
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest block">Available Reward Points</span>
          <span className="text-3xl font-black text-amber-400 flex items-center justify-end gap-1.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <AnimatedCounter value={points} />
          </span>
        </div>
      </div>

      {/* Grid: Daily Check-In & Earn Points Tasks (6 Cols) vs Redeem Marketplace (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Daily Check-In & Task List (6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Daily Streak Card */}
          <div className="p-6 bg-gradient-to-r from-amber-950/40 via-slate-950 to-amber-950/20 border border-amber-500/30 rounded-3xl flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Daily App Check-in Bonus</span>
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">Collect +25 points every day you open the app</p>
            </div>

            <button
              onClick={handleClaimDailyCheckIn}
              disabled={dailyClaimed}
              className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
                dailyClaimed
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 hover:from-amber-300 hover:to-yellow-400 cursor-pointer shadow-lg shadow-amber-500/20"
              }`}
            >
              {dailyClaimed ? "Claimed (+25)" : "Claim Today"}
            </button>
          </div>

          {/* Earn Points Task List */}
          <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
            <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Earn Points Task Checklist</span>
            </h3>

            <div className="space-y-3">
              {tasks.map((t) => (
                <div key={t.id} className="p-3.5 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-xl ${t.completed ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-500"}`}>
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">{t.title}</span>
                      <span className="text-[10px] text-amber-400 font-extrabold">+{t.pts} Reward Points</span>
                    </div>
                  </div>

                  {t.completed ? (
                    <span className="text-[10px] text-emerald-400 font-black uppercase">Completed</span>
                  ) : (
                    <button
                      onClick={() => {
                        setPoints(points + t.pts);
                        setTasks(tasks.map((tk) => tk.id === t.id ? { ...tk, completed: true } : tk));
                      }}
                      className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-[10px] rounded-lg hover:bg-amber-300 cursor-pointer"
                    >
                      Claim
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Redeemable Rewards Marketplace (6 Cols) */}
        <div className="lg:col-span-6 p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <Gift className="w-4 h-4 text-amber-400" />
            <span>Redeem Points for Perks & Rate Cuts</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rewards.map((r) => {
              const isRedeemed = redeemedCoupons.includes(r.id);
              const canAfford = points >= r.cost;

              return (
                <div key={r.id} className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <r.icon className="w-5 h-5 text-amber-400" />
                      <span className="text-xs font-black text-amber-400">{r.cost} Pts</span>
                    </div>
                    <h4 className="text-xs font-black text-white leading-snug">{r.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{r.desc}</p>
                  </div>

                  <button
                    onClick={() => handleRedeem(r)}
                    disabled={isRedeemed || !canAfford}
                    className={`w-full py-2 rounded-xl text-xs font-black transition-all ${
                      isRedeemed
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : canAfford
                        ? "bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 text-slate-950 cursor-pointer shadow-md"
                        : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {isRedeemed ? "Redeemed ✓" : canAfford ? "Redeem Reward" : "Insufficient Points"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
