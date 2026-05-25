import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import MockupShowcase from "./components/MockupShowcase";
import VaultExplorer from "./components/VaultExplorer";
import SavingsCalculator from "./components/SavingsCalculator";
import InstantCheckoutHub from "./components/InstantCheckoutHub";
import CheckoutModal from "./components/CheckoutModal";
import Testimonials from "./components/Testimonials";
import IncomeProof from "./components/IncomeProof";
import FaqAccordion from "./components/FaqAccordion";
import StickyCTA from "./components/StickyCTA";

import { 
  Flame, 
  Clock, 
  ShieldCheck, 
  Compass, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Download, 
  Palette, 
  BrainCircuit, 
  Workflow, 
  TrendingUp, 
  FileText, 
  CheckCircle, 
  Award,
  Users,
  MessageSquare,
  AlertTriangle,
  HelpCircle,
  Copy,
  Check
} from "lucide-react";

export default function App() {
  // Setup simulated live remaining licenses countdown (FOMO)
  const [remainingKeys, setRemainingKeys] = useState<number>(14);

  useEffect(() => {
    // Decrease remaining vault keys slightly over time to simulate live orders
    const interval = setInterval(() => {
      setRemainingKeys((prev) => {
        if (prev <= 3) return 3; // cap at 3 to preserve real urgency without going to 0
        return prev - 1;
      });
    }, 120000); // every 2 minutes
    return () => clearInterval(interval);
  }, []);

  const [checkoutParams, setCheckoutParams] = useState({ price: 249, name: "Creator Vault 2026" });
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleOpenCheckout = (price: number = 249, name: string = "Creator Vault 2026") => {
    window.open("https://cosmofeed.com/", "_blank");
  };

  return (
    <div className="relative min-h-screen bg-luxury-navy text-gray-200 selection:bg-gold-400 selection:text-slate-950 mesh-bg font-sans pb-16">
      
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-luxury-gold/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-[800px] right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[1200px] left-1/3 w-[450px] h-[450px] rounded-full bg-gold-400/5 blur-[150px] pointer-events-none" />

      {/* FIXED STICKY NAVIGATION BAR */}
      <Navbar onOpenCheckout={handleOpenCheckout} />

      {/* ======================================= */}
      {/* 1. HERO SECTION                         */}
      {/* ======================================= */}
      <section className="relative px-4 sm:px-6 md:px-8 pt-8 pb-16 md:py-16 lg:py-24 mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Hero Left Copy (Col-span 7) */}
          <div className="md:col-span-7 space-y-5 text-center md:text-left">
            
            {/* Promo Live Announcement Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-950/40 border border-gold-400/30 text-gold-300 text-xs font-semibold font-mono tracking-wide uppercase mx-auto md:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-400"></span>
              </span>
              <span>Launch Special Ends This Week</span>
            </div>

            {/* HERO Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
              Unlock the Ultimate <br className="hidden md:inline" />
              <span className="text-gold-gradient">Digital Arsenal.</span>
            </h1>

            {/* HERO Subheadline */}
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-slate-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Unlock immediate cloud access to <strong className="text-amber-400 font-bold">3,345+ premium digital assets</strong>. Premium high-contrast templates, Midjourney blueprints, viral audio tracks, and legal freelance contract kits—consolidated into one single interactive master catalog.
            </p>

            {/* Market Value, Speed, and License Metrics */}
            <div className="grid grid-cols-3 gap-4 pb-4 border-t border-white/5 pt-6 text-left max-w-md mx-auto md:mx-0">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Actual Price</p>
                <p className="text-xl font-serif italic text-slate-400 line-through">₹ 6,000</p>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Special Offer</p>
                <p className="text-xl font-extrabold text-amber-400">₹ 249</p>
              </div>
              <div className="space-y-1 border-l border-white/5 pl-4">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">License Type</p>
                <p className="text-xl font-serif italic text-slate-400">Commercial</p>
              </div>
            </div>

            {/* Direct Trust Factors / Badges */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[10px] uppercase font-mono text-gray-400">
              <div className="flex items-center gap-1.5 bg-slate-900/40 border border-white/5 px-3 py-1.5 rounded-full">
                <ShieldCheck className="h-4 w-4 text-blue-400" />
                <span>Unlimited Use</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/40 border border-white/5 px-3 py-1.5 rounded-full">
                <Clock className="h-4 w-4 text-blue-400" />
                <span>Immediate Delivery</span>
              </div>
            </div>

            {/* HERO Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="https://cosmofeed.com/"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-black text-xs md:text-sm tracking-widest uppercase transition-all shadow-xl premium-unique-btn premium-pulse-btn cursor-pointer"
                id="hero-primary-instant-cta"
              >
                <span className="relative flex h-2 w-2 mr-0.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-200"></span>
                </span>
                <Sparkles className="h-4.5 w-4.5 text-gold-400" />
                <span>Secure Pay & Buy</span>
              </a>
            </div>

            {/* Social Signal / Urgency Statement */}
            <div className="pt-2 text-xs text-gray-400 font-mono flex items-center justify-center md:justify-start gap-2">
              <Flame className="h-4.5 w-4.5 text-gold-500 animate-pulse" />
              <span>
                Hurry! Only <strong className="text-gold-400 font-bold">{remainingKeys} licenses</strong> remaining at this early-creator pricing today.
              </span>
            </div>

          </div>

          {/* Hero Right Visual Column - Stack mockup reader (Col-span 5) */}
          <div className="md:col-span-5 flex justify-center">
            <MockupShowcase />
          </div>

        </div>
      </section>

      {/* ======================================= */}
      {/* 2. PROBLEM SECTION                      */}
      {/* ======================================= */}
      <section id="problem" className="py-20 px-4 bg-slate-950 text-gray-200 border-y border-luxury-border/30">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-950/40 border border-rose-900/40 text-rose-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>The Asset Sourcing Paradox</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
              Why Most Creators Move <span className="text-rose-400 font-black">Slower</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto">
              Sourcing high-fidelity assets for daily client projects is broken, frustrating, and incredibly expensive.
            </p>
          </div>

          {/* 3 Core Pain Points with elegant visual cards */}
          <div className="grid md:grid-cols-3 gap-6 pt-4">
            
            <div className="p-6 rounded-2xl bg-luxury-card/50 border border-rose-950/20 text-left space-y-4">
              <div className="h-10 w-10 rounded-xl bg-rose-950/50 flex items-center justify-center text-rose-400 font-bold font-mono">
                01
              </div>
              <h3 className="font-bold text-lg text-white">The Search Overhead</h3>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                Creators spend average <span className="text-rose-300">10+ weekly hours</span> searching through low-quality blogs, sketchy resource drive links, and generic marketplaces to extract basic graphic bundles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card/50 border border-rose-950/20 text-left space-y-4">
              <div className="h-10 w-10 rounded-xl bg-rose-950/50 flex items-center justify-center text-rose-400 font-bold font-mono">
                02
              </div>
              <h3 className="font-bold text-lg text-white">The Mockup Subscription Trap</h3>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                Paying over <span className="text-rose-300">$350 annually</span> for dynamic device mockups, contract document templates, and custom LUT look-ups. Licensure gets diluted, forcing you back into paywalls.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card/50 border border-rose-950/20 text-left space-y-4">
              <div className="h-10 w-10 rounded-xl bg-rose-950/50 flex items-center justify-center text-rose-400 font-bold font-mono">
                03
              </div>
              <h3 className="font-bold text-lg text-white">Cold Canvas Paralysis</h3>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                Starting design briefs, marketing copies, or AI prompt engineering from zero. Without direct references, campaigns fail, conversion stalls, and you lose competitive delivery speeds.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================= */}
      {/* 3. SOLUTION SECTION                     */}
      {/* ======================================= */}
      <section className="py-20 px-4 bg-luxury-navy">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>The Unified Remedy</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl mx-auto">
            Everything You Need. In One <span className="text-gold-gradient">Digital Vault.</span>
          </h2>

          <p className="text-sm md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            We spent hundreds of team hours designing, engineering, testing, and consolidating premium assets. Rather than delivering a heavy, unorganized file folder, we packed them into a supercharged <strong className="text-white">PDF Vault Catalog</strong>.
          </p>

          <p className="text-xs text-gray-400 font-mono block uppercase tracking-widest">
            SIMPLICITY • CONVENIENCE • HIGH TIER VALUE ONLY
          </p>

          {/* Solution pillars */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-left pt-6">
            <div className="p-4 rounded-xl bg-slate-900 border border-luxury-border/60">
              <h4 className="text-sm font-bold text-white mb-1.5">No Bloated Memory</h4>
              <p className="text-[11px] text-gray-400 leading-normal">Your drive stays completely empty. Access files individually on the secure cloud as you need them.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-luxury-border/60">
              <h4 className="text-sm font-bold text-white mb-1.5">Always Updated</h4>
              <p className="text-[11px] text-gray-400 leading-normal">Our direct drive repositories reflect automated design updates instantly during 2026.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-luxury-border/60">
              <h4 className="text-sm font-bold text-white mb-1.5">Commercial Ready</h4>
              <p className="text-[11px] text-gray-400 leading-normal">No copyright strikes. All sound FX and templates include lifetime commercial rights.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-luxury-border/60">
              <h4 className="text-sm font-bold text-white mb-1.5">Instant Checkout</h4>
              <p className="text-[11px] text-gray-400 leading-normal">Fully automated digital billing. Receive direct download links inside your browser instantly.</p>
            </div>
          </div>

        </div>
      </section>

      {/* ======================================= */}
      {/* 4. WHAT IS INSIDE SECTION (EXPLORER)    */}
      {/* ======================================= */}
      <VaultExplorer onOpenCheckout={handleOpenCheckout} />

      {/* ======================================= */}
      {/* ROI CALCULATOR SECTION                   */}
      {/* ======================================= */}
      <SavingsCalculator onOpenCheckout={handleOpenCheckout} />

      {/* ======================================= */}
      {/* 5. BENEFITS SECTION                     */}
      {/* ======================================= */}
      <section className="py-20 px-4 bg-luxury-navy border-t border-luxury-border/40">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Leverage Asset Multiplying</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Engineered To Help You <span className="text-gold-gradient">Earn Faster</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-400 max-w-md mx-auto">
              How Creator Vault converts standard digital elements into immediate monetary and structural leverage.
            </p>
          </div>

          {/* 6 Grid Benefits items */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-luxury-card border border-luxury-border text-left space-y-3 hover:border-gold-400/10 transition-colors">
              <CheckCircle className="h-6 w-6 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Save Thousands of Hours</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Unlock pre-engineered, copy-paste Midjourney prompts and social media carousel layouts. Cut your research and mockup preparation time down to minutes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card border border-luxury-border text-left space-y-3 hover:border-gold-400/10 transition-colors">
              <CheckCircle className="h-6 w-6 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Professional-Grade Assets Only</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Say goodbye to pixelated backgrounds or basic royalty-free assets. Enjoy 4K textures, high fidelity transition sounds, and custom SVG grids designed for high-paying corporate briefs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card border border-luxury-border text-left space-y-3 hover:border-gold-400/10 transition-colors">
              <CheckCircle className="h-6 w-6 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Ready-to-Post Viral Hook Maps</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Accelerate content pacing. Browse 300+ hook outlines designed dynamically to keep eyeballs glued on short-form IG, TikTok, or YouTube video tracks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card border border-luxury-border text-left space-y-3 hover:border-gold-400/10 transition-colors">
              <CheckCircle className="h-6 w-6 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Agency Legal Safety Suite</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Protect your design deposits and scope agreements. Our standard contracts and agency project frameworks keep your brand protected against scope creep.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card border border-luxury-border text-left space-y-3 hover:border-gold-400/10 transition-colors">
              <CheckCircle className="h-6 w-6 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Maximize Productivity Rates</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Never start with a blank canvas again. Bring templates, abstract shapes, and visual guidelines together to wrap client requirements with speed and ease.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-luxury-card border border-luxury-border text-left space-y-3 hover:border-gold-400/10 transition-colors">
              <CheckCircle className="h-6 w-6 text-emerald-400" />
              <h4 className="text-base font-bold text-white">Lifetime Access Updates</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                One payment unlocks lifelong access. No hidden licensing blocks or sub charges. Access our global Google Cloud vaults forever.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================= */}
      {/* 6. SOCIAL PROOF SECTION (TESTIMONIALS)  */}
      {/* ======================================= */}
      <Testimonials />

      {/* ======================================= */}
      {/* INCOME PROOF SECTION (Verified Earnings) */}
      {/* ======================================= */}
      <IncomeProof />

      {/* ======================================= */}
      {/* SECURE DIRECT DIGITAL CHECKOUT PORTAL   */}
      {/* ======================================= */}
      <InstantCheckoutHub onOpenCheckout={handleOpenCheckout} />

      {/* ======================================= */}
      {/* 7. OFFER / PRICE TICKET SECTION         */}
      {/* ======================================= */}
      <section className="py-20 px-4 bg-luxury-navy relative overflow-hidden">
        {/* Graphic decoration elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-400/5 blur-[200px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-12">
          
          <div className="space-y-3 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
              <Flame className="h-3.5 w-3.5 animate-pulse" />
              <span>Strictly Limited Launch Ticket</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Unlock the <span className="text-gold-gradient">Entire Vault</span> Today
            </h2>
            <p className="text-sm md:text-base text-gray-400 max-w-md mx-auto">
              Get the complete premium interactive catalog PDF with life-time Drive updates for less than a meal out.
            </p>
          </div>

          {/* Pricing ticket container */}
          <div className="relative mx-auto max-w-2xl rounded-3xl bg-slate-950 border-2 border-gold-400/40 overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />

            <div className="p-6 md:p-10 grid md:grid-cols-12 gap-8 items-center text-left">
              
              {/* Ticket Left: Contents value list (Col-span 7) */}
              <div className="md:col-span-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gold-400 bg-gold-950/40 border border-gold-400/25 px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                    Official Bundle Outline
                  </span>
                  <span className="text-[#94a3b8] text-xs font-mono">Ver. 2026.1</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    "1,500+ Premium Graphic Textures & Grids ($149 Value)",
                    "850+ Midjourney & Claude Prompt Blueprints ($89 Value)",
                    "300+ Virality Social Video Hook Scripts ($49 Value)",
                    "120+ Marketing Sales Deck Swipes ($39 Value)",
                    "Notion Operations Business Planner ($49 Value)",
                    "Complete Freelance Contract Suit contracts ($45 Value)",
                    "BONUS: Golden Sound FX Transition Map ($29 Value)",
                  ].map((val, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                      <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{val}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-luxury-border/50 pt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>Regular Product Price:</span>
                  <span className="font-mono text-slate-400 text-sm line-through font-semibold">INR 6,000</span>
                </div>
              </div>

              {/* Ticket Right: Price block & Direct Action button (Col-span 5) */}
              <div className="md:col-span-5 rounded-2xl bg-slate-900 border border-luxury-border/60 p-6 text-center space-y-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-amber-400 uppercase tracking-widest font-mono block font-bold">Launch Special Offer</span>
                  
                  {/* Huge Price */}
                  <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1 mb-0.5 block leading-none">
                    INR 249
                  </span>
                  
                  <span className="text-xs text-slate-400 font-mono line-through block">Instead of INR 6,000</span>
                </div>

                <a
                  href="https://cosmofeed.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 block rounded-xl text-white font-black text-xs tracking-widest uppercase transition-all shadow-xl premium-unique-btn premium-pulse-btn cursor-pointer font-bold text-center"
                  id="ticket-pricing-action-cta"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-200 font-bold"></span>
                    </span>
                    <Sparkles className="h-4 w-4 text-gold-400" />
                    <span>SECURE INSTANT BUY</span>
                  </span>
                </a>

                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-wide font-mono text-emerald-400 block font-bold">
                    * Instant access portal provisioning
                  </span>
                  <span className="text-[9px] text-gray-500 block">
                    No recurring fees. Lifetime backup updates.
                  </span>
                </div>
              </div>

            </div>

            {/* Ticket Tear-off simulated line */}
            <div className="relative border-t border-dashed border-luxury-border/60 py-3.5 px-6 md:px-10 bg-luxury-card flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-gold-400/90 font-mono">
                <ShieldCheck className="h-4.5 w-4.5" />
                <span>100% Verified Customer Checkout Process</span>
              </div>
              <div className="flex items-center gap-1 text-[#94a3b8]">
                <span>Support Status:</span>
                <span className="text-emerald-400 font-bold font-mono">Direct Assistants online</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ======================================= */}
      {/* 8. FAQ SECTION                           */}
      {/* ======================================= */}
      <FaqAccordion />

      {/* ======================================= */}
      {/* 9. FINAL CTA SECTION                    */}
      {/* ======================================= */}
      <section className="py-24 px-4 bg-slate-950 border-t border-luxury-border/30 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          
          <div className="flex justify-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-luxury-gold p-0.5 shadow-lg">
              <div className="flex h-all w-all items-center justify-center rounded-[14px] bg-luxury-navy">
                <Award className="h-7 w-7 text-gold-400" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Stop Sourcing. <br />
              <span className="text-gold-gradient">Start Designing & Earning.</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto leading-relaxed">
              Equip your creative workshop today with the ultimate consolidated cloud asset library. Unlock instant access today and start downloading immediately.
            </p>
          </div>

          {/* Huge Action CTA */}
          <div className="space-y-3.5 max-w-sm mx-auto">
            <a
              href="https://cosmofeed.com/"
              target="_blank"
              rel="noreferrer"
              className="w-full py-4.5 flex items-center justify-center rounded-full text-white font-black text-xs md:text-sm tracking-widest uppercase transition-all shadow-xl premium-unique-btn premium-pulse-btn cursor-pointer"
              id="final-section-instant-cta"
            >
              <span className="flex items-center justify-center gap-2">
                <span className="relative flex h-2.5 w-2.5 mr-0.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-200"></span>
                </span>
                <Sparkles className="h-5 w-5 text-gold-400" />
                <span>SECURE INSTANT BUY</span>
              </span>
            </a>

            <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest block pt-1">
              100% Risk Free • Direct download link dispatched instantly
            </span>
          </div>

        </div>
      </section>

      {/* ======================================= */}
      {/* FOOTER SECTION                          */}
      {/* ======================================= */}
      <footer className="py-12 bg-luxury-navy border-t border-luxury-border/30 text-xs text-gray-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div className="space-y-1.5">
            <p className="font-sans font-bold text-sm text-white">
              Creator <span className="text-gold-400">Vault</span>
            </p>
            <p className="text-[11px] text-gray-400">
              © 2026 Creator Vault. All rights registered. Commercial and standard copyrights belong to ultimate licensors.
            </p>
          </div>

          <div className="space-y-2 text-center md:text-right">
            <p className="text-[10px] text-gray-500 max-w-xs md:max-w-md">
              Disclaimer: Midjourney, Figma, and Notion are trademark products of their respective owners. Creator Vault 2026 delivers customized, curated references and links to cloud assets.
            </p>
          </div>

        </div>
      </footer>

      {/* FLOATING MOBILE-OPTIMIZED STICKY CTA */}
      <StickyCTA onOpenCheckout={handleOpenCheckout} />

      {/* GLOBAL SECURE CHECKOUT OVERLAY */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        initialPrice={checkoutParams.price}
        initialName={checkoutParams.name}
      />

    </div>
  );
}
