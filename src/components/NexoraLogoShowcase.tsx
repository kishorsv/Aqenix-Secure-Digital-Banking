import React, { useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Layers,
  Copy,
  Check,
  Download,
  Eye,
  Sliders,
  Cpu,
  Globe,
  Lock,
  Maximize2,
  RefreshCw,
  Award,
  Circle
} from "lucide-react";

export interface NexoraLogoProps {
  size?: number;
  variant?: "quantum" | "emerald" | "platinum" | "cyber" | "monochrome";
  animated?: boolean;
  glow?: boolean;
  className?: string;
}

export function NexoraLogoSymbol({
  size = 120,
  variant = "quantum",
  animated = true,
  glow = true,
  className = ""
}: NexoraLogoProps) {
  // Unique SVG IDs to prevent conflict if multiple logos are rendered
  const idPrefix = React.useId().replace(/:/g, "");

  // Gradient configurations
  const gradients = {
    quantum: {
      grad1: ["#00F2FE", "#4FACFE", "#0052FF"],
      grad2: ["#00F5A0", "#00D992", "#3B82F6"],
      grad3: ["#7000FF", "#0052FF", "#00F2FE"],
      glowColor: "rgba(0, 242, 254, 0.45)",
      bgOuter: "#05070E"
    },
    emerald: {
      grad1: ["#00F5A0", "#10B981", "#047857"],
      grad2: ["#34D399", "#059669", "#00F2FE"],
      grad3: ["#A7F3D0", "#10B981", "#064E3B"],
      glowColor: "rgba(0, 245, 160, 0.45)",
      bgOuter: "#02110A"
    },
    platinum: {
      grad1: ["#FFFFFF", "#CBD5E1", "#64748B"],
      grad2: ["#F8FAFC", "#94A3B8", "#334155"],
      grad3: ["#E2E8F0", "#64748B", "#1E293B"],
      glowColor: "rgba(255, 255, 255, 0.35)",
      bgOuter: "#0F172A"
    },
    cyber: {
      grad1: ["#FF007A", "#7000FF", "#00F2FE"],
      grad2: ["#00F2FE", "#3B82F6", "#FF007A"],
      grad3: ["#7000FF", "#FF007A", "#00F5A0"],
      glowColor: "rgba(112, 0, 255, 0.5)",
      bgOuter: "#090014"
    },
    monochrome: {
      grad1: ["#FFFFFF", "#E2E8F0", "#94A3B8"],
      grad2: ["#F1F5F9", "#CBD5E1", "#64748B"],
      grad3: ["#E2E8F0", "#94A3B8", "#475569"],
      glowColor: "rgba(255, 255, 255, 0.2)",
      bgOuter: "#000000"
    }
  };

  const currentGrad = gradients[variant] || gradients.quantum;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          {/* Main Quantum Energy Gradient 1 */}
          <linearGradient
            id={`${idPrefix}-grad1`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={currentGrad.grad1[0]} />
            <stop offset="50%" stopColor={currentGrad.grad1[1]} />
            <stop offset="100%" stopColor={currentGrad.grad1[2]} />
          </linearGradient>

          {/* Secondary Energy Loop Gradient 2 */}
          <linearGradient
            id={`${idPrefix}-grad2`}
            x1="100%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={currentGrad.grad2[0]} />
            <stop offset="50%" stopColor={currentGrad.grad2[1]} />
            <stop offset="100%" stopColor={currentGrad.grad2[2]} />
          </linearGradient>

          {/* Metallic Liquid Energy Gradient 3 */}
          <linearGradient
            id={`${idPrefix}-grad3`}
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor={currentGrad.grad3[0]} />
            <stop offset="50%" stopColor={currentGrad.grad3[1]} />
            <stop offset="100%" stopColor={currentGrad.grad3[2]} />
          </linearGradient>

          {/* Soft Glow Filter */}
          {glow && (
            <filter
              id={`${idPrefix}-glow`}
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}

          {/* Volumetric Core Blur Filter */}
          <filter id={`${idPrefix}-coreGlow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Ambient Background Aura */}
        {glow && (
          <circle
            cx="100"
            cy="100"
            r="65"
            fill={currentGrad.grad1[0]}
            opacity="0.22"
            filter={`url(#${idPrefix}-coreGlow)`}
            className={animated ? "animate-pulse" : ""}
          />
        )}

        {/* Outer Parametric Orbit Ring 1 (Quantum Boundary) */}
        <path
          d="M 100, 20 
             C 145, 20  180, 55  180, 100 
             C 180, 145 145, 180 100, 180 
             C 55, 180  20, 145  20, 100 
             C 20, 55   55, 20   100, 20 Z"
          fill="none"
          stroke={`url(#${idPrefix}-grad1)`}
          strokeWidth="3"
          strokeDasharray="8 6"
          opacity="0.4"
          className={animated ? "animate-[spin_20s_linear_infinite]" : ""}
          style={{ transformOrigin: "100px 100px" }}
        />

        {/* Secondary Counter Orbit Ring (Mathematical Precision) */}
        <ellipse
          cx="100"
          cy="100"
          rx="72"
          ry="38"
          fill="none"
          stroke={`url(#${idPrefix}-grad2)`}
          strokeWidth="2.5"
          opacity="0.6"
          transform="rotate(45 100 100)"
          className={animated ? "animate-[spin_15s_linear_infinite_reverse]" : ""}
          style={{ transformOrigin: "100px 100px" }}
        />

        <ellipse
          cx="100"
          cy="100"
          rx="72"
          ry="38"
          fill="none"
          stroke={`url(#${idPrefix}-grad1)`}
          strokeWidth="2.5"
          opacity="0.6"
          transform="rotate(-45 100 100)"
          className={animated ? "animate-[spin_18s_linear_infinite]" : ""}
          style={{ transformOrigin: "100px 100px" }}
        />

        {/* MASTER SYMBOL: Primary Quantum Mobius Energy Loops */}
        {/* Loop A - Upward Sweep */}
        <path
          d="M 100,28 
             C 135,28 168,52 168,88 
             C 168,124 132,148 100,172 
             C 68,148 32,124 32,88 
             C 32,52 65,28 100,28 Z"
          fill="none"
          stroke={`url(#${idPrefix}-grad1)`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={glow ? `url(#${idPrefix}-glow)` : undefined}
        />

        {/* Loop B - Interlocking Infinity Bridge */}
        <path
          d="M 28,100 
             C 28,65 52,32 88,32 
             C 124,32 148,68 172,100 
             C 148,132 124,168 88,168 
             C 52,168 28,135 28,100 Z"
          fill="none"
          stroke={`url(#${idPrefix}-grad2)`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />

        {/* Loop C - Liquid Metal Apex Facet (3D Depth Overlay) */}
        <path
          d="M 100,28
             C 120,40 148,65 148,95
             C 148,120 125,142 100,165
             C 85,150 72,132 72,110
             C 72,80 90,45 100,28 Z"
          fill={`url(#${idPrefix}-grad3)`}
          opacity="0.75"
        />

        {/* Inner Liquid Core Structure (Neural Synergy Nodes) */}
        <g className={animated ? "animate-pulse" : ""}>
          {/* Central Neural Gem */}
          <polygon
            points="100,70 122,100 100,130 78,100"
            fill={`url(#${idPrefix}-grad1)`}
            opacity="0.95"
            filter={glow ? `url(#${idPrefix}-glow)` : undefined}
          />
          <polygon
            points="100,78 114,100 100,122 86,100"
            fill={`url(#${idPrefix}-grad2)`}
            opacity="0.85"
          />

          {/* Precision Quantum Nodes */}
          <circle cx="100" cy="100" r="5" fill="#FFFFFF" />
          <circle cx="100" cy="38" r="3.5" fill={currentGrad.grad1[0]} />
          <circle cx="162" cy="100" r="3.5" fill={currentGrad.grad2[0]} />
          <circle cx="100" cy="162" r="3.5" fill={currentGrad.grad1[1]} />
          <circle cx="38" cy="100" r="3.5" fill={currentGrad.grad2[1]} />
        </g>

        {/* Micro Light Reflections (High-End Polish) */}
        <path
          d="M 92,34 C 96,30 104,30 108,34"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M 158,92 C 162,96 162,104 158,108"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    </div>
  );
}

export default function NexoraLogoShowcase({ lang = "en" }: { lang?: string }) {
  const [selectedVariant, setSelectedVariant] = useState<
    "quantum" | "emerald" | "platinum" | "cyber" | "monochrome"
  >("quantum");
  const [isAnimated, setIsAnimated] = useState(true);
  const [enableGlow, setEnableGlow] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showSpecSheet, setShowSpecSheet] = useState(false);

  const rawSvgCode = `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="nexora-quantum-1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00F2FE"/>
      <stop offset="50%" stop-color="#4FACFE"/>
      <stop offset="100%" stop-color="#0052FF"/>
    </linearGradient>
    <linearGradient id="nexora-quantum-2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#00F5A0"/>
      <stop offset="50%" stop-color="#00D992"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <filter id="nexora-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <circle cx="100" cy="100" r="65" fill="#00F2FE" opacity="0.2" />
  <path d="M 100,28 C 135,28 168,52 168,88 C 168,124 132,148 100,172 C 68,148 32,124 32,88 C 32,52 65,28 100,28 Z" fill="none" stroke="url(#nexora-quantum-1)" stroke-width="10" filter="url(#nexora-glow)" />
  <path d="M 28,100 C 28,65 52,32 88,32 C 124,32 148,68 172,100 C 148,132 124,168 88,168 C 52,168 28,135 28,100 Z" fill="none" stroke="url(#nexora-quantum-2)" stroke-width="8" opacity="0.9" />
  <polygon points="100,70 122,100 100,130 78,100" fill="url(#nexora-quantum-1)" opacity="0.9" />
  <circle cx="100" cy="100" r="5" fill="#FFFFFF"/>
</svg>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(rawSvgCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDownloadSVG = () => {
    const element = document.createElement("a");
    const file = new Blob([rawSvgCode], { type: "image/svg+xml" });
    element.href = URL.createObjectURL(file);
    element.download = "NEXORA_FINANCE_Master_Logo_Symbol.svg";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Hero Header Banner */}
      <div className="p-8 bg-gradient-to-r from-slate-950 via-[#0A0E1A] to-indigo-950/80 border border-cyan-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6 z-10">
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-3xl shadow-xl shadow-cyan-500/10 flex-shrink-0">
            <NexoraLogoSymbol size={72} variant={selectedVariant} animated={isAnimated} glow={enableGlow} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                NEXORA <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400">FINANCE</span>
              </h1>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 rounded-full text-xs font-black uppercase tracking-widest">
                Iconic Brand Masterwork
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1.5 max-w-xl">
              Next-generation AI financial ecosystem identity. Abstract quantum geometry, liquid-metal symmetry, and zero-trust mathematical harmony.
            </p>
          </div>
        </div>

        {/* Quick Action Controls */}
        <div className="flex flex-wrap items-center gap-3 z-10">
          <button
            onClick={handleCopyCode}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
            <span>{copied ? "SVG Code Copied!" : "Copy Vector Code"}</span>
          </button>

          <button
            onClick={handleDownloadSVG}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-black rounded-xl text-xs transition-all shadow-lg shadow-cyan-500/20 hover:scale-105 cursor-pointer flex items-center gap-2"
          >
            <Download className="w-4 h-4 stroke-[2.5px]" />
            <span>Download Master SVG</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 8 Cols: Interactive Preview Stage */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-8 sm:p-12 bg-gradient-to-b from-[#05070E] via-[#0A0E1A] to-[#04060C] border border-slate-800 rounded-[32px] shadow-2xl relative flex flex-col items-center justify-center min-h-[420px]">
            
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none rounded-[32px]" />
            
            {/* Display Symbol */}
            <div className="relative z-10 py-6 transition-transform hover:scale-105 duration-500">
              <NexoraLogoSymbol size={220} variant={selectedVariant} animated={isAnimated} glow={enableGlow} />
            </div>

            {/* Typography Lockup */}
            <div className="text-center space-y-1 mt-4 z-10">
              <h2 className="text-3xl font-black text-white tracking-[0.25em] font-sans">
                NEXORA
              </h2>
              <span className="text-xs font-black tracking-[0.6em] text-cyan-400 uppercase block">
                QUANTUM FINANCIAL INTELLIGENCE
              </span>
            </div>

            {/* Stage Footer Status */}
            <div className="mt-8 pt-4 border-t border-slate-800/80 w-full flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 z-10">
              <div className="flex items-center gap-2">
                <Circle className="w-2 h-2 fill-emerald-400 text-emerald-400 animate-ping" />
                <span>Vector Precision: 100% Scalable SVG</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Zero Cliché Geometry • No Dollar/Bar Icons</span>
              </div>
            </div>
          </div>

          {/* Scalability Matrix Demonstration */}
          <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-4">
            <h3 className="text-sm font-black text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-cyan-400" />
                <span>Multi-Resolution Scalability & Favicon Test</span>
              </span>
              <span className="text-xs text-slate-400 font-normal">16px to 128px</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
              {/* 16px Favicon */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">16px Favicon</span>
                <div className="w-8 h-8 mx-auto bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                  <NexoraLogoSymbol size={16} variant={selectedVariant} animated={false} glow={false} />
                </div>
              </div>

              {/* 32px Navbar Icon */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">32px Nav Bar</span>
                <div className="w-10 h-10 mx-auto bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800">
                  <NexoraLogoSymbol size={32} variant={selectedVariant} animated={isAnimated} glow={enableGlow} />
                </div>
              </div>

              {/* 64px App Launcher */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">64px Mobile Icon</span>
                <div className="w-16 h-16 mx-auto bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-800 shadow-md">
                  <NexoraLogoSymbol size={64} variant={selectedVariant} animated={isAnimated} glow={enableGlow} />
                </div>
              </div>

              {/* 128px Card Header */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">128px Card Feature</span>
                <div className="w-24 h-24 mx-auto bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-800 shadow-lg">
                  <NexoraLogoSymbol size={96} variant={selectedVariant} animated={isAnimated} glow={enableGlow} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Variant Controls & Identity Spec Sheet */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Customization Options */}
          <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-5">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Color Themes & Render Engine</span>
            </h3>

            {/* Variant Switcher */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 block">Gradient Aesthetics:</label>
              <div className="grid grid-cols-1 gap-2 text-xs">
                {[
                  { id: "quantum", label: "Quantum Sapphire & Cyan", color: "from-cyan-400 to-blue-600" },
                  { id: "emerald", label: "Vibrant Emerald & Mint", color: "from-emerald-400 to-teal-600" },
                  { id: "platinum", label: "Platinum Liquid Chrome", color: "from-slate-100 to-slate-400" },
                  { id: "cyber", label: "Cyber Neon Violet", color: "from-pink-500 to-purple-600" },
                  { id: "monochrome", label: "High-Contrast Monochrome", color: "from-white to-zinc-400" }
                ].map((varItem) => (
                  <button
                    key={varItem.id}
                    onClick={() => setSelectedVariant(varItem.id as any)}
                    className={`p-3 rounded-2xl border text-left font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedVariant === varItem.id
                        ? "bg-slate-800 border-cyan-500 text-white shadow-lg"
                        : "bg-slate-950 border-slate-850 text-slate-400 hover:text-white"
                    }`}
                  >
                    <span>{varItem.label}</span>
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${varItem.color}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Animation and Glow Toggles */}
            <div className="pt-2 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">Quantum Energy Motion:</span>
                <button
                  onClick={() => setIsAnimated(!isAnimated)}
                  className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer transition-colors ${
                    isAnimated ? "bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {isAnimated ? "ACTIVE" : "PAUSED"}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">Volumetric Glow Aura:</span>
                <button
                  onClick={() => setEnableGlow(!enableGlow)}
                  className={`px-3 py-1 rounded-xl text-xs font-black cursor-pointer transition-colors ${
                    enableGlow ? "bg-emerald-400 text-slate-950" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {enableGlow ? "ENABLED" : "FLAT"}
                </button>
              </div>
            </div>
          </div>

          {/* Brand Spec Sheet Toggle */}
          <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-4">
            <button
              onClick={() => setShowSpecSheet(!showSpecSheet)}
              className="w-full text-left font-black text-sm text-white flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>Brand Identity Architecture</span>
              </span>
              <span className="text-xs text-cyan-400 font-bold">{showSpecSheet ? "Hide Details" : "View Specs"}</span>
            </button>

            {showSpecSheet && (
              <div className="space-y-3 text-xs text-slate-300 pt-2 border-t border-slate-800 leading-relaxed">
                <div>
                  <strong className="text-white block">1. Conceptual Meaning:</strong>
                  The interlocking Mobius loops represent continuous wealth growth and zero-knowledge data security in an infinite AI ecosystem.
                </div>
                <div>
                  <strong className="text-white block">2. Primary Color Palette:</strong>
                  <ul className="list-disc list-inside text-slate-400 mt-1 space-y-0.5">
                    <li>Electric Sapphire: #0052FF</li>
                    <li>Vibrant Emerald: #00F5A0</li>
                    <li>Holographic Cyan: #00F2FE</li>
                    <li>Midnight Void: #05070E</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-white block">3. Typography Specs:</strong>
                  Plus Jakarta Sans / Inter Display with 0.25em tracking for ultra-premium readability.
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
