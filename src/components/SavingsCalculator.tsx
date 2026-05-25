import React, { useState } from "react";
import { motion } from "motion/react";
import { PROFESSION_METRICS } from "../data";
import { DollarSign, Clock, CheckCircle, ShieldAlert, Sparkles, MessageSquare } from "lucide-react";

interface SavingsCalculatorProps {
  onOpenCheckout?: (price: number, name: string) => void;
}

export default function SavingsCalculator({ onOpenCheckout }: SavingsCalculatorProps) {
  const [selectedProfId, setSelectedProfId] = useState<string>("designer");

  const currentMetric = PROFESSION_METRICS.find((m) => m.id === selectedProfId) || PROFESSION_METRICS[0];
  const vaultPrice = 249; // Launch price in INR
  const totalMonetaryValSaved = currentMetric.hoursSpent * currentMetric.hourlyRate + currentMetric.traditionalCost;
  const timeSavedLabel = `${currentMetric.hoursSpent} Hours`;
  
  const handleCalculateConversionInquiry = () => {
    if (onOpenCheckout) {
      onOpenCheckout(vaultPrice, `Creator Vault 2026 - ${currentMetric.name} Plan`);
    }
  };

  return (
    <div id="calculator" className="w-full py-16 px-4 relative overflow-hidden bg-gradient-to-b from-luxury-navy via-slate-950 to-luxury-navy">
      {/* Dynamic graphic blurs */}
      <div className="absolute top-1/2 left-12 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-12 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive ROI Simulator</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
            Calculate Your <span className="text-gold-gradient">Savings</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto">
            Stop overpaying for individual stock files. Select your domain below and calculate exactly how much resource capacity you unlock with Creator Vault.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 p-1.5 bg-slate-900 border border-luxury-border/60 rounded-2xl mb-8">
          {PROFESSION_METRICS.map((metric) => (
            <button
              key={metric.id}
              onClick={() => setSelectedProfId(metric.id)}
              className={`py-3 px-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                selectedProfId === metric.id
                  ? "bg-gold-500 text-slate-950 font-bold shadow-lg"
                  : "text-gray-400 hover:text-white hover:bg-slate-950/40"
              }`}
            >
              {metric.name}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Board */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* TRADITIONAL WAY CARD (RED INSIGHTS) */}
          <div className="rounded-2xl bg-slate-950/90 border border-rose-950/30 p-6 flex flex-col justify-between hover:border-rose-900/30 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-rose-400 font-mono font-bold bg-rose-950/30 px-2.5 py-1 rounded-full border border-rose-900/50">
                  Traditional Path
                </span>
                <span className="text-xs text-gray-500">Sourcing individually & manually</span>
              </div>

              <div className="space-y-3.5 pt-3">
                <div className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-rose-950/50 flex items-center justify-center text-rose-500 text-xs shrink-0 mt-0.5">
                    ✕
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">High Licensing Costs</h4>
                    <p className="text-xs text-gray-400">Paying up to <strong className="text-rose-400 font-semibold">₹{currentMetric.traditionalCost.toLocaleString()}</strong> on expensive standard subscription licenses.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-rose-950/50 flex items-center justify-center text-rose-500 text-xs shrink-0 mt-0.5">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Endless Assembly Overhead</h4>
                    <p className="text-xs text-gray-400">Spending <strong className="text-rose-400 font-semibold">{currentMetric.hoursSpent} hours</strong> drafting contract sheets, finding gradients, and editing prompts.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-rose-950/50 flex items-center justify-center text-rose-500 text-xs shrink-0 mt-0.5">
                    ✕
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Disjointed Formats</h4>
                    <p className="text-xs text-gray-400">Files spread over multiple hard drives, emails, folders, and browser bookmark folders.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-luxury-border/40 pt-5 mt-6">
              <span className="text-[10px] uppercase text-gray-500 font-mono block">Estimated Waste Value</span>
              <span className="text-3xl font-bold font-sans text-rose-400 tracking-tight mt-1 block">
                ₹{(currentMetric.traditionalCost + (currentMetric.hoursSpent * currentMetric.hourlyRate)).toLocaleString()}
              </span>
            </div>
          </div>

          {/* VAULT POWERED WAY (GOLD INSIGHTS) */}
          <div className="rounded-2xl bg-gradient-to-br from-luxury-card to-slate-950 border-2 border-gold-400/30 p-6 flex flex-col justify-between shadow-xl relative overflow-hidden">
            {/* Background luxury gradient highlight */}
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-gold-400/5 blur-3xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-gold-400 font-mono font-bold bg-gold-950/60 px-2.5 py-1 rounded-full border border-gold-500/30">
                  Creator Vault Advantage
                </span>
                <span className="text-xs text-emerald-400 font-bold font-mono">100% Optimized</span>
              </div>

              <div className="space-y-3.5 pt-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Single Consolidated Access</h4>
                    <p className="text-xs text-gray-300">All required assets: Graphic frames, legal contracts, sound maps, and AI outlines in <strong className="text-gold-400">one single PDF catalog</strong>.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Instant Copy & Run Ready</h4>
                    <p className="text-xs text-gray-300">Ready to-use folders cloud-linked forever. Open the PDF, hit copy, and paste immediately into your canvas.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Sublime Commercial License</h4>
                    <p className="text-xs text-gray-300">Unlimited agency client usage. No fine print. Fully validated for lifetime commercial earnings.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gold-500/20 pt-5 mt-6">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] uppercase text-gray-400 font-mono block">One-time Vault Cost</span>
                  <span className="text-4xl font-extrabold text-white mt-1 block">
                    ₹{vaultPrice} <span className="text-xs text-gold-400 font-medium font-mono line-through">₹{currentMetric.traditionalCost.toLocaleString()}</span>
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase text-emerald-400 font-bold font-mono block">Net Savings</span>
                  <span className="text-3xl font-extrabold text-emerald-400 mt-1 block">
                    95% ROI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner section with Savings Calculation Result */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-emerald-950/20 to-transparent border border-emerald-500/30 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-lg font-bold text-white">
              Instant ROI: Save <span className="text-emerald-400 font-extrabold font-sans">₹{totalMonetaryValSaved.toLocaleString()}</span> & <span className="text-emerald-400 font-extrabold">{timeSavedLabel}</span>
            </h4>
            <p className="text-xs text-gray-400 max-w-xl">
              Equip your freelance or business workspace with complete resources, starting today. Start instant payment checkout directly inside your browser.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://cosmofeed.com/"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-full text-white font-black text-xs md:text-xs lg:text-sm tracking-widest uppercase transition-all shadow-xl premium-unique-btn premium-pulse-btn cursor-pointer"
              id="roi-instant-cta"
            >
              <span className="relative flex h-2 w-2 mr-0.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-200"></span>
              </span>
              <Sparkles className="h-4 w-4 text-gold-400" />
              <span>Secure Instant Buy</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
