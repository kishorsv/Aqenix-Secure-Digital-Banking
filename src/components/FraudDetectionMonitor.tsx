import React, { useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Lock,
  Smartphone,
  MapPin,
  FileCheck,
  Eye,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Zap
} from "lucide-react";

export default function FraudDetectionMonitor() {
  const [isLockedDown, setIsLockedDown] = useState<boolean>(false);

  const securityThreats = [
    { id: "ST-1", type: "Device Anomaly", desc: "Clean device signature detected. No rooted OS or emulator detected.", risk: "Safe", status: "Passed", time: "Just now" },
    { id: "ST-2", type: "GPS Geofence", desc: "Ip location matches registered billing address state.", risk: "Safe", status: "Passed", time: "5 mins ago" },
    { id: "ST-3", type: "Biometric Liveness", desc: "Selfie liveness check confirmed real human (0% deepfake probability).", risk: "Safe", status: "Passed", time: "1 hour ago" },
    { id: "ST-4", type: "OTP Velocity", desc: "Standard 1-time OTP requested. No velocity brute-force flagged.", risk: "Safe", status: "Passed", time: "Today" }
  ];

  const handleTriggerLockdown = () => {
    setIsLockedDown(!isLockedDown);
    alert(isLockedDown ? "Security lockdown lifted." : "EMERGENCY LOCKDOWN ACTIVATED: All active web sessions revoked and account frozen.");
  };

  return (
    <div className="w-full space-y-6 text-slate-100">
      
      {/* Risk Banner */}
      <div className={`p-6 bg-slate-950/80 rounded-3xl border shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        isLockedDown ? "border-red-500/50 bg-red-950/20" : "border-emerald-500/30"
      }`}>
        <div className="flex items-center gap-4">
          <div className={`p-3.5 rounded-2xl border ${
            isLockedDown ? "bg-red-500/20 text-red-400 border-red-500/40" : "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
          }`}>
            {isLockedDown ? <ShieldAlert className="w-7 h-7" /> : <ShieldCheck className="w-7 h-7" />}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-black text-white">AI Fraud & Threat Engine</h3>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                isLockedDown ? "bg-red-500/20 text-red-300" : "bg-emerald-500/20 text-emerald-300"
              }`}>
                {isLockedDown ? "LOCKED DOWN" : "LOW RISK SCORE (99.8% SAFE)"}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Continuous monitoring for suspicious logins, GPS anomalies, deepfakes & emulator flags
            </p>
          </div>
        </div>

        <button
          onClick={handleTriggerLockdown}
          className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all cursor-pointer shadow-lg ${
            isLockedDown
              ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              : "bg-red-600 hover:bg-red-500 text-white shadow-red-600/20"
          }`}
        >
          {isLockedDown ? "Unlock Account" : "Activate Emergency Lockdown"}
        </button>
      </div>

      {/* Threat Metrics & Log */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {securityThreats.map((st) => (
          <div key={st.id} className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {st.type}
              </span>
              <span className="text-[10px] text-slate-500">{st.time}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
