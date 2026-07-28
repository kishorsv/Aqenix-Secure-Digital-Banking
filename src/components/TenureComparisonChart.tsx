import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from "recharts";
import {
  Clock,
  TrendingUp,
  Coins,
  Check,
  Layers,
  BarChart2,
  ArrowRight,
  Info,
  Sparkles,
  Percent
} from "lucide-react";
import { Language } from "../types";

interface TenureComparisonChartProps {
  loanAmount: number;
  currentTenure: number;
  interestRate: number;
  onSelectTenure: (tenure: number) => void;
  lang: Language;
}

export default function TenureComparisonChart({
  loanAmount,
  currentTenure,
  interestRate,
  onSelectTenure,
  lang
}: TenureComparisonChartProps) {
  const [chartMode, setChartMode] = useState<"sideBySide" | "stacked">("sideBySide");

  // Standard tenure options in months
  const tenureOptions = [3, 6, 12, 18, 24, 30, 36, 48, 60];

  const formatCurrency = (value: number) => {
    if (lang === "hi") {
      return `₹${value.toLocaleString()}`;
    }
    return `$${value.toLocaleString()}`;
  };

  const formatShortCurrency = (value: number) => {
    const symbol = lang === "hi" ? "₹" : "$";
    if (value >= 100000) {
      return `${symbol}${(value / 1000).toFixed(0)}k`;
    }
    if (value >= 1000) {
      return `${symbol}${(value / 1000).toFixed(1)}k`;
    }
    return `${symbol}${value}`;
  };

  // Translations
  const labels = {
    en: {
      title: "Loan Tenure Comparison Chart",
      subtitle: "Side-by-side visualization of Principal vs. Interest across tenure options",
      desc: "Analyze how loan duration impacts your monthly EMI and cumulative interest cost. Click any bar or card below to update your application tenure.",
      principalLabel: "Principal Amount",
      interestLabel: "Total Interest",
      payableLabel: "Total Payable",
      emiLabel: "Monthly EMI",
      sideBySide: "Side-by-Side",
      stacked: "Stacked Split",
      selectedTenure: "Active Tenure",
      selectBtn: "Select Tenure",
      tradeoffTitle: "Tenure Trade-off Insight",
      tradeoffShort: "Shorter duration results in higher monthly EMI but saves significantly on total interest.",
      tradeoffLong: "Longer duration lowers your monthly payment burden but increases total interest paid over time."
    },
    es: {
      title: "Gráfico Comparativo de Plazos de Préstamo",
      subtitle: "Visualización en paralelo de Capital vs. Interés según el plazo",
      desc: "Analice cómo la duración del préstamo afecta su EMI mensual y el costo total de intereses. Haga clic en cualquier barra para actualizar su plazo.",
      principalLabel: "Monto Principal",
      interestLabel: "Interés Total",
      payableLabel: "Total a Pagar",
      emiLabel: "EMI Mensual",
      sideBySide: "Lado a Lado",
      stacked: "Apilado",
      selectedTenure: "Plazo Activo",
      selectBtn: "Seleccionar Plazo",
      tradeoffTitle: "Análisis del Plazo",
      tradeoffShort: "Una menor duración genera un EMI mensual más alto pero ahorra significativamente en intereses.",
      tradeoffLong: "Una mayor duración reduce el pago mensual pero aumenta los intereses totales pagados."
    },
    hi: {
      title: "ऋण अवधि तुलना चार्ट",
      subtitle: "विभिन्न ऋण अवधियों में मूलधन बनाम ब्याज का पक्ष-दर-पक्ष विश्लेषण",
      desc: "विश्लेषण करें कि ऋण की अवधि आपकी मासिक EMI और कुल ब्याज लागत को कैसे प्रभावित करती है। अपनी अवधि अद्यतन करने के लिए किसी भी बार पर क्लिक करें।",
      principalLabel: "मूलधन राशि",
      interestLabel: "कुल ब्याज",
      payableLabel: "कुल देय राशि",
      emiLabel: "मासिक किश्त (EMI)",
      sideBySide: "पक्ष-दर-पक्ष",
      stacked: "स्टैक्ड स्प्लिट",
      selectedTenure: "सक्रिय अवधि",
      selectBtn: "अवधि चुनें",
      tradeoffTitle: "अवधि तुलना अंतर्दृष्टि",
      tradeoffShort: "कम अवधि से मासिक EMI अधिक होती है, लेकिन कुल ब्याज में महत्वपूर्ण बचत होती है।",
      tradeoffLong: "लंबी अवधि से मासिक भुगतान कम होता है, लेकिन कुल ब्याज लागत बढ़ जाती है।"
    }
  };

  const text = labels[lang] || labels.en;

  // Calculate chart data for all tenure options
  const chartData = useMemo(() => {
    return tenureOptions.map((months) => {
      const monthlyRate = interestRate / 12 / 100;
      let emi = 0;
      let totalRepay = loanAmount;
      let totalInterest = 0;

      if (monthlyRate === 0) {
        emi = loanAmount / months;
      } else {
        emi =
          (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
        totalRepay = emi * months;
        totalInterest = totalRepay - loanAmount;
      }

      const isSelected = months === currentTenure;

      return {
        tenure: months,
        label: `${months} ${lang === "hi" ? "माह" : lang === "es" ? "Mes" : "Mos"}`,
        principal: Math.round(loanAmount),
        interest: Math.round(totalInterest),
        totalPayable: Math.round(totalRepay),
        emi: Math.round(emi),
        interestPercentage: Math.round((totalInterest / totalRepay) * 100),
        isSelected
      };
    });
  }, [loanAmount, interestRate, currentTenure, lang]);

  // Active item metrics
  const activeMetrics = useMemo(() => {
    return chartData.find((d) => d.tenure === currentTenure) || chartData[2];
  }, [chartData, currentTenure]);

  // Shortest & Longest for comparative insights
  const shortest = chartData[0];
  const longest = chartData[chartData.length - 1];
  const interestSavings = longest.interest - shortest.interest;

  // Custom Tooltip Renderer
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 dark:bg-slate-950/95 text-white p-3.5 rounded-2xl shadow-xl border border-slate-700/80 text-xs backdrop-blur-md max-w-xs space-y-2">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="font-extrabold text-blue-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              {data.label} ({data.tenure} Months)
            </span>
            {data.isSelected && (
              <span className="bg-emerald-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                Active
              </span>
            )}
          </div>

          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between text-slate-300">
              <span>{text.emiLabel}:</span>
              <span className="font-extrabold text-blue-300">{formatCurrency(data.emi)}/mo</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>{text.principalLabel}:</span>
              <span className="font-bold">{formatCurrency(data.principal)}</span>
            </div>
            <div className="flex justify-between text-purple-400">
              <span>{text.interestLabel}:</span>
              <span className="font-bold">{formatCurrency(data.interest)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-1 font-bold text-white">
              <span>{text.payableLabel}:</span>
              <span className="text-emerald-300">{formatCurrency(data.totalPayable)}</span>
            </div>
          </div>

          <p className="text-[9px] text-slate-400 italic pt-1 border-t border-slate-800/80">
            💡 Click to apply {data.tenure}-month tenure to active loan.
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100 dark:border-slate-800/80">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full"></span>
            {text.title}
          </h3>
          <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 mt-0.5 font-medium">
            {text.subtitle}
          </p>
        </div>

        {/* View Mode Toggle Controls */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl self-start sm:self-auto">
          <button
            id="tenure-chart-mode-sidebyside"
            onClick={() => setChartMode("sideBySide")}
            className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
              chartMode === "sideBySide"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-3xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
          >
            <BarChart2 className="w-3 h-3" />
            {text.sideBySide}
          </button>
          <button
            id="tenure-chart-mode-stacked"
            onClick={() => setChartMode("stacked")}
            className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
              chartMode === "stacked"
                ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-3xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            }`}
          >
            <Layers className="w-3 h-3" />
            {text.stacked}
          </button>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {text.desc}
      </p>

      {/* Main Recharts Bar Chart Container */}
      <div className="bg-slate-50/60 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 15, right: 10, left: -15, bottom: 20 }}
              onClick={(state: any) => {
                if (state && state.activePayload && state.activePayload.length) {
                  const clickedTenure = state.activePayload[0].payload.tenure;
                  onSelectTenure(clickedTenure);
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b8" opacity={0.15} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={{ stroke: "#cbd5e1" }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val) => formatShortCurrency(val)}
                tick={{ fontSize: 10, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ fontSize: "11px", paddingBottom: "10px" }}
              />

              {chartMode === "sideBySide" ? (
                <>
                  {/* Principal Bar Side-By-Side */}
                  <Bar
                    dataKey="principal"
                    name={text.principalLabel}
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                    cursor="pointer"
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-principal-${index}`}
                        fill={entry.isSelected ? "#059669" : "#10b981"}
                        opacity={entry.isSelected ? 1 : 0.85}
                        stroke={entry.isSelected ? "#047857" : "none"}
                        strokeWidth={entry.isSelected ? 2 : 0}
                      />
                    ))}
                  </Bar>

                  {/* Interest Bar Side-By-Side */}
                  <Bar
                    dataKey="interest"
                    name={text.interestLabel}
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                    cursor="pointer"
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-interest-${index}`}
                        fill={entry.isSelected ? "#4f46e5" : "#6366f1"}
                        opacity={entry.isSelected ? 1 : 0.85}
                        stroke={entry.isSelected ? "#4338ca" : "none"}
                        strokeWidth={entry.isSelected ? 2 : 0}
                      />
                    ))}
                  </Bar>
                </>
              ) : (
                <>
                  {/* Stacked Bars */}
                  <Bar
                    dataKey="principal"
                    name={text.principalLabel}
                    stackId="a"
                    fill="#10b981"
                    cursor="pointer"
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-stacked-p-${index}`}
                        fill={entry.isSelected ? "#059669" : "#10b981"}
                        opacity={entry.isSelected ? 1 : 0.85}
                      />
                    ))}
                  </Bar>
                  <Bar
                    dataKey="interest"
                    name={text.interestLabel}
                    stackId="a"
                    fill="#8b5cf6"
                    radius={[6, 6, 0, 0]}
                    cursor="pointer"
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-stacked-i-${index}`}
                        fill={entry.isSelected ? "#7c3aed" : "#8b5cf6"}
                        opacity={entry.isSelected ? 1 : 0.85}
                      />
                    ))}
                  </Bar>
                </>
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-200/50 dark:border-slate-800">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Click any bar above to switch active loan tenure
          </span>
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            Active: <strong className="text-blue-600 dark:text-blue-400">{currentTenure} Months</strong> ({formatCurrency(activeMetrics.emi)}/mo)
          </span>
        </div>
      </div>

      {/* Quick Tenure Selection Cards Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2">
        {chartData.map((item) => {
          const isSelected = item.tenure === currentTenure;
          return (
            <button
              key={item.tenure}
              id={`tenure-option-btn-${item.tenure}`}
              onClick={() => onSelectTenure(item.tenure)}
              className={`p-2 rounded-2xl border text-center transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-600 ring-4 ring-blue-500/20 shadow-md scale-[1.03]"
                  : "bg-white/70 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-900"
              }`}
            >
              <div>
                <span
                  className={`text-[9px] font-black uppercase tracking-wider block ${
                    isSelected ? "text-blue-100" : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {item.tenure} Mos
                </span>
                <span
                  className={`text-xs font-black block mt-0.5 ${
                    isSelected ? "text-white" : "text-slate-800 dark:text-slate-100"
                  }`}
                >
                  {formatShortCurrency(item.emi)}
                </span>
              </div>

              <div className="mt-1.5 pt-1 border-t border-current/10 text-[8px] font-semibold">
                <span className={isSelected ? "text-blue-100" : "text-purple-600 dark:text-purple-400"}>
                  Int: {formatShortCurrency(item.interest)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Trade-off Insight Box */}
      <div className="p-4 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-950/30 dark:to-purple-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h5 className="font-extrabold text-blue-900 dark:text-blue-200">
              {text.tradeoffTitle}: Save {formatCurrency(interestSavings)} with shorter tenure
            </h5>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
              Choosing <strong>{shortest.tenure} months</strong> vs <strong>{longest.tenure} months</strong> saves{" "}
              <strong className="text-emerald-600 dark:text-emerald-400">{formatCurrency(interestSavings)}</strong> in total interest payments!
            </p>
          </div>
        </div>

        <button
          id="select-shortest-tenure-btn"
          onClick={() => onSelectTenure(shortest.tenure)}
          className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[11px] font-bold shadow-sm whitespace-nowrap flex items-center gap-1 self-end sm:self-auto cursor-pointer"
        >
          Opt for {shortest.tenure} Mos
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
