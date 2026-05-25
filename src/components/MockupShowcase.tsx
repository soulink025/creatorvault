import React, { useState } from "react";
import { motion } from "motion/react";
import { FileText, Sparkles, FolderOpen, Flame, Download, CheckCircle, ShieldCheck, ChevronRight } from "lucide-react";

export default function MockupShowcase() {
  const [activePreviewTab, setActivePreviewTab] = useState<"cover" | "index" | "download">("cover");

  return (
    <div className="w-full lg:max-w-xl mx-auto py-4">
      {/* Container holding mockup representation */}
      <div className="relative rounded-3xl bg-slate-950 border border-luxury-border/60 p-6 md:p-8 overflow-hidden shadow-2xl">
        {/* Dynamic decorative blurs in background */}
        <div className="absolute top-0 right-0 h-44 w-44 rounded-full bg-luxury-gold/5 blur-[80px]" />
        <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-blue-500/5 blur-[80px]" />

        {/* Top Control Tabs - simulating PDF page layout reader */}
        <div className="flex items-center justify-between border-b border-luxury-border/40 pb-4 mb-6">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-rose-500/80" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          
          <div className="flex bg-luxury-navy rounded-full p-1 border border-luxury-border/70 text-xs text-gray-400 font-mono">
            <button 
              onClick={() => setActivePreviewTab("cover")}
              className={`px-3 py-1 rounded-full transition-all ${activePreviewTab === "cover" ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold shadow-md shadow-blue-500/20" : "hover:text-white"}`}
            >
              Cover
            </button>
            <button 
              onClick={() => setActivePreviewTab("index")}
              className={`px-3 py-1 rounded-full transition-all ${activePreviewTab === "index" ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold shadow-md shadow-blue-500/20" : "hover:text-white"}`}
            >
              Index
            </button>
            <button 
              onClick={() => setActivePreviewTab("download")}
              className={`px-3 py-1 rounded-full transition-all ${activePreviewTab === "download" ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold shadow-md shadow-blue-500/20" : "hover:text-white"}`}
            >
              Access Portal
            </button>
          </div>
        </div>

        {/* View Frame */}
        <div className="relative min-h-[360px] flex items-center justify-center rounded-2xl bg-slate-900/60 border border-luxury-border p-4 md:p-6 shadow-inner">
          <span className="absolute top-3 right-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest z-20">
            Limited Edition
          </span>
          
          {/* VIEW 1: PREMIUM DIGITAL COVER */}
          {activePreviewTab === "cover" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-[280px] rounded-2xl bg-slate-950 border-2 border-blue-500/20 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden rotate-[-1deg]"
              style={{ aspectRatio: "3 / 4" }}
            >
              {/* Dynamic subtle lens/shine flare */}
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-400/5 to-transparent pointer-events-none" />
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-xl" />
              
              <div className="flex justify-between items-start z-10">
                <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 border border-gold-400/30 rounded-full px-2.5 py-0.5 bg-gold-950/30 font-bold">
                  PDF Dynamic Vault
                </span>
                <span className="text-gray-400 text-xs font-mono">Ver. 2026.1</span>
              </div>

              <div className="my-auto z-10 text-center">
                <span className="text-[9px] tracking-widest uppercase text-slate-400 font-extrabold block">THE ULTIMATE</span>
                <h3 className="font-sans font-black text-3xl text-white tracking-tight leading-none mt-1 uppercase">
                  CREATOR <span className="text-gold-gradient block font-black">VAULT</span>
                </h3>
                <div className="text-xl font-bold font-serif italic text-blue-400 my-1">2026</div>
                <p className="text-[10px] text-slate-400 mt-2 max-w-[220px] mx-auto leading-relaxed">
                  Graphic Design, AI Tools, YouTube, Reels, Marketing, Freelancing And More
                </p>
              </div>

              <div className="border-t border-luxury-border/60 pt-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-gold-400" />
                  <span className="text-[10px] text-gold-300 font-mono uppercase tracking-wider font-bold">Instant Release</span>
                </div>
                <div className="h-6 w-6 rounded-full bg-slate-950 border border-gold-400/20 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-gold-400" />
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 2: INTERACTIVE INDEX / CONTENT MAP */}
          {activePreviewTab === "index" && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full text-left space-y-4 font-sans"
            >
              <div className="text-center pb-2 border-b border-luxury-border/40">
                <h4 className="text-sm font-semibold text-white">Dynamic Index Structure</h4>
                <p className="text-[10px] text-gray-400">Clicking any index line launches direct cloud storage links</p>
              </div>

              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {[
                  { section: "P.4-8", name: "5000GB+ Graphic Bundle Packs", count: "675GB Pack, 14K T-Shirt designs, 1500 Logos, 13K Icons" },
                  { section: "P.9-10", name: "15K+ ChatGPT Prompt Blueprints", count: "Master workflows for copywriters, devs & support agents" },
                  { section: "P.11", name: "Step-by-Step Freedom Courses", count: "Instagram organic growth, High-ticket clients & spoken english" },
                  { section: "P.14-16", name: "100K+ Reels Section & Video Vault", count: "Art & Craft, Luxury lifestyle, AI tech, Gym & Fitness bundles" },
                  { section: "P.17-18", name: "1000+ Premium Digital Products", count: "AI Reels bundles, 2D Animations, Health & Tech Reels packs" },
                  { section: "P.19", name: "132+ Extensive databases & Bonuses", count: "Verified B2B email lead directories & kids coloring sheets" },
                ].map((item, idx) => (
                  <div key={idx} className="group flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-luxury-border hover:border-blue-500/30 transition-all cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[9px] text-amber-400 font-bold bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-500/20 whitespace-nowrap">
                        {item.section}
                      </span>
                      <div>
                        <p className="text-[11px] font-medium text-white group-hover:text-blue-300 transition-colors">{item.name}</p>
                        <p className="text-[9px] text-slate-400 leading-tight">{item.count}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-blue-400 transition-colors flex-shrink-0" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW 3: CLOUD ACCESS DEMO */}
          {activePreviewTab === "download" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full text-center space-y-4"
            >
              <div className="relative mx-auto h-16 w-16 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg">
                <FolderOpen className="h-8 w-8 text-emerald-400 animate-pulse" />
                <div className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center font-mono text-[10px] font-bold">
                  ✓
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Cloud Delivery Integration</h4>
                <p className="text-[11px] text-gray-400 max-w-sm mx-auto">
                  No full-drive downloads. Get instant links to Notion, Figma, and secure Google Drive storage blocks inside the PDF PDF layout.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-luxury-border text-left mx-auto max-w-xs">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                    <FileText className="h-4.5 w-4.5 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Creator_Vault_2026.pdf</p>
                    <p className="text-[9px] text-gray-400 font-mono uppercase tracking-wider">1.8 MB • Interactive Catalog</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-emerald-400/90 font-mono">
                <ShieldCheck className="h-4 w-4" />
                <span>Immediate secure cloud provisioning</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Outer Stack Decorations */}
        <div className="mt-5 flex items-center justify-between p-3.5 rounded-xl bg-slate-900/50 border border-luxury-border/40 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4.5 w-4.5 text-emerald-400" />
            <span>Lifetime free updates</span>
          </div>
          <div className="flex items-center gap-2 border-l border-luxury-border/60 pl-4">
            <ShieldCheck className="h-4.5 w-4.5 text-gold-400" />
            <span>Commercially Licensed</span>
          </div>
        </div>
      </div>
      
      {/* Visual Depth Stack Shadows */}
      <div className="hidden lg:block relative -mt-3.5 mx-auto w-[90%] h-2 bg-slate-950 border-b border-x border-luxury-border/30 rounded-b-3xl opacity-80" />
      <div className="hidden lg:block relative -mt-5 mx-auto w-[80%] h-2 bg-slate-950 border-b border-x border-luxury-border/20 rounded-b-3xl opacity-50" />
    </div>
  );
}
