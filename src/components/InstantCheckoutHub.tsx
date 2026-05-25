import React, { useState } from "react";
import { Sparkles, Check, Send, ShieldCheck, Heart, Layers, CreditCard, Award, HelpCircle } from "lucide-react";

interface LicensePackage {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  badge: string;
  description: string;
  features: string[];
  colorTheme: "gold" | "blue" | "emerald";
}

interface InstantCheckoutHubProps {
  onOpenCheckout: (price: number, name: string) => void;
}

export default function InstantCheckoutHub({ onOpenCheckout }: InstantCheckoutHubProps) {
  const PACKAGES: LicensePackage[] = [
    {
      id: "solo-creator",
      name: "Solo Creator Standard",
      price: 249,
      originalPrice: 6000,
      badge: "Indie Creator Pass",
      description: "Secure lifelong personal access to the complete 2026 cloud resource set. Download assets as you need.",
      features: [
        "675GB Creative Graphics Bundle",
        "13,000+ Luxury Art & Lifestyle Reels",
        "15,000+ AI Midjourney & ChatGPT prompts",
        "1,000+ Standard Canva & InDesign mockups",
        "Permanent personal cloud storage links"
      ],
      colorTheme: "blue"
    },
    {
      id: "agency-pro",
      name: "Growth Agency Workstation",
      price: 799,
      originalPrice: 15000,
      badge: "Best Seller - Multi-User",
      description: "Permits installation and workspace access for up to 5 team members / workstations.",
      features: [
        "Include everything in Solo Standard pack",
        "Licensed for 5 desktop workstations",
        "Includes corporate commercial contract templates",
        "Premium Agency client onboarding briefs",
        "Priority cloud bandwidth download nodes"
      ],
      colorTheme: "gold"
    },
    {
      id: "reseller-master",
      name: "Enterprise Res resell Pass",
      price: 1499,
      originalPrice: 35000,
      badge: "Passive Income Enabler",
      description: "Gain full commercial resale licenses for major templates inside the Vault. Build your own digital shop.",
      features: [
        "Full Master Resell Rights (MRR/PLR)",
        "Sell select vectors and books on Gumroad/Etsy",
        "Re-brand and re-list course materials",
        "Lifetime support for commercial distribution",
        "Reseller certificate documentation generator"
      ],
      colorTheme: "emerald"
    }
  ];

  const [activePkgId, setActivePkgId] = useState<string>("solo-creator");
  const selectedPkg = PACKAGES.find((p) => p.id === activePkgId) || PACKAGES[0];

  const handleTriggerCheckout = () => {
    onOpenCheckout(selectedPkg.price, `Creator Vault 2026 - ${selectedPkg.name}`);
  };

  return (
    <div id="pricing-selector" className="w-full py-16 px-4 bg-slate-950 text-gray-200 border-y border-luxury-border/40 relative">
      <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto">
        
        {/* Title Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-950/40 border border-blue-500/30 text-blue-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
            <Layers className="h-3.5 w-3.5" />
            <span>Interactive License Selector</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-none">
            Choose Your <span className="text-gold-gradient font-black">Licensing Tier</span>
          </h2>
          <p className="text-xs md:text-sm text-gray-400 max-w-lg mx-auto leading-relaxed">
            Configure your creative scope below. Unlock immediate cloud database delivery tailored exactly to your freelance or studio model.
          </p>
        </div>

        {/* Primary Interactive Board */}
        <div className="grid md:grid-cols-5 gap-6 p-1 bg-slate-900/40 border border-luxury-border/60 rounded-3xl overflow-hidden p-4 md:p-6 shadow-xl">
          
          {/* Left Block: Package Selection Menu (Col-span-2) */}
          <div className="md:col-span-2 space-y-3 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono pl-1">
              Select Package Option
            </span>

            <div className="space-y-2.5">
              {PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setActivePkgId(pkg.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    activePkgId === pkg.id
                      ? "bg-slate-950 border-blue-400/50 shadow-md ring-1 ring-blue-500/10"
                      : "bg-slate-950/40 border-luxury-border/30 hover:border-luxury-border hover:bg-slate-950"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs uppercase font-sans font-black ${
                      pkg.colorTheme === "gold" ? "text-amber-400" :
                      pkg.colorTheme === "emerald" ? "text-emerald-400" : "text-blue-400"
                    }`}>
                      {pkg.name}
                    </span>
                    <span className="text-[8px] text-gray-400 font-mono bg-slate-900/60 px-1.5 py-0.5 rounded border border-luxury-border/30 font-bold uppercase tracking-wide">
                      ₹{pkg.price}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 leading-snug">
                    {pkg.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Right Block: Dynamic Plan Features & Fast Action Checkout Gate (Col-span-3) */}
          <div className="md:col-span-3 rounded-2xl bg-slate-950 border border-luxury-border/80 p-5 flex flex-col justify-between space-y-5">
            
            {/* Simulation Header */}
            <div className="flex items-center justify-between pb-3 border-b border-luxury-border/40 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-blue-400 font-bold">
                <Award className="h-4 w-4 shrink-0" />
                <span className="text-[10px] tracking-wider uppercase font-sans">{selectedPkg.badge}</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-slate-500 line-through">₹{selectedPkg.originalPrice.toLocaleString()}</span>
                <span className="text-xs text-white font-extrabold ml-1.5">₹{selectedPkg.price}</span>
              </div>
            </div>

            {/* Simulated features bullet list */}
            <div className="space-y-2.5 text-left">
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono block">Includes Full Benefits:</span>
              <ul className="space-y-2">
                {selectedPkg.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <span className="h-4.5 w-4.5 rounded-full bg-blue-950/60 flex items-center justify-center text-blue-400 shrink-0 mt-0.5 text-[10px] font-bold border border-blue-900/40">
                      ✓
                    </span>
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instant checkout secure CTA */}
            <div className="pt-2">
              <a
                href="https://cosmofeed.com/"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-white font-black text-xs tracking-widest uppercase transition-all shadow-xl premium-unique-btn premium-pulse-btn cursor-pointer text-center"
                id="prefill-pricing-checkout-cta"
              >
                <CreditCard className="h-4.5 w-4.5 shrink-0" />
                <span>SECURE INSTANT CHECKOUT (₹{selectedPkg.price})</span>
              </a>
            </div>

          </div>
        </div>

        {/* Guaranteed seal */}
        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500 font-mono">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>Average provisioning speed: 10 seconds. Automated lifetime cloud setup.</span>
        </div>

      </div>
    </div>
  );
}
