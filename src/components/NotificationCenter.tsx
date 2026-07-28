import React, { useState } from "react";
import {
  Bell,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldAlert,
  Coins,
  FileText,
  X,
  Check,
  Settings,
  Sparkles
} from "lucide-react";

interface NotificationItem {
  id: string;
  type: "EMI" | "Security" | "Status" | "Reward" | "Edu";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationCenter({ onClose }: { onClose?: () => void }) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [showSettings, setShowSettings] = useState<boolean>(false);

  // Channel toggles
  const [pushEnabled, setPushEnabled] = useState<boolean>(true);
  const [emailEnabled, setEmailEnabled] = useState<boolean>(true);
  const [whatsappEnabled, setWhatsappEnabled] = useState<boolean>(true);
  const [smsEnabled, setSmsEnabled] = useState<boolean>(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "N1",
      type: "EMI",
      title: "EMI Payment Due Soon",
      message: "Your monthly EMI of $11,400 for Personal Loan #849 is due on 5th of this month.",
      time: "10 mins ago",
      read: false
    },
    {
      id: "N2",
      type: "Security",
      title: "New Device Login Detected",
      message: "Successful login from Chrome on MacOS in New York, USA.",
      time: "2 hours ago",
      read: false
    },
    {
      id: "N3",
      type: "Reward",
      title: "+50 Reward Points Added",
      message: "You earned 50 points for submitting product feedback!",
      time: "Yesterday",
      read: true
    },
    {
      id: "N4",
      type: "Status",
      title: "Digital KYC Document Verified",
      message: "Your e-Aadhaar digital signature has passed regulatory compliance checks.",
      time: "2 days ago",
      read: true
    }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const filtered = activeFilter === "All"
    ? notifications
    : notifications.filter((n) => n.type === activeFilter);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-slate-950/95 border border-slate-800 rounded-3xl shadow-2xl text-slate-100 space-y-5 relative">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/20 text-blue-400 rounded-2xl">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">Notification & Preference Center</h3>
            <p className="text-xs text-slate-400">Personalized alerts for EMI, security & loan updates</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              showSettings ? "bg-blue-600 text-white border-blue-400" : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {onClose && (
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {showSettings ? (
        
        /* Settings View */
        <div className="space-y-4 p-4 bg-slate-900 rounded-2xl border border-slate-800">
          <h4 className="text-xs font-black uppercase text-amber-400">Communication Channels</h4>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl">
              <div>
                <span className="font-bold text-white block">WhatsApp Alerts</span>
                <span className="text-[11px] text-slate-400">Receive instant payment confirmations & EMI reminders</span>
              </div>
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl">
              <div>
                <span className="font-bold text-white block">Push Notifications</span>
                <span className="text-[11px] text-slate-400">In-app alerts for security & pre-approvals</span>
              </div>
              <input
                type="checkbox"
                checked={pushEnabled}
                onChange={(e) => setPushEnabled(e.target.checked)}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center p-2.5 bg-slate-950 rounded-xl">
              <div>
                <span className="font-bold text-white block">Email Statements & Receipts</span>
                <span className="text-[11px] text-slate-400">Monthly loan statements and NOC certificates</span>
              </div>
              <input
                type="checkbox"
                checked={emailEnabled}
                onChange={(e) => setEmailEnabled(e.target.checked)}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={() => setShowSettings(false)}
            className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs"
          >
            Save Preferences
          </button>
        </div>

      ) : (

        /* Notifications Feed */
        <div className="space-y-4">
          
          {/* Filters & Mark Read */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex gap-1 overflow-x-auto pb-1">
              {["All", "EMI", "Security", "Status", "Reward"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-bold border transition-all ${
                    activeFilter === cat
                      ? "bg-blue-600 text-white border-blue-400"
                      : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={markAllRead}
              className="text-[11px] text-blue-400 hover:text-blue-300 font-bold"
            >
              Mark all as read
            </button>
          </div>

          {/* List */}
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {filtered.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                  n.read ? "bg-slate-900/60 border-slate-800/80 opacity-80" : "bg-slate-900 border-blue-500/40 shadow-md"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex-shrink-0 mt-0.5">
                    {n.type === "EMI" && <Clock className="w-4 h-4 text-amber-400" />}
                    {n.type === "Security" && <ShieldAlert className="w-4 h-4 text-red-400" />}
                    {n.type === "Status" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {n.type === "Reward" && <Coins className="w-4 h-4 text-amber-400" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-white">{n.title}</h4>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />}
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{n.message}</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">{n.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      )}

    </div>
  );
}
