import React from "react";
import {
  Globe2,
  ShieldCheck,
  Zap,
  Users,
  CheckCircle2,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Cpu
} from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

export default function StatsSection() {
  const stats = [
    {
      label: "Total Capital Disbursed",
      value: 4.8,
      suffix: "B+",
      prefix: "$",
      decimals: 1,
      icon: TrendingUp,
      color: "text-amber-400"
    },
    {
      label: "AI Approval Match Rate",
      value: 99.8,
      suffix: "%",
      decimals: 1,
      icon: CheckCircle2,
      color: "text-emerald-400"
    },
    {
      label: "Active FinTech Members",
      value: 1.2,
      suffix: "M+",
      decimals: 1,
      icon: Users,
      color: "text-blue-400"
    },
    {
      label: "Countries Supported",
      value: 45,
      suffix: "+",
      decimals: 0,
      icon: Globe2,
      color: "text-cyan-400"
    },
    {
      label: "Avg AI Decision Time",
      value: 1.8,
      suffix: "s",
      decimals: 1,
      icon: Zap,
      color: "text-amber-400"
    },
    {
      label: "Security & Encryption Score",
      value: 99.99,
      suffix: "%",
      decimals: 2,
      icon: Lock,
      color: "text-indigo-400"
    }
  ];

  return (
    <section className="py-20 bg-[#0A0A0A] relative overflow-hidden border-y border-white/10">
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-amber-400/5 to-blue-600/5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest inline-block">
            Global FinTech Benchmark
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Institutional Speed. <span className="text-gradient-gold">Unmatched Scale.</span>
          </h2>
          <p className="text-slate-400 text-sm font-medium">
            Powering high-velocity digital lending, automated underwriting, and biometric wealth management worldwide.
          </p>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((st, idx) => {
            const IconComp = st.icon;
            return (
              <div
                key={idx}
                className="bg-[#18181B] border border-white/10 hover:border-amber-400/40 rounded-2xl p-5 text-center transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/10 group"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <IconComp className={`w-5 h-5 ${st.color}`} />
                </div>

                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center justify-center">
                  {st.prefix && <span>{st.prefix}</span>}
                  <AnimatedCounter value={st.value} formatter={(v) => st.decimals ? (v / Math.pow(10, st.decimals)).toFixed(st.decimals) : v.toLocaleString()} />
                  <span>{st.suffix}</span>
                </div>

                <span className="text-[11px] font-bold text-slate-400 mt-1 block">
                  {st.label}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
