import React from "react";
import {
  ShieldCheck,
  Lock,
  Key,
  Fingerprint,
  Cpu,
  CheckCircle2,
  AlertOctagon,
  EyeOff,
  Database
} from "lucide-react";
import PasskeyAuthManager from "./PasskeyAuthManager";
import { User as FirebaseUser } from "firebase/auth";
import { Language } from "../types";

interface SecuritySectionProps {
  currentUser: FirebaseUser | null;
  userEmail?: string;
  userName?: string;
  lang: Language;
}

export default function SecuritySection({
  currentUser,
  userEmail,
  userName,
  lang
}: SecuritySectionProps) {
  const securityBadges = [
    {
      title: "AES-256 GCM Encryption",
      desc: "Military-grade end-to-end data ciphering for all financial payloads at rest and in transit.",
      icon: Lock,
      status: "Active & Enforced"
    },
    {
      title: "AI Neural Fraud Sentinel",
      desc: "24/7 autonomous threat mitigation scanning sub-second transaction anomalies.",
      icon: Cpu,
      status: "Zero Threats Detected"
    },
    {
      title: "FIDO2 Passkey Biometrics",
      desc: "Phishing-resistant WebAuthn biometric key authentication eliminating passwords.",
      icon: Fingerprint,
      status: "Hardware Key Ready"
    },
    {
      title: "Zero-Knowledge Privacy",
      desc: "Private cryptographic isolation guaranteeing your financial data remains confidential.",
      icon: EyeOff,
      status: "Strict ISO Protocol"
    }
  ];

  return (
    <section id="security" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      
      {/* Ambient security glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Bank-Grade Cyber Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Uncompromising <span className="text-gradient-gold">Security Architecture</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base font-medium">
            Protected by hardware-bound FIDO2 Passkeys, military-grade GCM encryption, and AI neural threat detection.
          </p>
        </div>

        {/* Security Badges 4 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityBadges.map((badge, idx) => {
            const IconComp = badge.icon;
            return (
              <div
                key={idx}
                className="bg-[#18181B] border border-white/10 hover:border-amber-400/40 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-600/10 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5 mb-4 shadow-lg">
                    <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center">
                      <IconComp className="w-6 h-6 text-amber-400" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">{badge.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">{badge.desc}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{badge.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Passkey Biometrics Management Panel */}
        <div className="bg-[#18181B] border border-amber-400/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
                <Fingerprint className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white">Biometric Passkey Authentication Center</h3>
                <p className="text-xs text-slate-400 font-medium">Manage Face ID, Touch ID, or Windows Hello biometrics</p>
              </div>
            </div>

            <span className="px-3 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-400 rounded-full text-xs font-bold self-start sm:self-auto">
              FIDO2 WebAuthn Ready
            </span>
          </div>

          <PasskeyAuthManager
            currentUser={currentUser}
            userEmail={userEmail}
            userName={userName}
            lang={lang}
            compactView={false}
          />
        </div>

      </div>
    </section>
  );
}
