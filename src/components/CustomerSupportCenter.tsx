import React, { useState } from "react";
import {
  MessageSquare,
  PhoneCall,
  Mail,
  Video,
  Clock,
  Send,
  Paperclip,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  User,
  ShieldCheck,
  Search,
  ChevronRight,
  Sparkles,
  MessageCircle
} from "lucide-react";

interface SupportTicket {
  id: string;
  category: string;
  subject: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
  assignedAgent: string;
  estimatedResolution: string;
  messages: { sender: string; text: string; time: string; isAgent?: boolean }[];
}

export default function CustomerSupportCenter({ lang = "en" }: { lang?: string }) {
  const [activeChannel, setActiveChannel] = useState<string>("ticket");
  const [ticketCategory, setTicketCategory] = useState<string>("Loan Disbursement");
  const [ticketPriority, setTicketPriority] = useState<"Low" | "Medium" | "High" | "Urgent">("Medium");
  const [ticketSubject, setTicketSubject] = useState<string>("");
  const [ticketDescription, setTicketDescription] = useState<string>("");
  const [attachedFile, setAttachedFile] = useState<string | null>(null);

  // Callback modal state
  const [callbackPhone, setCallbackPhone] = useState<string>("");
  const [callbackTime, setCallbackTime] = useState<string>("10:00 AM - 12:00 PM");
  const [callbackSubmitted, setCallbackSubmitted] = useState<boolean>(false);

  // Simulated active tickets
  const [tickets, setTickets] = useState<SupportTicket[]>([
    {
      id: "TKT-8492",
      category: "Loan Disbursement",
      subject: "Verification status for Aadhaar upload",
      priority: "Medium",
      status: "In Progress",
      createdAt: "Today at 09:15 AM",
      assignedAgent: "Sarah Jenkins (Senior Compliance Specialist)",
      estimatedResolution: "Within 2 Hours",
      messages: [
        { sender: "You", text: "My e-Aadhaar was uploaded successfully but the status says 'Pending Manual Review'.", time: "09:15 AM" },
        { sender: "Sarah J.", text: "Hello! I am verifying your e-Aadhaar digital signature right now. Everything looks good!", time: "09:20 AM", isAgent: true }
      ]
    },
    {
      id: "TKT-7102",
      category: "Repayment / EMI",
      subject: "Auto-debit setup confirmation",
      priority: "Low",
      status: "Resolved",
      createdAt: "Yesterday",
      assignedAgent: "Automated AI Agent",
      estimatedResolution: "Resolved",
      messages: [
        { sender: "You", text: "Can I enable UPI Auto-Pay for my monthly EMI?", time: "Yesterday" },
        { sender: "Aqenix AI", text: "Yes! Your UPI Auto-Pay mandate has been registered successfully.", time: "Yesterday", isAgent: true }
      ]
    }
  ]);

  const [selectedTicketId, setSelectedTicketId] = useState<string>(tickets[0].id);
  const [replyText, setReplyText] = useState<string>("");

  const activeTicket = tickets.find((t) => t.id === selectedTicketId) || tickets[0];

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketDescription) return;

    const newTicket: SupportTicket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      category: ticketCategory,
      subject: ticketSubject,
      priority: ticketPriority,
      status: "Open",
      createdAt: "Just now",
      assignedAgent: "Aqenix Support Queue",
      estimatedResolution: "Within 1 Hour",
      messages: [
        { sender: "You", text: ticketDescription, time: "Just now" }
      ]
    };

    setTickets([newTicket, ...tickets]);
    setSelectedTicketId(newTicket.id);
    setTicketSubject("");
    setTicketDescription("");
    setAttachedFile(null);
    alert(`Support Ticket ${newTicket.id} has been submitted successfully!`);
  };

  const handleSendReply = () => {
    if (!replyText.trim()) return;

    const updatedTickets = tickets.map((t) => {
      if (t.id === selectedTicketId) {
        return {
          ...t,
          messages: [
            ...t.messages,
            { sender: "You", text: replyText, time: "Just now" }
          ]
        };
      }
      return t;
    });

    setTickets(updatedTickets);
    setReplyText("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0].name);
    }
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-500/20 text-blue-400 rounded-2xl border border-blue-500/40 shadow-lg">
            <HelpCircle className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                24/7 Enterprise Support Center
              </h2>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-black uppercase tracking-widest">
                Average Wait &lt; 2 Mins
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Multi-channel support: AI Copilot, Live Chat, WhatsApp, Priority Callbacks & Ticket Manager
            </p>
          </div>
        </div>
      </div>

      {/* Omnichannel Quick Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        <button
          onClick={() => setActiveChannel("ticket")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            activeChannel === "ticket"
              ? "bg-blue-600/20 border-blue-500 text-white shadow-lg shadow-blue-600/20"
              : "bg-slate-950/80 border-slate-800 text-slate-300 hover:bg-slate-900"
          }`}
        >
          <MessageSquare className="w-5 h-5 text-blue-400 mb-2" />
          <span className="text-xs font-extrabold block">Support Tickets</span>
          <span className="text-[10px] text-slate-400">Track & Reply</span>
        </button>

        <a
          href="https://wa.me/18001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 rounded-2xl text-left transition-all cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 text-emerald-400 mb-2" />
          <span className="text-xs font-extrabold block text-white">WhatsApp</span>
          <span className="text-[10px] text-slate-400">Instant Chat</span>
        </a>

        <button
          onClick={() => setActiveChannel("callback")}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            activeChannel === "callback"
              ? "bg-amber-600/20 border-amber-500 text-white shadow-lg shadow-amber-600/20"
              : "bg-slate-950/80 border-slate-800 text-slate-300 hover:bg-slate-900"
          }`}
        >
          <PhoneCall className="w-5 h-5 text-amber-400 mb-2" />
          <span className="text-xs font-extrabold block">Call Back</span>
          <span className="text-[10px] text-slate-400">Schedule Phone Call</span>
        </button>

        <a
          href="mailto:support@aqenix.ai"
          className="p-4 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 rounded-2xl text-left transition-all cursor-pointer"
        >
          <Mail className="w-5 h-5 text-indigo-400 mb-2" />
          <span className="text-xs font-extrabold block text-white">Email</span>
          <span className="text-[10px] text-slate-400">support@aqenix.ai</span>
        </a>

        <button
          onClick={() => alert("Initiating Video Verification Call with Senior Compliance Agent...")}
          className="p-4 bg-slate-950/80 hover:bg-slate-900 border border-slate-800 rounded-2xl text-left transition-all cursor-pointer"
        >
          <Video className="w-5 h-5 text-purple-400 mb-2" />
          <span className="text-xs font-extrabold block text-white">Video KYC</span>
          <span className="text-[10px] text-slate-400">Human Verification</span>
        </button>

        <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl text-left">
          <Clock className="w-5 h-5 text-emerald-400 mb-2" />
          <span className="text-xs font-extrabold block text-white">Status</span>
          <span className="text-[10px] text-emerald-400 font-bold">100% Systems Operational</span>
        </div>

      </div>

      {/* Main Support Grid */}
      {activeChannel === "callback" ? (
        
        /* Schedule Callback Form */
        <div className="max-w-xl mx-auto p-6 bg-slate-950/90 border border-slate-800 rounded-3xl space-y-4">
          <h3 className="text-base font-black text-white flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-amber-400" />
            <span>Request a Human Specialist Call Back</span>
          </h3>

          {callbackSubmitted ? (
            <div className="p-6 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h4 className="text-sm font-black text-white">Call Scheduled Successfully!</h4>
              <p className="text-xs text-slate-300">
                Our support expert will reach out to <strong className="text-white">{callbackPhone}</strong> between <strong className="text-amber-300">{callbackTime}</strong>.
              </p>
              <button
                onClick={() => { setCallbackSubmitted(false); setActiveChannel("ticket"); }}
                className="mt-3 px-4 py-2 bg-slate-800 text-xs font-bold text-white rounded-xl hover:bg-slate-700"
              >
                Back to Tickets
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setCallbackSubmitted(true); }} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={callbackPhone}
                  onChange={(e) => setCallbackPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Preferred Call Window</label>
                <select
                  value={callbackTime}
                  onChange={(e) => setCallbackTime(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-amber-500"
                >
                  <option>Immediately (Next Available Agent)</option>
                  <option>10:00 AM - 12:00 PM</option>
                  <option>02:00 PM - 04:00 PM</option>
                  <option>06:00 PM - 08:00 PM</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-xl text-xs shadow-lg transition-all"
              >
                Confirm Call Request
              </button>
            </form>
          )}
        </div>

      ) : (

        /* Ticket System: Left Column (Create & List) + Right Column (Active Ticket Thread) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Create Ticket & List (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Create Ticket Box */}
            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
              <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <span>Create New Support Ticket</span>
              </h3>

              <form onSubmit={handleCreateTicket} className="space-y-3">
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400">Category</label>
                    <select
                      value={ticketCategory}
                      onChange={(e) => setTicketCategory(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2 text-xs text-white outline-none"
                    >
                      <option>Loan Disbursement</option>
                      <option>Repayment / EMI</option>
                      <option>KYC Verification</option>
                      <option>Technical Bug</option>
                      <option>Billing & Interest</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400">Priority</label>
                    <select
                      value={ticketPriority}
                      onChange={(e) => setTicketPriority(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2 text-xs text-white outline-none"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400">Subject</label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Brief description of the issue"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400">Message Details</label>
                  <textarea
                    required
                    rows={3}
                    value={ticketDescription}
                    onChange={(e) => setTicketDescription(e.target.value)}
                    placeholder="Describe your query in detail..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                {/* File Upload Attachment */}
                <div className="flex items-center justify-between pt-1">
                  <label className="cursor-pointer text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1.5">
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>{attachedFile ? attachedFile : "Attach File / Screenshot"}</span>
                    <input type="file" onChange={handleFileUpload} className="hidden" />
                  </label>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit</span>
                  </button>
                </div>

              </form>
            </div>

            {/* Existing Tickets List */}
            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-3">
              <h3 className="text-xs font-black uppercase text-slate-400">Your Ticket History</h3>

              <div className="space-y-2">
                {tickets.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTicketId(t.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all flex justify-between items-center cursor-pointer ${
                      selectedTicketId === t.id
                        ? "bg-slate-900 border-blue-500/50 shadow-md"
                        : "bg-slate-900/50 border-slate-800/80 hover:bg-slate-900"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-white">{t.id}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          t.status === "In Progress" ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/20 text-emerald-300"
                        }`}>
                          {t.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-medium truncate max-w-[200px] mt-0.5">{t.subject}</p>
                    </div>

                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Active Ticket Thread (7 Cols) */}
          <div className="lg:col-span-7 p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-6 flex flex-col justify-between min-h-[500px]">
            
            {/* Header */}
            <div className="space-y-2 border-b border-slate-800 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-white">{activeTicket.id}</span>
                  <span className="px-2.5 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full text-xs font-bold">
                    {activeTicket.category}
                  </span>
                </div>
                <span className="text-xs text-slate-400">Est. Resolution: <strong className="text-emerald-400">{activeTicket.estimatedResolution}</strong></span>
              </div>

              <h4 className="text-sm font-bold text-slate-200">{activeTicket.subject}</h4>
              <p className="text-[11px] text-slate-400">Assigned Agent: <strong className="text-slate-300">{activeTicket.assignedAgent}</strong></p>
            </div>

            {/* Chat Messages */}
            <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2">
              {activeTicket.messages.map((m, idx) => (
                <div key={idx} className={`flex flex-col ${m.isAgent ? "items-start" : "items-end"}`}>
                  <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs space-y-1 ${
                    m.isAgent
                      ? "bg-slate-900 border border-slate-800 text-slate-200"
                      : "bg-blue-600 text-white shadow-md"
                  }`}>
                    <div className="flex justify-between items-center gap-4 text-[10px] opacity-75 font-bold">
                      <span>{m.sender}</span>
                      <span>{m.time}</span>
                    </div>
                    <p className="leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply Input Box */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendReply()}
                placeholder="Type your message reply..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 text-xs text-white outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSendReply}
                className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl cursor-pointer transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}
