import React, { useState } from "react";
import { NexoraLogoSymbol } from "./NexoraLogoShowcase";
import {
  Cpu,
  Mail,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Globe2,
  Lock,
  Github,
  Twitter,
  Linkedin
} from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden text-slate-400 text-xs">
      
      {/* Animated Blue and Gold Gradient Accent Lines */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-amber-400 to-indigo-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        
        {/* Top Row: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-white/10">
          
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-emerald-400 p-[1.5px] shadow-lg shadow-cyan-500/20 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center p-1">
                  <NexoraLogoSymbol size={32} variant="quantum" animated={true} glow={true} />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-white tracking-tight">
                  NEXORA<span className="text-amber-400">.AI</span>
                </span>
                <span className="text-[10px] text-cyan-400 font-bold tracking-wider block -mt-1 uppercase">
                  AI-Based Financial Platform
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-md leading-relaxed font-medium">
              Next-Generation AI-Based Financial Platform. Driving autonomous underwriting, real-time risk evaluation, smart loan matching, and hardware-secured digital wealth.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 bg-[#18181B] border border-white/10 rounded-3xl space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" /> Subscribe to FinTech Intelligence Brief
              </h4>
              
              {subscribed ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl flex items-center gap-2 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! You will receive our weekly AI FinTech insights.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter corporate or personal email..."
                    className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-xl hover:scale-105 transition-transform flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Links Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-wider">Products</h5>
            <ul className="space-y-2 font-medium">
              <li><a href="#features" className="hover:text-amber-400 transition-colors">AI Loan Recommendation</a></li>
              <li><a href="#features" className="hover:text-amber-400 transition-colors">12-Mo Credit Simulator</a></li>
              <li><a href="#dashboard" className="hover:text-amber-400 transition-colors">Real-Time Cockpit</a></li>
              <li><a href="#security" className="hover:text-amber-400 transition-colors">FIDO2 Passkey Vault</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-wider">Resources</h5>
            <ul className="space-y-2 font-medium">
              <li><a href="#pricing" className="hover:text-amber-400 transition-colors">Membership Tiers</a></li>
              <li><a href="#security" className="hover:text-amber-400 transition-colors">Cyber Architecture</a></li>
              <li><a href="#ai-copilot" className="hover:text-amber-400 transition-colors">AI Copilot Docs</a></li>
              <li><a href="#features" className="hover:text-amber-400 transition-colors">Developer Underwriting API</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-wider">Compliance</h5>
            <ul className="space-y-2 font-medium">
              <li><span className="text-slate-400">ISO 27001 Certified</span></li>
              <li><span className="text-slate-400">SOC 2 Type II Audited</span></li>
              <li><span className="text-slate-400">PCI-DSS Level 1 Enforced</span></li>
              <li><span className="text-slate-400">AES-256 GCM Encrypted</span></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="text-xs font-black text-white uppercase tracking-wider">Global Reach</h5>
            <ul className="space-y-2 font-medium">
              <li className="flex items-center gap-2"><Globe2 className="w-3.5 h-3.5 text-blue-400" /> 45+ Countries</li>
              <li className="flex items-center gap-2"><Lock className="w-3.5 h-3.5 text-amber-400" /> 24/7 Security Operations</li>
              <li className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 99.99% Network Uptime</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-medium">
          <p>© 2026 AQENIX AI FinTech Inc. All Rights Reserved. Enterprise Grade Security.</p>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" className="hover:text-amber-400 transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-amber-400 transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="hover:text-amber-400 transition-colors"><Github className="w-4 h-4" /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
