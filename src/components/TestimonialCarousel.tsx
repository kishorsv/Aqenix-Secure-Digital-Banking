import React, { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, Building2 } from "lucide-react";

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "AQENIX transformed our corporate capital allocation. Their AI risk model approved our $250k liquidity line in under 2 minutes at an unmatched rate.",
      author: "Elena Rostova",
      role: "CFO & Founder",
      company: "Aetheria Tech Systems",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      rating: 5,
      badge: "Verified Enterprise User"
    },
    {
      quote: "The Passkey biometric login paired with instant credit trajectory forecasting gives me total peace of mind and complete financial clarity.",
      author: "Marcus Vance",
      role: "Managing Director",
      company: "Vance Global Partners",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
      rating: 5,
      badge: "Verified FinTech Member"
    },
    {
      quote: "I needed urgent commercial expansion financing. The AI Document Scanner verified my tax returns instantly and funds were wired within the hour.",
      author: "Sophia Chen",
      role: "VP of Operations",
      company: "Nexus Logistics Solutions",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      rating: 5,
      badge: "Verified Borrower"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest inline-block">
            Client Endorsements
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Trusted by <span className="text-gradient-gold">FinTech Leaders</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          
          <div className="bg-[#18181B] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden transition-all duration-500">
            
            <Quote className="absolute top-6 right-8 w-20 h-20 text-blue-600/10 pointer-events-none" />

            <div className="space-y-6 relative z-10">
              
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-lg sm:text-2xl font-bold text-slate-100 leading-relaxed italic">
                "{testimonials[currentIndex].quote}"
              </p>

              {/* Author Row */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].author}
                    className="w-14 h-14 rounded-full border-2 border-amber-400 object-cover shadow-lg"
                  />
                  <div>
                    <h4 className="text-base font-black text-white">{testimonials[currentIndex].author}</h4>
                    <span className="text-xs text-slate-400 block font-medium">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{testimonials[currentIndex].badge}</span>
                </div>
              </div>

            </div>

          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
              }
              className="p-3 bg-zinc-900 border border-white/10 rounded-full text-slate-300 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === i ? "w-8 bg-amber-400" : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
              className="p-3 bg-zinc-900 border border-white/10 rounded-full text-slate-300 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
