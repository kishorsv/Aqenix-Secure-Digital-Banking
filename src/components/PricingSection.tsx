import React, { useState } from "react";
import { Check, Sparkles, Zap, ShieldCheck, ArrowRight } from "lucide-react";

interface PricingSectionProps {
  onSelectPlan?: (planName: string) => void;
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  const plans = [
    {
      name: "Starter FinTech",
      badge: "Individual",
      priceMonthly: 0,
      priceAnnual: 0,
      desc: "Essential digital banking, basic credit check, and standard AI loan comparison.",
      features: [
        "Instant Credit Score Check",
        "Standard AI Loan Matching",
        "Up to $25,000 Loan Submissions",
        "Basic Mobile & Web Access",
        "256-Bit Encrypted Storage"
      ],
      popular: false,
      cta: "Get Started Free"
    },
    {
      name: "Pro AI FinTech",
      badge: "Most Popular",
      priceMonthly: 49,
      priceAnnual: 39,
      desc: "Advanced neural credit building, sub-second loan approvals, and automated yield vault.",
      features: [
        "12-Month Credit Trajectory Modeling",
        "Sub-Second AI Loan Decisions",
        "Up to $250,000 Loan Access",
        "Priority APR Interest Discounts (-0.50%)",
        "Hardware Passkey Biometric Login",
        "24/7 Dedicated AI Copilot"
      ],
      popular: true,
      cta: "Upgrade to Pro AI"
    },
    {
      name: "Enterprise FinTech",
      badge: "Institutional",
      priceMonthly: 199,
      priceAnnual: 159,
      desc: "Unlimited corporate lending lines, custom underwriting API, and multi-user team seats.",
      features: [
        "Custom Neural Underwriting Model",
        "Unlimited Multi-Million Borrowing Lines",
        "Institutional Direct Capital Wire",
        "Dedicated Human & AI Account Manager",
        "Custom API & Webhook Integrations",
        "Full SLA & ISO 27001 Audit Compliance"
      ],
      popular: false,
      cta: "Contact Enterprise Team"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest inline-block">
            Transparent Pricing
          </span>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Flexible <span className="text-gradient-gold">FinTech Membership</span> Tiers
          </h2>

          <p className="text-slate-400 text-sm font-medium">
            Select the membership tier tailored to your financial borrowing, credit building, or corporate expansion goals.
          </p>

          {/* Billing Cycle Toggle Switch */}
          <div className="inline-flex items-center gap-3 p-1.5 bg-[#18181B] border border-white/10 rounded-full mt-4">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black shadow-md shadow-amber-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 bg-slate-950 text-amber-400 text-[9px] font-black rounded-full uppercase">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards 3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => {
            const price = billingCycle === "annual" ? plan.priceAnnual : plan.priceMonthly;
            return (
              <div
                key={idx}
                className={`relative bg-[#18181B] rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between space-y-6 ${
                  plan.popular
                    ? "border-amber-400/60 shadow-2xl shadow-amber-500/15 scale-105 z-20"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 text-[10px] font-black uppercase tracking-wider rounded-full shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-black text-white">{plan.name}</h3>
                    {!plan.popular && (
                      <span className="text-[10px] font-bold text-slate-400 uppercase bg-zinc-900 px-2.5 py-1 rounded-full border border-white/5">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 font-medium mb-6 leading-relaxed">
                    {plan.desc}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400 font-bold">/ month</span>
                  </div>

                  <ul className="space-y-3 pt-6 border-t border-white/10">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                        <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectPlan && onSelectPlan(plan.name)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? "bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20 hover:scale-102"
                      : "bg-zinc-900 hover:bg-zinc-800 text-white border border-white/10"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
