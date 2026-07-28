import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import {
  Calendar,
  TrendingDown,
  PieChart as PieIcon,
  BarChart3,
  Table as TableIcon,
  Zap,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  Calculator,
  DollarSign,
  Coins,
  Download
} from "lucide-react";
import { Language } from "../types";

interface LoanRepaymentChartsProps {
  loanAmount: number;
  loanTenure: number;
  interestRate: number;
  calculatedEMI: number;
  totalInterest: number;
  totalRepay: number;
  lang: Language;
}

export default function LoanRepaymentCharts({
  loanAmount,
  loanTenure,
  interestRate,
  calculatedEMI,
  totalInterest,
  totalRepay,
  lang
}: LoanRepaymentChartsProps) {
  // Toggle states
  const [scheduleType, setScheduleType] = useState<"monthly" | "yearly">("monthly");
  const [chartMode, setChartMode] = useState<"balance" | "breakdown" | "pie">("balance");
  const [extraPayment, setExtraPayment] = useState<number>(0);
  const [showTable, setShowTable] = useState<boolean>(false);
  const [tableSearch, setTableSearch] = useState<string>("");
  const [showAllRows, setShowAllRows] = useState<boolean>(false);

  // Formatting helpers
  const formatCurrency = (value: number) => {
    if (lang === "hi") {
      return `₹${Math.round(value).toLocaleString()}`;
    }
    return `$${Math.round(value).toLocaleString()}`;
  };

  const labels = {
    en: {
      title: "Loan Repayment Calculator & Amortization",
      subtitle: "Interactive breakdown of principal vs. interest across monthly and yearly schedules",
      monthlySchedule: "Monthly Schedule",
      yearlySchedule: "Yearly Schedule",
      chartView: "Chart View",
      balanceCurve: "Balance Curve",
      breakdownBar: "Principal vs Interest",
      ratioDonut: "Payment Ratio",
      principal: "Principal Amount",
      interest: "Total Interest",
      totalRepay: "Total Repayable",
      monthlyEmi: "Monthly Payment (EMI)",
      yearlyEmi: "Yearly Payment Total",
      extraPaymentTitle: "Extra Pre-Payment Simulator",
      extraPaymentDesc: "See how paying a little extra principal each month shortens your loan and saves interest.",
      extraMonthly: "Extra Monthly Principal",
      monthsSaved: "Months Saved",
      interestSaved: "Interest Saved",
      tableTitle: "Detailed Amortization Table",
      showTable: "Show Amortization Schedule Table",
      hideTable: "Hide Amortization Table",
      searchPlaceholder: "Search period or month...",
      period: "Period",
      totalPayment: "Total Payment",
      principalPaid: "Principal Paid",
      interestPaid: "Interest Paid",
      balance: "Remaining Balance",
      cumInterest: "Cumul. Interest",
      noData: "No matching schedule periods found.",
      showMore: "Show All Rows",
      showLess: "Show Top 12 Rows",
      exportCsv: "Export CSV"
    },
    es: {
      title: "Calculadora de Pago de Préstamo y Amortización",
      subtitle: "Desglose interactivo de capital e interés en calendarios mensuales y anuales",
      monthlySchedule: "Calendario Mensual",
      yearlySchedule: "Calendario Anual",
      chartView: "Vista de Gráfico",
      balanceCurve: "Curva de Saldo",
      breakdownBar: "Capital vs Interés",
      ratioDonut: "Proporción de Pago",
      principal: "Monto del Capital",
      interest: "Interés Total",
      totalRepay: "Total a Pagar",
      monthlyEmi: "Cuota Mensual (EMI)",
      yearlyEmi: "Total de Pago Anual",
      extraPaymentTitle: "Simulador de Pago Extra",
      extraPaymentDesc: "Vea cómo un pago extra mensual acorta su préstamo y ahorra intereses.",
      extraMonthly: "Capital Extra Mensual",
      monthsSaved: "Meses Ahorrados",
      interestSaved: "Interés Ahorrado",
      tableTitle: "Tabla Detallada de Amortización",
      showTable: "Mostrar Tabla de Amortización",
      hideTable: "Ocultar Tabla de Amortización",
      searchPlaceholder: "Buscar período o mes...",
      period: "Período",
      totalPayment: "Pago Total",
      principalPaid: "Capital Pagado",
      interestPaid: "Interés Pagado",
      balance: "Saldo Restante",
      cumInterest: "Interés Acum.",
      noData: "No se encontraron períodos.",
      showMore: "Mostrar Todas las Filas",
      showLess: "Mostrar 12 Primeras Filas",
      exportCsv: "Exportar CSV"
    },
    hi: {
      title: "ऋण पुनर्भुगतान कैलकुलेटर एवं अमोर्टाइजेशन",
      subtitle: "मासिक और वार्षिक अनुसूचियों में मूलधन और ब्याज का इंटरैक्टिव विवरण",
      monthlySchedule: "मासिक अनुसूची",
      yearlySchedule: "वार्षिक अनुसूची",
      chartView: "चार्ट दृश्य",
      balanceCurve: "शेष राशि वक्र",
      breakdownBar: "मूलधन बनाम ब्याज",
      ratioDonut: "भुगतान अनुपात",
      principal: "मूलधन राशि",
      interest: "कुल ब्याज",
      totalRepay: "कुल देय राशि",
      monthlyEmi: "मासिक किश्त (EMI)",
      yearlyEmi: "वार्षिक कुल भुगतान",
      extraPaymentTitle: "अतिरिक्त भुगतान सिमुलेटर",
      extraPaymentDesc: "देखें कि हर महीने थोड़ा अतिरिक्त मूलधन चुकाने से ऋण की अवधि और ब्याज कैसे कम होता है।",
      extraMonthly: "मासिक अतिरिक्त मूलधन",
      monthsSaved: "बचे हुए महीने",
      interestSaved: "बचाया गया ब्याज",
      tableTitle: "विस्तृत अमोर्टाइजेशन तालिका",
      showTable: "अमोर्टाइजेशन तालिका देखें",
      hideTable: "तालिका छिपाएं",
      searchPlaceholder: "अवधि या महीना खोजें...",
      period: "अवधि",
      totalPayment: "कुल भुगतान",
      principalPaid: "चुकाया गया मूलधन",
      interestPaid: "चुकाया गया ब्याज",
      balance: "शेष राशि",
      cumInterest: "संचयी ब्याज",
      noData: "कोई संबंधित अवधि नहीं मिली।",
      showMore: "सभी पंक्तियाँ देखें",
      showLess: "प्रारंभिक 12 पंक्तियाँ देखें",
      exportCsv: "CSV निर्यात करें"
    }
  };

  const text = labels[lang] || labels.en;

  // Monthly Data Calculation with Extra Prepayment
  const monthlyData = useMemo(() => {
    const data = [];
    const monthlyRate = interestRate / 12 / 100;
    let balance = loanAmount;
    let cumInterest = 0;
    let cumPrincipal = 0;

    data.push({
      period: 0,
      label: lang === "hi" ? "शुरुआत" : lang === "es" ? "Inicio" : "Start",
      shortLabel: "0",
      balance: Math.round(balance),
      principalPaid: 0,
      interestPaid: 0,
      totalPayment: 0,
      cumInterest: 0,
      cumPrincipal: 0,
    });

    let month = 1;
    while (balance > 0 && month <= 480) {
      const interest = balance * monthlyRate;
      let totalPay = calculatedEMI + extraPayment;
      let principal = totalPay - interest;

      if (principal > balance) {
        principal = balance;
        totalPay = principal + interest;
      }

      balance -= principal;
      if (balance < 0) balance = 0;

      cumInterest += interest;
      cumPrincipal += principal;

      data.push({
        period: month,
        label: `${lang === "hi" ? "महीना" : lang === "es" ? "Mes" : "Month"} ${month}`,
        shortLabel: `M${month}`,
        balance: Math.round(balance),
        principalPaid: Math.round(principal),
        interestPaid: Math.round(interest),
        totalPayment: Math.round(totalPay),
        cumInterest: Math.round(cumInterest),
        cumPrincipal: Math.round(cumPrincipal),
      });

      if (balance <= 0) break;
      month++;
    }

    return data;
  }, [loanAmount, loanTenure, interestRate, calculatedEMI, extraPayment, lang]);

  // Aggregate into Yearly Schedule Data
  const yearlyData = useMemo(() => {
    const yearly = [];
    let currentYear = 1;
    let yearPrincipal = 0;
    let yearInterest = 0;
    let yearPayment = 0;

    const months = monthlyData.filter((d) => d.period > 0);

    months.forEach((m, idx) => {
      yearPrincipal += m.principalPaid;
      yearInterest += m.interestPaid;
      yearPayment += m.totalPayment;

      const isYearEnd = (idx + 1) % 12 === 0 || idx === months.length - 1;
      if (isYearEnd) {
        yearly.push({
          period: currentYear,
          label: `${lang === "hi" ? "वर्ष" : lang === "es" ? "Año" : "Year"} ${currentYear}`,
          shortLabel: `Y${currentYear}`,
          balance: m.balance,
          principalPaid: Math.round(yearPrincipal),
          interestPaid: Math.round(yearInterest),
          totalPayment: Math.round(yearPayment),
          cumInterest: m.cumInterest,
          cumPrincipal: m.cumPrincipal,
        });
        currentYear++;
        yearPrincipal = 0;
        yearInterest = 0;
        yearPayment = 0;
      }
    });

    return yearly;
  }, [monthlyData, lang]);

  // Current active chart dataset based on Monthly vs Yearly selection
  const activeScheduleData = scheduleType === "monthly" ? monthlyData : yearlyData;

  // Extra Payment Impact Metrics
  const extraPayoffMonths = monthlyData.length - 1;
  const monthsSaved = Math.max(0, loanTenure - extraPayoffMonths);
  const extraTotalInterest = monthlyData[monthlyData.length - 1]?.cumInterest || 0;
  const interestSaved = Math.max(0, totalInterest - extraTotalInterest);

  // Pie Chart Breakdown Data
  const pieData = [
    {
      name: text.principal,
      value: loanAmount,
      color: "#10b981" // Emerald-500
    },
    {
      name: text.interest,
      value: extraPayment > 0 ? extraTotalInterest : totalInterest,
      color: "#3b82f6" // Blue-500
    }
  ];

  // Filtered rows for the Amortization Table
  const tableData = useMemo(() => {
    const raw = scheduleType === "monthly" ? monthlyData.filter((d) => d.period > 0) : yearlyData;
    if (!tableSearch.trim()) return raw;
    const term = tableSearch.toLowerCase();
    return raw.filter(
      (r) =>
        r.label.toLowerCase().includes(term) ||
        r.period.toString().includes(term) ||
        r.balance.toString().includes(term)
    );
  }, [scheduleType, monthlyData, yearlyData, tableSearch]);

  const displayedTableData = showAllRows ? tableData : tableData.slice(0, 12);

  const presetExtraPayments = lang === "hi" ? [0, 500, 1000, 2500, 5000] : [0, 50, 100, 250, 500];

  const handleExportCSV = () => {
    const headers = [
      "Period (Month)",
      "Label",
      "Total Payment",
      "Principal Paid",
      "Interest Paid",
      "Remaining Balance",
      "Cumulative Interest",
      "Cumulative Principal"
    ];

    const rows = monthlyData.map((row) => [
      row.period,
      `"${row.label}"`,
      row.totalPayment,
      row.principalPaid,
      row.interestPaid,
      row.balance,
      row.cumInterest,
      row.cumPrincipal
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `loan_repayment_schedule_${loanAmount}_${loanTenure}m.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
      
      {/* Header & Main Schedule Toggle Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-800/50">
              <Calculator className="w-5 h-5 stroke-[2.2px]" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                {text.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {text.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Schedule Mode Switcher: Monthly vs Yearly */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="p-1 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-center shadow-inner">
            <button
              type="button"
              onClick={() => setScheduleType("monthly")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                scheduleType === "monthly"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/60 dark:border-slate-700"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{text.monthlySchedule}</span>
            </button>
            <button
              type="button"
              onClick={() => setScheduleType("yearly")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                scheduleType === "yearly"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm border border-slate-200/60 dark:border-slate-700"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-500" />
              <span>{text.yearlySchedule}</span>
            </button>
          </div>

          {/* Chart Mode Switcher */}
          <div className="p-1 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-center shadow-inner">
            <button
              type="button"
              onClick={() => setChartMode("balance")}
              className={`p-1.5 rounded-xl text-xs font-extrabold transition-all ${
                chartMode === "balance"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
              title={text.balanceCurve}
            >
              <TrendingDown className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setChartMode("breakdown")}
              className={`p-1.5 rounded-xl text-xs font-extrabold transition-all ${
                chartMode === "breakdown"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
              title={text.breakdownBar}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setChartMode("pie")}
              className={`p-1.5 rounded-xl text-xs font-extrabold transition-all ${
                chartMode === "pie"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
              title={text.ratioDonut}
            >
              <PieIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Export CSV Button */}
          <button
            id="export-csv-btn-top"
            type="button"
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-extrabold transition-all shadow-2xs hover:shadow-sm cursor-pointer"
            title={text.exportCsv}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{text.exportCsv}</span>
          </button>
        </div>
      </div>

      {/* Overview Stat Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-2xl border border-slate-200/70 dark:border-slate-800/80 shadow-2xs">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {scheduleType === "monthly" ? text.monthlyEmi : text.yearlyEmi}
          </p>
          <p className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 mt-1">
            {scheduleType === "monthly"
              ? formatCurrency(calculatedEMI + extraPayment)
              : formatCurrency((calculatedEMI + extraPayment) * 12)}
          </p>
          {extraPayment > 0 && scheduleType === "monthly" && (
            <p className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              +{formatCurrency(extraPayment)} extra
            </p>
          )}
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-2xl border border-slate-200/70 dark:border-slate-800/80 shadow-2xs">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {text.principal}
          </p>
          <p className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(loanAmount)}
          </p>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-2xl border border-slate-200/70 dark:border-slate-800/80 shadow-2xs">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {text.interest}
          </p>
          <p className="text-base sm:text-lg font-black text-blue-600 dark:text-blue-400 mt-1">
            {formatCurrency(extraPayment > 0 ? extraTotalInterest : totalInterest)}
          </p>
          {extraPayment > 0 && interestSaved > 0 && (
            <p className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              Saved {formatCurrency(interestSaved)}
            </p>
          )}
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-950/60 rounded-2xl border border-slate-200/70 dark:border-slate-800/80 shadow-2xs">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {text.totalRepay}
          </p>
          <p className="text-base sm:text-lg font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {formatCurrency(loanAmount + (extraPayment > 0 ? extraTotalInterest : totalInterest))}
          </p>
        </div>
      </div>

      {/* Interactive Extra Payment Simulator Banner */}
      <div className="p-4 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-emerald-500/10 border border-blue-200/60 dark:border-blue-900/50 rounded-2xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 text-white rounded-lg shadow-sm">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                {text.extraPaymentTitle}
              </h5>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                {text.extraPaymentDesc}
              </p>
            </div>
          </div>

          {extraPayment > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 rounded-full text-[10px] font-extrabold flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-500" />
                {text.monthsSaved}: {monthsSaved} {lang === "hi" ? "महीने" : lang === "es" ? "meses" : "m"}
              </span>
              <span className="px-2.5 py-1 bg-blue-500/15 border border-blue-500/30 text-blue-700 dark:text-blue-300 rounded-full text-[10px] font-extrabold flex items-center gap-1">
                <Coins className="w-3 h-3 text-blue-500" />
                {text.interestSaved}: {formatCurrency(interestSaved)}
              </span>
            </div>
          )}
        </div>

        {/* Preset extra payment pills */}
        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {text.extraMonthly}:
          </span>
          {presetExtraPayments.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setExtraPayment(preset)}
              className={`px-3 py-1 rounded-xl text-xs font-extrabold border transition-all ${
                extraPayment === preset
                  ? "bg-blue-600 text-white border-blue-600 shadow-xs scale-105"
                  : "bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950"
              }`}
            >
              {preset === 0 ? "+$0" : `+${formatCurrency(preset)}`}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Chart Visualizations */}
      <div className="bg-white/70 dark:bg-slate-950/50 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {chartMode === "balance"
                ? `${text.balanceCurve} (${scheduleType === "monthly" ? text.monthlySchedule : text.yearlySchedule})`
                : chartMode === "breakdown"
                ? `${text.breakdownBar} (${scheduleType === "monthly" ? text.monthlySchedule : text.yearlySchedule})`
                : text.ratioDonut}
            </h5>
          </div>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full font-bold">
            {activeScheduleData.length - 1} {scheduleType === "monthly" ? (lang === "hi" ? "महीने" : lang === "es" ? "Meses" : "Months") : (lang === "hi" ? "वर्ष" : lang === "es" ? "Años" : "Years")}
          </span>
        </div>

        {/* 1. Balance Trend Area Chart */}
        {chartMode === "balance" && (
          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeScheduleData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.15)" />
                <XAxis
                  dataKey="shortLabel"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 10, fontWeight: "bold" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) =>
                    lang === "hi" ? `₹${Math.round(val / 1000)}k` : `$${Math.round(val / 1000)}k`
                  }
                  tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 10, fontWeight: "bold" }}
                />
                <Tooltip
                  formatter={(value: any) => [formatCurrency(Number(value)), text.balance]}
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "14px",
                    color: "#fff",
                    fontSize: "11px",
                    fontWeight: "bold",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.4)"
                  }}
                  labelStyle={{ color: "#38bdf8", fontWeight: "extrabold", marginBottom: "4px" }}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorBalanceGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 2. Principal vs Interest Breakdown Stacked Bar Chart */}
        {chartMode === "breakdown" && (
          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activeScheduleData.filter((d) => d.period > 0)}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.15)" />
                <XAxis
                  dataKey="shortLabel"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 10, fontWeight: "bold" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) =>
                    lang === "hi" ? `₹${Math.round(val / 1000)}k` : `$${Math.round(val / 1000)}k`
                  }
                  tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 10, fontWeight: "bold" }}
                />
                <Tooltip
                  formatter={(value: any, name: any) => [
                    formatCurrency(Number(value)),
                    name === "principalPaid" ? text.principalPaid : text.interestPaid
                  ]}
                  contentStyle={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "14px",
                    color: "#fff",
                    fontSize: "11px",
                    fontWeight: "bold",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.4)"
                  }}
                />
                <Legend
                  formatter={(value) =>
                    value === "principalPaid" ? (
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{text.principalPaid}</span>
                    ) : (
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{text.interestPaid}</span>
                    )
                  }
                />
                <Bar dataKey="principalPaid" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="interestPaid" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 3. Payment Ratio Donut Pie Chart */}
        {chartMode === "pie" && (
          <div className="h-64 sm:h-72 w-full flex flex-col sm:flex-row items-center justify-around gap-4">
            <div className="h-56 w-56 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any) => [formatCurrency(Number(value)), ""]}
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "11px",
                      fontWeight: "bold"
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">
                  Total Pay
                </span>
                <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white mt-1">
                  {formatCurrency(loanAmount + (extraPayment > 0 ? extraTotalInterest : totalInterest))}
                </span>
              </div>
            </div>

            <div className="space-y-3 w-full sm:w-auto">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                <div>
                  <p className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                    {text.principal}
                  </p>
                  <p className="text-sm font-black text-slate-900 dark:text-slate-100">
                    {formatCurrency(loanAmount)} (
                    {(
                      (loanAmount /
                        (loanAmount + (extraPayment > 0 ? extraTotalInterest : totalInterest))) *
                      100
                    ).toFixed(1)}
                    %)
                  </p>
                </div>
              </div>

              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-blue-500" />
                <div>
                  <p className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                    {text.interest}
                  </p>
                  <p className="text-sm font-black text-slate-900 dark:text-slate-100">
                    {formatCurrency(extraPayment > 0 ? extraTotalInterest : totalInterest)} (
                    {(
                      ((extraPayment > 0 ? extraTotalInterest : totalInterest) /
                        (loanAmount + (extraPayment > 0 ? extraTotalInterest : totalInterest))) *
                      100
                    ).toFixed(1)}
                    %)
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Accordion Toggle for Detailed Amortization Table */}
      <div className="border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-white/50 dark:bg-slate-950/40">
        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className="w-full p-4 flex items-center justify-between text-left font-extrabold text-slate-900 dark:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg">
              <TableIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs sm:text-sm">{text.tableTitle}</span>
              <span className="block text-[10px] text-slate-400 font-normal mt-0.5">
                {scheduleType === "monthly" ? "Month-by-month principal and interest breakdown" : "Yearly consolidated principal and interest schedule"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-bold">
            <span>{showTable ? text.hideTable : text.showTable}</span>
            {showTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {showTable && (
          <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3.5 bg-white dark:bg-slate-950">
            {/* Search Filter input */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder={text.searchPlaceholder}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <span className="text-[10px] text-slate-400 font-bold">
                  Showing {displayedTableData.length} of {tableData.length} periods
                </span>

                <button
                  id="export-csv-btn-table"
                  type="button"
                  onClick={handleExportCSV}
                  className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{text.exportCsv}</span>
                </button>
              </div>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800/80">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-extrabold uppercase text-[9px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-3.5 py-2.5">{text.period}</th>
                    <th className="px-3.5 py-2.5">{text.totalPayment}</th>
                    <th className="px-3.5 py-2.5 text-emerald-600 dark:text-emerald-400">{text.principalPaid}</th>
                    <th className="px-3.5 py-2.5 text-blue-600 dark:text-blue-400">{text.interestPaid}</th>
                    <th className="px-3.5 py-2.5 text-right">{text.balance}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium text-slate-800 dark:text-slate-200">
                  {displayedTableData.length > 0 ? (
                    displayedTableData.map((row) => (
                      <tr key={row.period} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-slate-100">{row.label}</td>
                        <td className="px-3.5 py-2 font-bold">{formatCurrency(row.totalPayment)}</td>
                        <td className="px-3.5 py-2 font-bold text-emerald-600 dark:text-emerald-400">
                          {formatCurrency(row.principalPaid)}
                        </td>
                        <td className="px-3.5 py-2 font-bold text-blue-600 dark:text-blue-400">
                          {formatCurrency(row.interestPaid)}
                        </td>
                        <td className="px-3.5 py-2 font-black text-right text-slate-900 dark:text-slate-100">
                          {formatCurrency(row.balance)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center py-6 text-slate-400 italic">
                        {text.noData}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Show More / Show Less Button */}
            {tableData.length > 12 && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllRows(!showAllRows)}
                  className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-extrabold transition-colors"
                >
                  {showAllRows ? text.showLess : `${text.showMore} (${tableData.length})`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

