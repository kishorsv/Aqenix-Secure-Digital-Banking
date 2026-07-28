import React, { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Fingerprint,
  Smartphone,
  Key,
  Bell,
  Eye,
  Download,
  Trash2,
  Sliders,
  Palette,
  Layout,
  Type,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  User,
  Globe
} from "lucide-react";

export default function SecurityAndPersonalizationHub({
  lang = "en",
  currentUser
}: {
  lang?: string;
  currentUser?: any;
}) {
  const [activeTab, setActiveTab] = useState<"security" | "personalization">("security");
  const [notice, setNotice] = useState<string | null>(null);

  // --- SECURITY STATE ---
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [loginAlertsEnabled, setLoginAlertsEnabled] = useState(true);

  const [activeDevices, setActiveDevices] = useState([
    { id: "D1", name: "Apple iPhone 15 Pro Max", location: "San Francisco, CA", lastActive: "Active Now", current: true },
    { id: "D2", name: "MacBook Pro M3 Max", location: "San Francisco, CA", lastActive: "2 hours ago", current: false },
    { id: "D3", name: "Windows 11 Desktop Workstation", location: "New York, NY", lastActive: "July 24, 2026", current: false }
  ]);

  // Security score calculation
  const securityScore =
    (biometricsEnabled ? 35 : 0) +
    (twoFactorEnabled ? 35 : 0) +
    (loginAlertsEnabled ? 30 : 0);

  // --- PERSONALIZATION STATE ---
  const [accentColor, setAccentColor] = useState<"emerald" | "blue" | "amber" | "violet">("emerald");
  const [fontSize, setFontSize] = useState<"Standard" | "Comfortable" | "Large">("Standard");
  const [aiPersonality, setAiPersonality] = useState<"Professional" | "Friendly" | "Simple">("Professional");

  const [widgets, setWidgets] = useState([
    { id: "W1", name: "Net Worth & Cash Flow Summary", enabled: true },
    { id: "W2", name: "AI Loan Affordability & EMI Insights", enabled: true },
    { id: "W3", name: "Smart Automation Rules & Logs", enabled: true },
    { id: "W4", name: "Digital Receipt Vault Quick Launcher", enabled: true },
    { id: "W5", name: "Smart Savings Goals Tracker", enabled: false }
  ]);

  const toggleWidget = (id: string) => {
    setWidgets(
      widgets.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w))
    );
  };

  const handleRevokeDevice = (id: string) => {
    setActiveDevices(activeDevices.filter((d) => d.id !== id));
    setNotice("Session revoked for selected device.");
    setTimeout(() => setNotice(null), 3000);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ user: currentUser?.email || "User", activeDevices, widgets }));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "Aqenix_Personal_Data_Export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setNotice("Encrypted personal data exported as JSON file.");
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 z-10">
          <div className="p-4 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/40 shadow-lg">
            <ShieldCheck className="w-8 h-8 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Security Hub & Personalization
              </h2>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-black uppercase tracking-widest">
                256-Bit Protection
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Configure biometrics, trusted devices, widget layouts, accent themes, and AI assistant personalities.
            </p>
          </div>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 z-10">
          <button
            onClick={() => setActiveTab("security")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "security"
                ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Security Hub</span>
          </button>

          <button
            onClick={() => setActiveTab("personalization")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === "personalization"
                ? "bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>App Customization</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{notice}</span>
        </div>
      )}

      {/* VIEW 1: SECURITY HUB */}
      {activeTab === "security" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 8 Cols: Security Controls */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Security Toggles Card */}
            <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-400" />
                <span>Authentication & Access Protection</span>
              </h3>

              <div className="space-y-3 text-xs">
                {/* Biometrics */}
                <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Fingerprint className="w-6 h-6 text-emerald-400" />
                    <div>
                      <h4 className="font-bold text-white">Biometric Login (Passkeys / Touch ID)</h4>
                      <p className="text-[11px] text-slate-400">Use device secure enclave hardware key for instant authentication.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setBiometricsEnabled(!biometricsEnabled)}
                    className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      biometricsEnabled ? "bg-emerald-500" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-slate-950 shadow transform transition-transform ${
                        biometricsEnabled ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* 2FA */}
                <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Key className="w-6 h-6 text-blue-400" />
                    <div>
                      <h4 className="font-bold text-white">Two-Factor Authentication (2FA)</h4>
                      <p className="text-[11px] text-slate-400">Require 6-digit authenticator code on new device sign-ins.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      twoFactorEnabled ? "bg-blue-600" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-slate-950 shadow transform transition-transform ${
                        twoFactorEnabled ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Login Alerts */}
                <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Bell className="w-6 h-6 text-amber-400" />
                    <div>
                      <h4 className="font-bold text-white">Unusual Login Alerts</h4>
                      <p className="text-[11px] text-slate-400">Send push notification if login occurs from a new IP or country.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setLoginAlertsEnabled(!loginAlertsEnabled)}
                    className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      loginAlertsEnabled ? "bg-amber-500" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-slate-950 shadow transform transition-transform ${
                        loginAlertsEnabled ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Trusted Devices Management */}
            <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-400" />
                <span>Active Trusted Devices ({activeDevices.length})</span>
              </h3>

              <div className="space-y-2 text-xs">
                {activeDevices.map((dev) => (
                  <div
                    key={dev.id}
                    className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{dev.name}</span>
                        {dev.current && (
                          <span className="px-2 py-0.2 bg-emerald-500/20 text-emerald-400 rounded text-[9px] font-black uppercase">
                            This Device
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {dev.location} • {dev.lastActive}
                      </span>
                    </div>

                    {!dev.current && (
                      <button
                        onClick={() => handleRevokeDevice(dev.id)}
                        className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Revoke Access
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy & Data Management */}
            <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-400" />
                <span>Privacy & Personal Data Controls</span>
              </h3>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleExportData}
                  className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>Export Personal Data (JSON)</span>
                </button>

                <button
                  onClick={() => alert("Account deletion requires identity verification via support ticket.")}
                  className="px-4 py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-xs rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Account Data</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right 4 Cols: Security Score Gauge */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 bg-gradient-to-b from-slate-900 to-slate-950 rounded-3xl border border-slate-800 space-y-5 text-center">
              <span className="text-xs font-black uppercase text-slate-400 tracking-wider block">
                Overall Security Health Score
              </span>

              <div className="relative w-36 h-36 mx-auto rounded-full border-4 border-emerald-500/30 flex flex-col items-center justify-center bg-slate-950 shadow-inner">
                <span className="text-3xl font-black text-emerald-400">{securityScore}/100</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  {securityScore === 100 ? "Maximum Shield" : "Good Protection"}
                </span>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-850 text-xs text-slate-300 text-left space-y-1.5">
                <span className="font-bold text-white block">Status Checklist:</span>
                <div className="space-y-1 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span>Biometric Hardware:</span>
                    <span className={biometricsEnabled ? "text-emerald-400" : "text-amber-400"}>
                      {biometricsEnabled ? "Active" : "Disabled"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>2FA Verification:</span>
                    <span className={twoFactorEnabled ? "text-emerald-400" : "text-amber-400"}>
                      {twoFactorEnabled ? "Active" : "Disabled"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* VIEW 2: APP PERSONALIZATION */}
      {activeTab === "personalization" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Cols: Customization Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Dashboard Widget Customizer */}
            <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Layout className="w-5 h-5 text-amber-400" />
                <span>Dashboard Widgets Layout</span>
              </h3>

              <div className="space-y-2 text-xs">
                {widgets.map((w) => (
                  <div
                    key={w.id}
                    className="p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <span className="font-bold text-slate-200">{w.name}</span>
                    <button
                      onClick={() => toggleWidget(w.id)}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                        w.enabled ? "bg-amber-400" : "bg-slate-700"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-slate-950 shadow transform transition-transform ${
                          w.enabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Assistant Personality Style */}
            <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
                <span>AI Assistant Personality Style</span>
              </h3>

              <div className="grid grid-cols-3 gap-3 text-xs">
                {(["Professional", "Friendly", "Simple"] as const).map((style) => (
                  <button
                    key={style}
                    onClick={() => setAiPersonality(style)}
                    className={`p-3.5 rounded-2xl border text-center font-bold transition-all cursor-pointer ${
                      aiPersonality === style
                        ? "bg-purple-600/30 border-purple-500 text-white shadow-md"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    <span>{style}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right 5 Cols: Live Theme Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 bg-slate-900/90 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Palette className="w-5 h-5 text-emerald-400" />
                <span>Accent Color Theme</span>
              </h3>

              <div className="flex items-center gap-3">
                {[
                  { id: "emerald", bg: "bg-emerald-500" },
                  { id: "blue", bg: "bg-blue-600" },
                  { id: "amber", bg: "bg-amber-400" },
                  { id: "violet", bg: "bg-violet-600" }
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setAccentColor(c.id as any)}
                    className={`w-10 h-10 rounded-full ${c.bg} border-2 transition-transform cursor-pointer ${
                      accentColor === c.id ? "scale-115 border-white shadow-lg" : "border-transparent opacity-80"
                    }`}
                  />
                ))}
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Preview UI Card:</span>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="font-bold text-white">Active Loan EMI</span>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase text-slate-950 bg-${accentColor}-400`}>
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
