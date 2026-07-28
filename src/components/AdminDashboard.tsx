import React, { useState } from "react";
import {
  Users,
  FileCheck,
  ShieldCheck,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Eye,
  Search,
  Filter,
  Download,
  Building2,
  Clock,
  Sparkles,
  BarChart3
} from "lucide-react";

export default function AdminDashboard({ lang = "en" }: { lang?: string }) {
  const [activeAdminTab, setActiveAdminTab] = useState<"kyc" | "users" | "loans" | "audit">("kyc");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Simulated Pending KYCs
  const [pendingKycs, setPendingKycs] = useState([
    {
      id: "KYC-9401",
      userName: "Alex Rivera",
      email: "alex.rivera@example.com",
      docType: "e-Aadhaar PDF",
      copyType: "Verified Digital Copy",
      riskScore: "Low (98/100)",
      submittedAt: "10 mins ago",
      status: "Pending Review"
    },
    {
      id: "KYC-8832",
      userName: "Priya Sharma",
      email: "priya.s@example.com",
      docType: "PAN Card Scan",
      copyType: "Scanned Physical Copy",
      riskScore: "Low (95/100)",
      submittedAt: "25 mins ago",
      status: "Pending Review"
    }
  ]);

  const handleApproveKyc = (id: string) => {
    setPendingKycs(pendingKycs.map((k) => k.id === id ? { ...k, status: "Approved" } : k));
  };

  const handleRejectKyc = (id: string) => {
    setPendingKycs(pendingKycs.map((k) => k.id === id ? { ...k, status: "Rejected" } : k));
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-zinc-900 to-blue-950 border border-slate-800 rounded-[32px] shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <Building2 className="w-8 h-8 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Enterprise Admin & Compliance Cockpit
              </h2>
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-black uppercase">
                Admin Privileges
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              KYC verification queues, disbursement overrides, fraud telemetry & system audit trails
            </p>
          </div>
        </div>
      </div>

      {/* Admin KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">Total Disbursements</span>
          <p className="text-2xl font-black text-emerald-400">$14,280,000</p>
          <span className="text-[10px] text-slate-400">across 3,820 active loans</span>
        </div>

        <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">Pending KYC Queue</span>
          <p className="text-2xl font-black text-amber-400">{pendingKycs.filter(k => k.status === "Pending Review").length} Applications</p>
          <span className="text-[10px] text-emerald-400 font-bold">Avg processing speed &lt; 5 mins</span>
        </div>

        <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">Active Risk Flags</span>
          <p className="text-2xl font-black text-blue-400">0 Critical</p>
          <span className="text-[10px] text-slate-400">99.9% clean portfolio</span>
        </div>

        <div className="p-5 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-1">
          <span className="text-xs font-black uppercase text-slate-400">System Uptime</span>
          <p className="text-2xl font-black text-purple-400">99.99%</p>
          <span className="text-[10px] text-slate-400">All Cloud Run microservices healthy</span>
        </div>
      </div>

      {/* Admin Tabs Navigation */}
      <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-6">
        
        <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveAdminTab("kyc")}
            className={`px-4 py-2 rounded-2xl text-xs font-black transition-all ${
              activeAdminTab === "kyc" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            KYC Review Queue ({pendingKycs.length})
          </button>
          <button
            onClick={() => setActiveAdminTab("users")}
            className={`px-4 py-2 rounded-2xl text-xs font-black transition-all ${
              activeAdminTab === "users" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            User Database
          </button>
          <button
            onClick={() => setActiveAdminTab("loans")}
            className={`px-4 py-2 rounded-2xl text-xs font-black transition-all ${
              activeAdminTab === "loans" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            }`}
          >
            Loan Approvals
          </button>
        </div>

        {/* Tab 1: KYC Review Queue */}
        {activeAdminTab === "kyc" && (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 text-slate-400 font-extrabold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Application ID</th>
                    <th className="p-3">User</th>
                    <th className="p-3">Doc Type</th>
                    <th className="p-3">Classification</th>
                    <th className="p-3">Risk Assessment</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {pendingKycs.map((k) => (
                    <tr key={k.id} className="hover:bg-slate-900/50">
                      <td className="p-3 font-bold text-white">{k.id}</td>
                      <td className="p-3">
                        <span className="font-bold text-slate-200 block">{k.userName}</span>
                        <span className="text-[10px] text-slate-500">{k.email}</span>
                      </td>
                      <td className="p-3 text-slate-300">{k.docType}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                          k.copyType.includes("Digital") ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-500/20 text-amber-300"
                        }`}>
                          {k.copyType}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-emerald-400">{k.riskScore}</td>
                      <td className="p-3 text-right">
                        {k.status === "Pending Review" ? (
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleApproveKyc(k.id)}
                              className="px-3 py-1 bg-emerald-500 text-slate-950 font-black rounded-xl text-[10px] hover:bg-emerald-400 cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRejectKyc(k.id)}
                              className="px-3 py-1 bg-red-500/20 text-red-300 font-bold border border-red-500/30 rounded-xl text-[10px] hover:bg-red-500/30 cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className={`font-black text-[10px] uppercase ${k.status === "Approved" ? "text-emerald-400" : "text-red-400"}`}>
                            {k.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: User Database */}
        {activeAdminTab === "users" && (
          <div className="p-6 text-center space-y-2">
            <Users className="w-10 h-10 text-blue-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">Active Registered User Telemetry</h4>
            <p className="text-xs text-slate-400">Total 3,820 accounts verified via Firebase Authentication & Firestore security rules.</p>
          </div>
        )}

      </div>

    </div>
  );
}
