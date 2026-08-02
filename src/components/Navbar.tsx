import React, { useState, useEffect } from "react";
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  Menu,
  X,
  UserCheck,
  ChevronDown,
  Lock,
  Globe,
  Fingerprint
} from "lucide-react";
import { User as FirebaseUser } from "firebase/auth";
import { NexoraLogoSymbol } from "./NexoraLogoShowcase";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: FirebaseUser | null;
  userEmail?: string;
  userName?: string;
  lang: string;
  setLang: (lang: any) => void;
  onOpenAuthModal?: () => void;
  onApplyNowClick?: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  currentUser,
  userEmail,
  userName,
  lang,
  setLang,
  onOpenAuthModal,
  onApplyNowClick
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "loans", label: "Loans & EMI" },
    { id: "recommendation", label: "AI Match" },
    { id: "pfm", label: "Money Coach" },
    { id: "ai-copilot", label: "AI Assistant" },
    { id: "automation", label: "Automation Engine" },
    { id: "receipts", label: "Receipt Vault" },
    { id: "health", label: "Health" },
    { id: "dashboard", label: "Dashboard" },
    { id: "support", label: "Support" },
    { id: "learn", label: "Learn" },
    { id: "rewards", label: "Rewards" },
    { id: "nexora", label: "Nexora Logo" },
    { id: "security", label: "Security & Customization" },
    { id: "future", label: "Future & Enterprise" },
    { id: "admin", label: "Admin" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl shadow-blue-950/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab("hero")}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-emerald-400 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
            <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center p-1 overflow-hidden">
              <NexoraLogoSymbol size={32} variant="quantum" animated={true} glow={true} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                NEXORA<span className="text-amber-400">.AI</span>
              </span>
              <span className="px-1.5 py-0.5 bg-cyan-500/20 border border-cyan-500/30 rounded text-[9px] font-black text-cyan-300 uppercase tracking-wider">
                AI PLATFORM
              </span>
            </div>
            <span className="text-[10px] text-cyan-400/90 font-bold tracking-wide block -mt-1">
              AI-Based Financial Platform
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-zinc-900/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md shadow-inner">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/30 font-extrabold"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Section Actions & User Badges */}
        <div className="hidden lg:flex items-center gap-3">
          
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="px-3 py-2 bg-zinc-900/80 hover:bg-zinc-800 border border-white/10 rounded-xl text-xs font-bold text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span className="uppercase">{lang}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-[#18181B] border border-white/10 rounded-2xl shadow-2xl p-1.5 z-50">
                <button
                  onClick={() => { setLang("en"); setLangDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    lang === "en" ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  English (US)
                </button>
                <button
                  onClick={() => { setLang("es"); setLangDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    lang === "es" ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  Español
                </button>
                <button
                  onClick={() => { setLang("hi"); setLangDropdownOpen(false); }}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    lang === "hi" ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  हिन्दी (Hindi)
                </button>
              </div>
            )}
          </div>

          {/* User Auth Status or Sign In Button */}
          {currentUser ? (
            <button
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 px-3.5 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs font-bold hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="max-w-[100px] truncate">{userName || currentUser.email || "Account"}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="px-4 py-2 bg-zinc-900/90 hover:bg-zinc-800 text-slate-200 border border-white/10 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Sign In
            </button>
          )}

          {/* Glowing Apply Now CTA Button */}
          <button
            onClick={onApplyNowClick || (() => setActiveTab("loans"))}
            className="group relative px-5 py-2.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black rounded-xl text-xs transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.03] active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950 animate-spin" />
            <span>Apply Now</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-slate-200 hover:bg-zinc-800 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A]/95 border-b border-white/10 backdrop-blur-2xl px-4 pt-4 pb-6 mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold text-left transition-all ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white font-extrabold"
                    : "bg-zinc-900/80 text-slate-300 border border-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <button
              onClick={() => {
                setLang(lang === "en" ? "es" : lang === "es" ? "hi" : "en");
              }}
              className="flex-1 py-2.5 bg-zinc-900 border border-white/10 text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-2 uppercase"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>Language ({lang})</span>
            </button>

            <button
              onClick={() => {
                if (onApplyNowClick) onApplyNowClick();
                setMobileMenuOpen(false);
              }}
              className="flex-1 py-2.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Apply Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
