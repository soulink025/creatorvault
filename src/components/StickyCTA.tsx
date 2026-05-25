import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Flame } from "lucide-react";

interface StickyCTAProps {
  onOpenCheckout?: (price: number, name: string) => void;
}

export default function StickyCTA({ onOpenCheckout }: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling past 650px (beyond hero fold)
      if (window.scrollY > 650) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleStickyInquiry = () => {
    if (onOpenCheckout) {
      onOpenCheckout(249, "Creator Vault 2026 - Solo Creator Standard");
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 25 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 font-sans block"
        >
          <div className="mx-auto max-w-4xl rounded-2xl bg-slate-900/95 border border-gold-400/30 p-3.5 md:p-4 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4">
            
            {/* Left Block: Product & Price Info (scannable) */}
            <div className="flex items-center gap-3 text-left">
              <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-400">
                <Flame className="h-5 w-5 animate-pulse" />
              </div>
              
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm md:text-base text-white">
                    Creator Vault 2026
                  </span>
                  <span className="hidden xs:inline-flex items-center gap-1 text-[9px] uppercase font-bold font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/50 text-emerald-400">
                    Only INR 249
                  </span>
                </div>
                <p className="text-[10px] md:text-xs text-gray-400 mt-0.5">
                  Limited offer: <strong className="text-amber-400">12 Copies Left</strong> at Launch Price
                </p>
              </div>
            </div>

            {/* Right Block: Instant Checkout Direct Action Button */}
            <div className="flex gap-2 shrink-0">
              <a
                href="https://cosmofeed.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl text-white font-black text-[11px] md:text-xs px-3.5 md:px-5 py-2.5 transition-all shadow-xl premium-unique-btn premium-pulse-btn cursor-pointer shrink-0"
                id="sticky-bottom-instant-cta"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-200"></span>
                </span>
                <Sparkles className="h-3 w-3 shrink-0 text-gold-400" />
                <span>SECURE BUY</span>
              </a>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
