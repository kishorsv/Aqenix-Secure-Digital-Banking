import React, { useState } from "react";
import {
  Zap,
  Bell,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Plus,
  Play,
  RotateCw,
  ShieldCheck,
  DollarSign,
  TrendingDown,
  ArrowRight,
  Sparkles,
  Sliders,
  Clock,
  Send,
  Trash2,
  Lock,
  FileText
} from "lucide-react";

export default function SmartAutomationHub({ lang = "en" }: { lang?: string }) {
  const [automationRules, setAutomationRules] = useState([
    {
      id: "R1",
      name: "Low Balance Protection Alert",
      trigger: "Account Balance < $1,000",
      action: "Send Instant Push Notification & SMS Alert",
      enabled: true,
      lastTriggered: "2 days ago",
      type: "alert"
    },
    {
      id: "R2",
      name: "EMI Due Date Pre-Reminder",
      trigger: "3 Days Before EMI Due Date",
      action: "Send High-Priority Reminder & Email Summary",
      enabled: true,
      lastTriggered: "Yesterday",
      type: "emi"
    },
    {
      id: "R3",
      name: "Unusually Large Transaction Guard",
      trigger: "Single Transaction > $1,500",
      action: "Require 2FA Approval & Freeze Pending Verification",
      enabled: true,
      lastTriggered: "Never",
      type: "security"
    },
    {
      id: "R4",
      name: "Automated Monthly Savings Sweep",
      trigger: "1st Day of Every Month at 09:00 AM",
      action: "Transfer $350 to High-Yield Emergency Fund",
      enabled: false,
      lastTriggered: "July 01, 2026",
      type: "transfer"
    },
    {
      id: "R5",
      name: "Auto-Generate Monthly PDF Tax & Expense Statement",
      trigger: "Last Day of Every Month at 11:59 PM",
      action: "Compile PDF & Store in Encrypted Document Vault",
      enabled: true,
      lastTriggered: "June 30, 2026",
      type: "report"
    }
  ]);

  const [triggerLog, setTriggerLog] = useState([
    { id: "L1", rule: "EMI Due Date Pre-Reminder", time: "Today at 08:30 AM", status: "Executed Successfully", icon: CheckCircle2 },
    { id: "L2", rule: "Low Balance Protection Alert", time: "July 26, 2026", status: "Alert Sent to +1 (555) ***-8921", icon: Bell },
    { id: "L3", rule: "Auto-Generate Monthly PDF", time: "June 30, 2026", status: "PDF Compiled & Saved to Vault", icon: FileText }
  ]);

  // Modal / New Rule State
  const [showNewRuleModal, setShowNewRuleModal] = useState(false);
  const [ruleName, setRuleName] = useState("");
  const [ruleTrigger, setRuleTrigger] = useState("Balance < $500");
  const [ruleAction, setRuleAction] = useState("Send SMS & Push Alert");
  const [testSuccessMessage, setTestSuccessMessage] = useState<string | null>(null);

  const toggleRule = (id: string) => {
    setAutomationRules(
      automationRules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const deleteRule = (id: string) => {
    setAutomationRules(automationRules.filter((r) => r.id !== id));
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ruleName) return;
    const newR = {
      id: `R-${Math.floor(Math.random() * 9000) + 1000}`,
      name: ruleName,
      trigger: ruleTrigger,
      action: ruleAction,
      enabled: true,
      lastTriggered: "Just Created",
      type: "custom"
    };
    setAutomationRules([newR, ...automationRules]);
    setShowNewRuleModal(false);
    setRuleName("");
    setTestSuccessMessage(`Automation rule "${newR.name}" created & active!`);
    setTimeout(() => setTestSuccessMessage(null), 4000);
  };

  const handleTestTrigger = (ruleName: string) => {
    const newLogItem = {
      id: `L-${Date.now()}`,
      rule: ruleName,
      time: "Just Now (Test)",
      status: "Triggered Test Simulation",
      icon: Zap
    };
    setTriggerLog([newLogItem, ...triggerLog]);
    setTestSuccessMessage(`Test Trigger executed for "${ruleName}"! Check trigger logs.`);
    setTimeout(() => setTestSuccessMessage(null), 4000);
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-amber-950/80 via-slate-900 to-indigo-950 border border-amber-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 z-10">
          <div className="p-4 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/40 shadow-lg">
            <Zap className="w-8 h-8 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Smart Automation & Rule Engine
              </h2>
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                Automated Engine
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Configure intelligent alerts, automated transfers, EMI reminders, and fraud thresholds.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowNewRuleModal(true)}
          className="z-10 px-6 py-3.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-2xl shadow-xl hover:scale-105 transition-all text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3px]" />
          <span>Create Automation Rule</span>
        </button>
      </div>

      {testSuccessMessage && (
        <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{testSuccessMessage}</span>
        </div>
      )}

      {/* Grid: Active Automation Rules & Trigger Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 8 Cols: Automation Rules List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-400" />
              <span>Active Automation Rules ({automationRules.length})</span>
            </h3>
            <span className="text-xs text-slate-400 font-bold">
              {automationRules.filter((r) => r.enabled).length} Enabled
            </span>
          </div>

          <div className="space-y-3">
            {automationRules.map((rule) => (
              <div
                key={rule.id}
                className={`p-5 rounded-2xl border transition-all ${
                  rule.enabled
                    ? "bg-slate-900/90 border-slate-700/80 hover:border-amber-500/50"
                    : "bg-slate-950/60 border-slate-850 opacity-60"
                } flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        rule.enabled ? "bg-amber-400 animate-pulse" : "bg-slate-600"
                      }`}
                    />
                    <h4 className="text-sm font-black text-white">{rule.name}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 uppercase">
                      {rule.type}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800 text-slate-300">
                      <strong className="text-amber-300 block text-[10px] uppercase">IF (Trigger):</strong>
                      <span>{rule.trigger}</span>
                    </div>

                    <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800 text-slate-300">
                      <strong className="text-emerald-400 block text-[10px] uppercase">THEN (Action):</strong>
                      <span>{rule.action}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4 justify-end">
                  {/* Test Button */}
                  <button
                    onClick={() => handleTestTrigger(rule.name)}
                    className="p-2 bg-slate-800 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 rounded-xl border border-slate-700 transition-all text-xs font-bold flex items-center gap-1 cursor-pointer"
                    title="Simulate Trigger"
                  >
                    <Play className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden xl:inline">Test</span>
                  </button>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                      rule.enabled ? "bg-amber-500" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-slate-950 shadow-md transform transition-transform ${
                        rule.enabled ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteRule(rule.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 rounded-xl hover:bg-rose-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Live Automation Trigger Logs */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-400" />
            <span>Trigger Activity Log</span>
          </h3>

          <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4">
            <div className="space-y-3">
              {triggerLog.map((log) => {
                const IconComponent = log.icon || CheckCircle2;
                return (
                  <div key={log.id} className="p-3 bg-slate-950/80 rounded-xl border border-slate-850 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <span className="flex items-center gap-1.5 text-amber-300">
                        <IconComponent className="w-3.5 h-3.5" />
                        {log.rule}
                      </span>
                      <span className="text-[10px] text-slate-500">{log.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">
                      {log.status}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                ⚡ Real-Time Engine Active
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Modal for Creating New Automation Rule */}
      {showNewRuleModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl text-white">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="text-base font-black flex items-center gap-2 text-amber-400">
                <Plus className="w-5 h-5" />
                <span>Create Custom Automation Rule</span>
              </h3>
              <button
                onClick={() => setShowNewRuleModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Rule Name</label>
                <input
                  type="text"
                  value={ruleName}
                  onChange={(e) => setRuleName(e.target.value)}
                  placeholder="e.g. Salary Credit Savings Transfer"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Trigger Condition (IF)</label>
                <select
                  value={ruleTrigger}
                  onChange={(e) => setRuleTrigger(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Balance < $500">Account Balance Drops Below $500</option>
                  <option value="3 Days Before EMI">3 Days Before Any Loan EMI Due Date</option>
                  <option value="Transaction > $1,000">Single Transaction Exceeds $1,000</option>
                  <option value="Savings Goal 100%">Savings Goal Reaches 100% Target</option>
                  <option value="Salary Credited">Salary Deposit Detected</option>
                  <option value="1st of Every Month">First Day of Every Month</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Automated Action (THEN)</label>
                <select
                  value={ruleAction}
                  onChange={(e) => setRuleAction(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Send SMS & Push Alert">Send High-Priority SMS & Push Notification</option>
                  <option value="Require 2FA & Freeze">Require Biometric 2FA Confirmation</option>
                  <option value="Sweep $250 to Savings">Sweep $250 Automatically to Emergency Savings</option>
                  <option value="Generate PDF Report">Generate & Store Monthly Financial PDF Report</option>
                  <option value="Email Reminder">Send Email Summary to Registered Address</option>
                </select>
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewRuleModal(false)}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-xl shadow-lg"
                >
                  Activate Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
