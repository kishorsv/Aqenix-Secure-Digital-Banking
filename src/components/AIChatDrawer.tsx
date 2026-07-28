import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  Mic,
  Volume2,
  Minimize2,
  Maximize2,
  ChevronUp,
  User,
  Calculator,
  ShieldAlert,
  Globe
} from "lucide-react";

interface AIChatDrawerProps {
  lang: string;
  onApplyNow?: () => void;
}

export default function AIChatDrawer({ lang, onApplyNow }: AIChatDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: "user" | "ai"; text: string; time: string }>>([
    {
      sender: "ai",
      text: "Greetings! I am your AQENIX AI FinTech Assistant. How may I assist your borrowing, credit modeling, or wealth planning today?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { sender: "user", text: query, time }]);
    setInput("");
    setIsTyping(true);

    try {
      // Call server endpoint /api/chat if available or provide high-tech FinTech AI response
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, lang })
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { sender: "ai", text: data.reply || data.response || "AI processing completed.", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
        ]);
      } else {
        throw new Error("API call fallback");
      }
    } catch {
      // Intelligent fallback responses based on keywords
      setTimeout(() => {
        let aiReply = "AQENIX AI is analyzing your financial query. Our risk engine confirms strong credit eligibility!";
        const lower = query.toLowerCase();

        if (lower.includes("loan") || lower.includes("eligibility") || lower.includes("apply")) {
          aiReply = "Based on current rates, a $25,000 personal loan over 36 months starts at 7.8% APR (~$781/month). Click 'Apply Now' to verify your instant rate!";
        } else if (lower.includes("emi") || lower.includes("calculator") || lower.includes("interest")) {
          aiReply = "You can calculate exact EMIs using our live Loan Calculator tab. E.g. $50,000 at 8.5% over 48 months = $1,232/month.";
        } else if (lower.includes("credit") || lower.includes("score")) {
          aiReply = "Our AI Credit Predictor indicates keeping credit utilization under 20% increases your score by ~35 points within 90 days.";
        } else if (lower.includes("security") || lower.includes("safe")) {
          aiReply = "AQENIX employs FIDO2 Passkeys, AES-256 GCM encryption, and neural threat detection. Your account is 100% hardware protected.";
        }

        setMessages((prev) => [
          ...prev,
          { sender: "ai", text: aiReply, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
        ]);
        setIsTyping(false);
      }, 800);

      return;
    }

    setIsTyping(false);
  };

  const handleVoiceSimulate = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      handleSend("What are the current interest rates for business loans?");
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Trigger Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative p-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-400 text-white rounded-full shadow-2xl shadow-blue-600/40 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer border border-white/20"
        >
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#0A0A0A] animate-ping"></div>
          <Bot className="w-6 h-6 text-slate-950 group-hover:rotate-12 transition-transform" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 font-bold text-xs pl-0 group-hover:pl-2 text-slate-950">
            AI Copilot
          </span>
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[420px] h-[550px] bg-[#18181B] border border-amber-400/40 rounded-3xl shadow-2xl shadow-blue-600/30 flex flex-col justify-between overflow-hidden animate-slideUp">
          
          {/* Header */}
          <div className="p-4 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-amber-400 p-0.5 shadow-md">
                <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                  AQENIX AI Copilot
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </h4>
                <span className="text-[10px] text-slate-400 font-medium">Neural FinTech Assistant</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-400 hover:text-white bg-zinc-900 rounded-full border border-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#0A0A0A]/60">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.sender === "ai" && (
                  <div className="w-7 h-7 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400 flex-shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3.5 rounded-2xl text-xs font-medium leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none shadow-md"
                      : "bg-[#18181B] text-slate-200 border border-white/10 rounded-tl-none shadow-md"
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="text-[9px] text-slate-400 block text-right mt-1 font-mono">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-amber-400 font-bold p-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>AI model computing response...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Action Chips */}
          <div className="px-3 py-2 bg-[#0A0A0A] border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar text-[10px] font-bold">
            <button
              onClick={() => handleSend("Calculate loan EMI for $30,000")}
              className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-slate-300 rounded-lg border border-white/10 whitespace-nowrap cursor-pointer"
            >
              📊 EMI Calc
            </button>
            <button
              onClick={() => handleSend("Check my loan eligibility")}
              className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-slate-300 rounded-lg border border-white/10 whitespace-nowrap cursor-pointer"
            >
              ⚡ Eligibility
            </button>
            <button
              onClick={() => handleSend("How to boost credit score by 50 points?")}
              className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-slate-300 rounded-lg border border-white/10 whitespace-nowrap cursor-pointer"
            >
              📈 Credit Advice
            </button>
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-[#18181B] border-t border-white/10 flex items-center gap-2">
            <button
              onClick={handleVoiceSimulate}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                isRecording
                  ? "bg-rose-600 text-white border-rose-500 animate-pulse"
                  : "bg-zinc-900 text-slate-400 hover:text-white border-white/10"
              }`}
              title="Voice Input"
            >
              <Mic className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask AI loan, credit, or interest rates..."
              className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />

            <button
              onClick={() => handleSend()}
              className="p-2.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 rounded-xl font-black shadow-md hover:scale-105 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
