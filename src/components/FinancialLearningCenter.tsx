import React, { useState } from "react";
import {
  BookOpen,
  Award,
  CheckCircle2,
  PlayCircle,
  HelpCircle,
  Sparkles,
  ShieldAlert,
  CreditCard,
  PieChart,
  DollarSign,
  TrendingUp,
  FileText,
  ChevronRight,
  Lock,
  RotateCcw
} from "lucide-react";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export default function FinancialLearningCenter({ lang = "en" }: { lang?: string }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeQuizId, setActiveQuizId] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(["Financial Novice"]);

  const categories = [
    "All",
    "Budgeting",
    "Saving",
    "Borrowing",
    "Credit Scores",
    "EMI Planning",
    "Fraud Prevention",
    "Tax & Investments"
  ];

  const modules = [
    {
      id: 1,
      category: "Credit Scores",
      title: "Demystifying Credit Scores: How 750+ Saves You Thousands",
      readTime: "4 min read",
      type: "Article",
      badgeReward: "Credit Master",
      summary: "Learn how repayment history, credit utilization, and hard inquiries dictate your interest rate and loan eligibility.",
      quiz: [
        {
          question: "What percentage of your credit score is determined by payment history?",
          options: ["10%", "35%", "50%", "70%"],
          correctIndex: 1,
          explanation: "Payment history is the single largest factor, accounting for approximately 35% of your total credit score."
        },
        {
          question: "What is the recommended maximum credit utilization ratio?",
          options: ["10%", "30%", "60%", "90%"],
          correctIndex: 1,
          explanation: "Keeping credit utilization below 30% signals responsible credit management to lenders."
        },
        {
          question: "Does checking your own credit score lower your score?",
          options: ["Yes, significantly", "Yes, by 5 points", "No, it is a soft inquiry", "Only if done on mobile"],
          correctIndex: 2,
          explanation: "Checking your own score is a soft inquiry and has zero impact on your credit score."
        }
      ]
    },
    {
      id: 2,
      category: "EMI Planning",
      title: "The Math Behind Compound Interest & EMI Repayments",
      readTime: "5 min read",
      type: "Interactive Guide",
      badgeReward: "EMI Ninja",
      summary: "Understand how principal vs interest shifts during your loan tenure and how prepayments drastically cut overall interest.",
      quiz: [
        {
          question: "In the early months of a loan EMI, what makes up the larger portion?",
          options: ["Principal component", "Interest component", "Processing fee", "Tax deduction"],
          correctIndex: 1,
          explanation: "In reducing balance loans, early EMIs primarily pay off interest because the outstanding principal balance is highest."
        },
        {
          question: "How does making a single annual extra EMI payment help?",
          options: ["It reduces loan tenure by years", "It increases interest rate", "It cancels the loan", "It incurs penalties"],
          correctIndex: 0,
          explanation: "Making extra principal prepayments goes 100% towards reducing principal balance, significantly shortening tenure."
        },
        {
          question: "What does APR stand for in borrowing?",
          options: ["Annual Percentage Rate", "Approved Payment Ratio", "Asset Protection Reserve", "Applied Penalty Rate"],
          correctIndex: 0,
          explanation: "APR represents the total annual cost of borrowing, including interest and processing fees."
        }
      ]
    },
    {
      id: 3,
      category: "Fraud Prevention",
      title: "Digital Loan Fraud & Phishing Prevention Guide",
      readTime: "3 min read",
      type: "Security Alert",
      badgeReward: "Budget Sentinel",
      summary: "Spot rogue lending apps, unverified APK links, fake OTP calls, and identity theft red flags.",
      quiz: [
        {
          question: "Should a legitimate lender ever ask for your OTP or bank password?",
          options: ["Yes, during verification", "Only over WhatsApp", "Never under any circumstances", "Only if you ask first"],
          correctIndex: 2,
          explanation: "Legitimate institutions will NEVER request your confidential OTP, PIN, or password."
        },
        {
          question: "What is a major red flag of a illegal loan application?",
          options: ["Demanding upfront processing fee before loan disbursement", "Requesting Aadhaar/PAN KYC", "Offering loan agreement PDF", "Having SSL encryption"],
          correctIndex: 0,
          explanation: "Illegal scam apps often demand advance 'processing fees' before disappearing without disbursing funds."
        },
        {
          question: "How can you verify an app is genuine on Aqenix?",
          options: ["Check verified digital signatures and HTTPS connection", "Forward OTP to random number", "Click unknown links", "Use rooted phones"],
          correctIndex: 0,
          explanation: "Always ensure you are using verified app stores and encrypted HTTPS web connections."
        }
      ]
    }
  ];

  const filteredModules = activeCategory === "All"
    ? modules
    : modules.filter((m) => m.category === activeCategory);

  const startQuiz = (moduleId: number) => {
    setActiveQuizId(moduleId);
    setUserAnswers([]);
    setQuizScore(null);
  };

  const handleSelectAnswer = (qIndex: number, optionIndex: number) => {
    const updated = [...userAnswers];
    updated[qIndex] = optionIndex;
    setUserAnswers(updated);
  };

  const handleCompleteQuiz = (m: typeof modules[0]) => {
    let score = 0;
    m.quiz.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctIndex) {
        score += 1;
      }
    });

    setQuizScore(score);

    if (score === m.quiz.length) {
      if (!unlockedBadges.includes(m.badgeReward)) {
        setUnlockedBadges([...unlockedBadges, m.badgeReward]);
      }
    }
  };

  return (
    <div className="w-full space-y-8 text-slate-100">
      
      {/* Banner */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-teal-950 via-slate-900 to-blue-950 border border-teal-500/30 rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-teal-500/20 text-teal-400 rounded-2xl border border-teal-500/40 shadow-lg">
            <BookOpen className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Financial Learning Center ("Learn Finance")
              </h2>
              <span className="px-3 py-1 bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full text-xs font-black uppercase tracking-widest">
                Interactive Academy
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
              Master credit scores, interest rate optimization, fraud defense & unlock achievement badges
            </p>
          </div>
        </div>

        {/* Unlocked Badges Bar */}
        <div className="p-3 bg-slate-900/90 rounded-2xl border border-slate-800 text-xs flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <div>
            <span className="text-slate-400 block font-bold text-[10px]">Unlocked Badges:</span>
            <div className="flex flex-wrap gap-1 mt-0.5">
              {unlockedBadges.map((b) => (
                <span key={b} className="px-2 py-0.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded text-[10px] font-black">
                  🏆 {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-teal-500 text-slate-950 font-black shadow-lg shadow-teal-500/20"
                : "bg-slate-950/80 text-slate-300 border border-slate-800 hover:bg-slate-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Learning Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredModules.map((m) => {
          const isQuizActive = activeQuizId === m.id;

          return (
            <div key={m.id} className="p-6 bg-slate-950/80 border border-slate-800 rounded-3xl space-y-4 flex flex-col justify-between">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full text-[10px] font-black uppercase">
                    {m.category}
                  </span>
                  <span className="text-[10px] text-slate-400">{m.readTime}</span>
                </div>

                <h3 className="text-base font-black text-white leading-snug">{m.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{m.summary}</p>
              </div>

              {/* Quiz Container or Action Button */}
              {isQuizActive ? (
                <div className="p-4 bg-slate-900 border border-teal-500/30 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-black text-teal-400">Knowledge Quiz ({m.quiz.length} Questions)</span>
                    <button
                      onClick={() => setActiveQuizId(null)}
                      className="text-[10px] text-slate-400 hover:text-white"
                    >
                      Close
                    </button>
                  </div>

                  {quizScore !== null ? (
                    <div className="text-center space-y-2 py-2">
                      <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
                      <h4 className="text-sm font-black text-white">Quiz Completed!</h4>
                      <p className="text-xs text-slate-300">
                        Score: <strong className="text-emerald-400">{quizScore} / {m.quiz.length}</strong>
                      </p>
                      {quizScore === m.quiz.length ? (
                        <p className="text-xs font-black text-amber-400">
                          🎉 Perfect score! Badge Unlocked: <strong>{m.badgeReward}</strong>
                        </p>
                      ) : (
                        <button
                          onClick={() => startQuiz(m.id)}
                          className="px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded-lg hover:bg-slate-700"
                        >
                          Retry Quiz
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {m.quiz.map((q, qIdx) => (
                        <div key={qIdx} className="space-y-2">
                          <p className="text-xs font-bold text-white">{qIdx + 1}. {q.question}</p>
                          <div className="space-y-1">
                            {q.options.map((opt, optIdx) => (
                              <button
                                key={optIdx}
                                onClick={() => handleSelectAnswer(qIdx, optIdx)}
                                className={`w-full text-left p-2 rounded-xl text-[11px] border transition-all ${
                                  userAnswers[qIdx] === optIdx
                                    ? "bg-teal-600 text-white border-teal-400"
                                    : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={() => handleCompleteQuiz(m)}
                        disabled={userAnswers.length < m.quiz.length}
                        className="w-full py-2 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-black rounded-xl text-xs transition-all cursor-pointer"
                      >
                        Submit Quiz Answers
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-amber-400 font-bold flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>Reward: {m.badgeReward}</span>
                  </span>

                  <button
                    onClick={() => startQuiz(m.id)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Take Quiz</span>
                    <ChevronRight className="w-3.5 h-3.5 text-teal-400" />
                  </button>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
