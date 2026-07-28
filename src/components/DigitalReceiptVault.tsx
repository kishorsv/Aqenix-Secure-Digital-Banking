import React, { useState } from "react";
import {
  FileText,
  Search,
  Folder,
  Tag,
  Star,
  Download,
  Share2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  ShieldCheck,
  Eye,
  Plus,
  Trash2,
  Copy,
  Lock,
  Zap,
  Filter
} from "lucide-react";

export default function DigitalReceiptVault({ lang = "en" }: { lang?: string }) {
  const [selectedFolder, setSelectedFolder] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  const [receipts, setReceipts] = useState([
    {
      id: "REC-101",
      title: "July 2026 Personal Loan EMI Receipt",
      category: "EMI Receipts",
      folder: "Loans",
      amount: "$420.00",
      date: "July 24, 2026",
      favorite: true,
      tags: ["EMI", "Verified", "Paid"],
      ocrText: "Aqenix Loan ID #LN-9042. EMI Payment Received $420.00 via Auto-Debit. Auth ID: 8849201. Transaction status: SUCCESS.",
      missingInfo: false,
      isDuplicate: false,
      digitallySigned: true,
      verificationStatus: "Verified 256-bit Cloud Encrypted"
    },
    {
      id: "REC-102",
      title: "AWS Infrastructure Cloud Bill - June 2026",
      category: "Invoices",
      folder: "Bills",
      amount: "$145.00",
      date: "June 30, 2026",
      favorite: false,
      tags: ["AWS", "Tax Deductible"],
      ocrText: "Amazon Web Services LLC. Invoice #INV-883921. Total: $145.00. Tax Paid: $12.32. Payment via Visa **** 4921.",
      missingInfo: false,
      isDuplicate: false,
      digitallySigned: true,
      verificationStatus: "Verified 256-bit Cloud Encrypted"
    },
    {
      id: "REC-103",
      title: "Q2 2026 Income Tax Filing Receipt (ITR-V)",
      category: "Tax Receipts",
      folder: "Tax",
      amount: "$1,250.00",
      date: "July 15, 2026",
      favorite: true,
      tags: ["Tax", "Govt Verified", "Official"],
      ocrText: "Income Tax Department. E-Filing Acknowledgment Number: 994820194. Tax Paid: $1,250. Status: Processed.",
      missingInfo: false,
      isDuplicate: false,
      digitallySigned: true,
      verificationStatus: "Verified 256-bit Cloud Encrypted"
    },
    {
      id: "REC-104",
      title: "Home Insurance Policy Premium Receipt",
      category: "Bills",
      folder: "Insurance",
      amount: "$280.00",
      date: "May 10, 2026",
      favorite: false,
      tags: ["Insurance", "Annual"],
      ocrText: "Aqenix Secure Property Insurance Policy #POL-88392. Annual Premium Paid $280.00. Valid thru May 2027.",
      missingInfo: false,
      isDuplicate: false,
      digitallySigned: true,
      verificationStatus: "Verified 256-bit Cloud Encrypted"
    },
    {
      id: "REC-105",
      title: "Draft Vehicle Registration Renewal Bill",
      category: "Bills",
      folder: "Personal",
      amount: "$95.00",
      date: "July 20, 2026",
      favorite: false,
      tags: ["Draft", "Pending Signature"],
      ocrText: "Department of Motor Vehicles. Registration Fee $95.00. Missing Owner Signature Block.",
      missingInfo: true,
      isDuplicate: true,
      digitallySigned: false,
      verificationStatus: "Flagged: Missing Digital Signature & Duplicate Scan"
    }
  ]);

  const folders = ["All", "Loans", "Bills", "Tax", "Insurance", "Personal"];

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setReceipts(
      receipts.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r))
    );
  };

  const handleExportPDF = (doc: any) => {
    setToastNotice(`PDF Export generated for "${doc.title}"! File downloaded.`);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const handleShareEmail = (doc: any) => {
    setToastNotice(`Document link & encrypted copy sent via email for "${doc.title}"!`);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const filteredReceipts = receipts.filter((r) => {
    const matchesFolder = selectedFolder === "All" || r.folder === selectedFolder;
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.ocrText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFavorite = !onlyFavorites || r.favorite;
    return matchesFolder && matchesSearch && matchesFavorite;
  });

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 z-10">
          <div className="p-4 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/40 shadow-lg">
            <FileText className="w-8 h-8 text-blue-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Digital Receipt Vault & AI Doc Assistant
              </h2>
              <span className="px-3 py-1 bg-blue-400/20 text-blue-300 border border-blue-400/30 rounded-full text-xs font-black uppercase tracking-widest">
                OCR Search & Vault
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Store payment receipts, EMI proofs, invoices, and tax bills with full OCR search, classification, & duplicate checks.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 z-10">
          <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            256-Bit Cloud Storage
          </span>
        </div>
      </div>

      {toastNotice && (
        <div className="p-4 bg-blue-500/20 border border-blue-500/40 text-blue-300 rounded-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-blue-400" />
          <span>{toastNotice}</span>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search OCR text, titles, or tags..."
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Folder Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {folders.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFolder(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                selectedFolder === f
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-950 text-slate-400 hover:text-white"
              }`}
            >
              <Folder className="w-3.5 h-3.5" />
              <span>{f}</span>
            </button>
          ))}

          <button
            onClick={() => setOnlyFavorites(!onlyFavorites)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              onlyFavorites
                ? "bg-amber-500 text-slate-950 font-black"
                : "bg-slate-950 text-slate-400 hover:text-white"
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Favorites</span>
          </button>
        </div>
      </div>

      {/* Grid: Document List & AI OCR Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Cols: Receipts List */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex justify-between items-center text-xs text-slate-400 font-bold px-1">
            <span>Vault Documents ({filteredReceipts.length})</span>
            <span>Click any item for AI OCR Inspection</span>
          </div>

          {filteredReceipts.length === 0 ? (
            <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800 space-y-2">
              <FileText className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400">No receipt or document found matching filters.</p>
            </div>
          ) : (
            filteredReceipts.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedDoc?.id === doc.id
                    ? "bg-blue-950/60 border-blue-500 shadow-lg shadow-blue-500/10"
                    : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                } flex items-center justify-between gap-3`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-blue-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-black text-white">{doc.title}</h4>
                      {doc.missingInfo && (
                        <span className="px-1.5 py-0.5 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded text-[9px] font-bold">
                          Missing Info
                        </span>
                      )}
                      {doc.isDuplicate && (
                        <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded text-[9px] font-bold">
                          Duplicate Scan
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                      <span className="font-bold text-slate-300">{doc.amount}</span>
                      <span>•</span>
                      <span>{doc.date}</span>
                      <span>•</span>
                      <span className="bg-slate-800 px-1.5 py-0.2 rounded text-slate-300">{doc.folder}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => toggleFavorite(doc.id, e)}
                    className="p-2 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <Star
                      className={`w-4 h-4 ${doc.favorite ? "fill-amber-400 text-amber-400" : ""}`}
                    />
                  </button>
                  <Eye className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right 5 Cols: AI Document Assistant & Inspection Details */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-base font-black text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>AI Document Assistant & OCR Inspector</span>
          </h3>

          {selectedDoc ? (
            <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase text-blue-400 tracking-wider block">
                    {selectedDoc.category}
                  </span>
                  <h4 className="text-sm font-black text-white">{selectedDoc.title}</h4>
                </div>
                <span className="text-sm font-black text-emerald-400">{selectedDoc.amount}</span>
              </div>

              {/* Status Checks */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Digitally Signed:</span>
                  <span className={`font-bold flex items-center gap-1 ${selectedDoc.digitallySigned ? "text-emerald-400" : "text-amber-400"}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {selectedDoc.digitallySigned ? "Verified e-Signature" : "Signature Pending"}
                  </span>
                </div>

                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">Duplicate Check:</span>
                  <span className={`font-bold ${selectedDoc.isDuplicate ? "text-rose-400" : "text-emerald-400"}`}>
                    {selectedDoc.isDuplicate ? "Duplicate Scan Detected" : "Unique Document"}
                  </span>
                </div>

                <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">
                    AI OCR Extracted Text:
                  </span>
                  <p className="text-[11px] text-slate-300 font-mono bg-slate-900 p-2 rounded border border-slate-800 leading-relaxed">
                    {selectedDoc.ocrText}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => handleExportPDF(selectedDoc)}
                  className="py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF Export</span>
                </button>

                <button
                  onClick={() => handleShareEmail(selectedDoc)}
                  className="py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Email Share</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
              <Eye className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400">Select any document from the vault to inspect AI OCR extractions and digital signature metadata.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
