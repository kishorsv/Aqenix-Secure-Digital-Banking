import React, { useState } from "react";
import { Star, Send, Image as ImageIcon, CheckCircle2, MessageSquare, ThumbsUp, Heart, Sparkles } from "lucide-react";

interface FeedbackItem {
  id: string;
  category: string;
  appRating: number;
  comment: string;
  status: "Under Review" | "Planned" | "Resolved";
  createdAt: string;
}

export default function FeedbackHub({ lang = "en" }: { lang?: string }) {
  const [appRating, setAppRating] = useState<number>(5);
  const [supportRating, setSupportRating] = useState<number>(5);
  const [category, setCategory] = useState<string>("Feature Request");
  const [comment, setComment] = useState<string>("");
  const [screenshotName, setScreenshotName] = useState<string | null>(null);

  const [submittedFeedback, setSubmittedFeedback] = useState<FeedbackItem[]>([
    {
      id: "FB-901",
      category: "Feature Request",
      appRating: 5,
      comment: "Please add 1-click UPI Auto-Debit for monthly EMI payments.",
      status: "Planned",
      createdAt: "3 days ago"
    },
    {
      id: "FB-842",
      category: "Usability",
      appRating: 4,
      comment: "Aadhaar e-KYC scan is very fast, but please add dark mode toggle for document preview.",
      status: "Resolved",
      createdAt: "1 week ago"
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment) return;

    const newItem: FeedbackItem = {
      id: `FB-${Math.floor(100 + Math.random() * 900)}`,
      category,
      appRating,
      comment,
      status: "Under Review",
      createdAt: "Just now"
    };

    setSubmittedFeedback([newItem, ...submittedFeedback]);
    setComment("");
    setScreenshotName(null);
    alert("Thank you! Your feedback has been submitted to the product team.");
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-purple-500/20 text-purple-400 rounded-2xl border border-purple-500/40 shadow-lg">
            <Heart className="w-8 h-8 text-pink-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Customer Feedback & Suggestions
              </h2>
              <span className="px-3 py-1 bg-pink-500/20 text-pink-300 border border-pink-500/30 rounded-full text-xs font-black uppercase tracking-widest">
                User-Driven Platform
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Your feedback directly shapes our roadmap. Rate features, report bugs & suggest improvements
            </p>
          </div>
        </div>

        <div className="px-4 py-3 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Earn +50 Reward Points for every feedback submission!</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form (7 Cols) */}
        <div className="lg:col-span-7 p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-5">
          <h3 className="text-sm font-black uppercase text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            <span>Submit Your Feedback</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Rating Stars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-900 rounded-2xl border border-slate-800">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-300 block">App Experience Rating</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setAppRating(star)}
                      className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${star <= appRating ? "fill-amber-400" : "text-slate-700"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-300 block">Customer Support Rating</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSupportRating(star)}
                      className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${star <= supportRating ? "fill-amber-400" : "text-slate-700"}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Select */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Feedback Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-purple-500"
              >
                <option>Feature Request</option>
                <option>Bug Report</option>
                <option>AI Assistant Quality</option>
                <option>Usability & Design</option>
                <option>General Praise</option>
              </select>
            </div>

            {/* Detailed Description */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Your Thoughts / Suggestions</label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What did you like or what can we improve?"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-purple-500 resize-none"
              />
            </div>

            {/* Screenshot upload */}
            <div className="flex items-center justify-between pt-1">
              <label className="cursor-pointer text-xs text-purple-400 hover:text-purple-300 font-bold flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                <span>{screenshotName ? screenshotName : "Attach Screenshot (Optional)"}</span>
                <input
                  type="file"
                  onChange={(e) => e.target.files?.[0] && setScreenshotName(e.target.files[0].name)}
                  className="hidden"
                />
              </label>

              <button
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-slate-950 font-black rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-purple-500/20"
              >
                <Send className="w-4 h-4" />
                <span>Submit Feedback</span>
              </button>
            </div>

          </form>
        </div>

        {/* Right Tracker (5 Cols) */}
        <div className="lg:col-span-5 p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4">
          <h3 className="text-xs font-black uppercase text-slate-400">Your Feedback Status</h3>

          <div className="space-y-3">
            {submittedFeedback.map((item) => (
              <div key={item.id} className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white">{item.id}</span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${
                    item.status === "Planned"
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                      : item.status === "Resolved"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                  }`}>
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-slate-300">{item.comment}</p>
                
                <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1">
                  <span>Category: {item.category}</span>
                  <span>{item.createdAt}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-pink-500/10 border border-pink-500/20 rounded-2xl text-center">
            <p className="text-xs font-black text-pink-300">"Your feedback helps us build the future of AI lending."</p>
          </div>
        </div>

      </div>

    </div>
  );
}
