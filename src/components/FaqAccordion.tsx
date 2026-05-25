import React, { useState } from "react";
import { FAQS } from "../data";
import { HelpCircle, ChevronDown, MessageSquare, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FaqAccordion() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>("faq1");

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  const handleSupportInquiry = () => {
    window.open("mailto:support@creatorvault.co?subject=Inquiry%20regarding%20Creator%20Vault%202026", "_blank");
  };

  return (
    <div id="faq" className="w-full py-20 px-4 bg-luxury-navy border-t border-luxury-border/30">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Header Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Resolving Objections</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </h2>
          <p className="text-sm text-gray-400">
            Got queries about files, updates, format compatibilities, or pricing? Find rapid answers below.
          </p>
        </div>

        {/* FAQs List */}
        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = activeFaqId === faq.id;
            return (
              <div 
                key={faq.id}
                className="rounded-2xl border border-luxury-border/60 bg-slate-900/60 transition-all overflow-hidden"
              >
                {/* Header Click section */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left text-white font-semibold text-sm md:text-base hover:bg-slate-900 transition-colors focus:outline-none"
                >
                  <span className="pr-3 leading-snug">{faq.question}</span>
                  <div className={`h-7 w-7 rounded-full bg-slate-950 border border-luxury-border/60 flex items-center justify-center transition-transform shrink-0 ${isOpen ? "rotate-180 border-gold-400/40 text-gold-400" : "text-gray-400"}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Animated Body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-5 pt-0 border-t border-luxury-border/30 text-xs md:text-sm text-gray-400 leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Unresolved helper banner */}
        <div className="rounded-2xl bg-gradient-to-r from-luxury-navy via-slate-900 to-luxury-navy border border-luxury-border p-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">Have a custom or unique objection?</h4>
            <p className="text-xs text-gray-400">Get instant high-priority email assistance. All tickets answered under 2 hours.</p>
          </div>
          
          <button
            onClick={handleSupportInquiry}
            className="flex items-center gap-1.5 text-xs text-gold-400 font-bold hover:text-gold-300 font-mono transition-colors border border-gold-400/30 rounded-full px-4 py-2 bg-gold-950/20 active:scale-95 shrink-0"
            id="faq-helpdesk-cta"
          >
            <span>Ask Support Desk</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
