import React from "react";
import { Sparkles, ShieldCheck } from "lucide-react";

interface NavbarProps {
  onOpenCheckout?: (price: number, name: string) => void;
}

export default function Navbar({ onOpenCheckout }: NavbarProps) {
  const handleStartInquiry = () => {
    if (onOpenCheckout) {
      onOpenCheckout(249, "Creator Vault 2026 - Solo Creator Standard");
    } else {
      const el = document.getElementById("pricing-selector");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-3">
      <div className="mx-auto max-w-7xl flex items-center justify-between rounded-full bg-luxury-navy/80 border border-luxury-border/60 px-4 md:px-5 lg:px-8 py-2 md:py-2.5 backdrop-blur-md">
        
        {/* Brand logo as home link */}
        <a href="#" className="flex flex-col select-none group focus:outline-none">
          <span className="font-sans font-extrabold text-base md:text-md lg:text-lg tracking-tight text-white block group-hover:text-blue-400 transition-colors">
            CREATOR<span className="text-blue-400 font-bold group-hover:text-white transition-colors">VAULT</span>
          </span>
          <span className="text-[8px] uppercase tracking-widest text-amber-400/90 font-mono block -mt-1 font-extrabold">
            2026 EDITION
          </span>
        </a>

        {/* Desktop / Tablet Navigation Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-[11px] md:text-xs uppercase tracking-wider font-medium text-slate-400">
          <a href="#problem" className="hover:text-white transition-colors">Why Vault</a>
          <a href="#contents" className="hover:text-white transition-colors">What's Inside</a>
          <a href="#calculator" className="hover:text-white transition-colors">ROI Calculator</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Success Stories</a>
          <a href="#faq" className="hover:text-white transition-colors font-medium">FAQ</a>
        </nav>

        {/* Top CTA Actions */}
        <div className="flex items-center gap-2">
          <a
            href="https://cosmofeed.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 md:gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-[11px] md:text-xs px-3.5 md:px-4 py-2 transition-all shadow-md active:scale-95 cursor-pointer border border-white/10 shrink-0"
            id="nav-checkout-trigger"
            title="Proceed to payment / checkout"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            <span>Secure Buy</span>
          </a>
        </div>
      </div>
    </header>
  );
}
