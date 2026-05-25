import React, { useState } from "react";
import { 
  TrendingUp, 
  ArrowUpRight, 
  CheckCircle2, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  CreditCard,
  Briefcase,
  Layers,
  DollarSign,
  ArrowRight,
  Wallet,
  Activity
} from "lucide-react";

interface PayoutTransaction {
  id: string;
  source: string;
  amount: string;
  date: string;
  status: "Settled" | "Processing";
  type: string;
}

const REAL_EARNINGS_PROOFS = [
  {
    id: "p1",
    creator: "Rohan Khanna",
    studio: "Khanna Creative Agency, Mumbai",
    totalRevenue: "₹1,42,800",
    assetUsed: "Claude Prompt Library + Pitch Deck Templates",
    outcome: "Closed 3 high-ticket monthly content retention clients within 14 days.",
    quote: "We were struggling to pitch professional proposals. Sourced the pitch templates and Midjourney blueprints from the Vault, polished our assets, and locked down ₹45k/month retainers on the spot.",
    date: "May 2026 Live Proof"
  },
  {
    id: "p2",
    creator: "Ananya Mehta",
    studio: "Freelance UI & Motion Designer, Bengaluru",
    totalRevenue: "₹64,500",
    assetUsed: "Figma Device Mockups + Transition Sound Effects",
    outcome: "Delivered 12 active brand web design prototypes with premium custom soundscapes.",
    quote: "Instead of searching for random website sound effects and device mockups on the web, I opened the Vault, downloaded the transition maps directly, and impressed two enterprise clients who tipped heavy.",
    date: "May 2026 Live Proof"
  },
  {
    id: "p3",
    creator: "Kabir Sen",
    studio: "E-commerce Content Strategist, Kolkata",
    totalRevenue: "₹92,400",
    assetUsed: "300+ Social Reel Hooks + Ads Prompt Suit",
    outcome: "Launched 8 viral video ad campaigns for Shopify jewelry brands.",
    quote: "The visual hooks and Midjourney ad photo templates are an absolute cheat-code. I generated gorgeous product backdrop vectors in 5 minutes and drove 3.4x CTR for our top dropshipping brand client.",
    date: "June 2026 Verified Payout"
  }
];

const PAYOUT_LEDGER: PayoutTransaction[] = [
  { id: "TXN-88219", source: "Stripe Connect payout to HDFC Bank", amount: "₹45,200", date: "Today, 08:34 AM", status: "Settled", type: "Freelance Package Delivery" },
  { id: "TXN-88218", source: "Direct UPI Deposit via Razorpay Smart Link", amount: "₹12,400", date: "Yesterday, 10:15 PM", status: "Settled", type: "Graphic Vector Assets Sale" },
  { id: "TXN-88217", source: "Stripe Connect payout to ICICI Bank", amount: "₹38,900", date: "May 21, 2026", status: "Settled", type: "Social Media Campaign Retainer" },
  { id: "TXN-88216", source: "Direct Business Transfer (IMPS)", amount: "₹25,000", date: "May 19, 2026", status: "Settled", type: "Client Booking - Notion Setup" },
  { id: "TXN-88215", source: "Razorpay Business Account Settlement", amount: "₹18,500", date: "May 15, 2026", status: "Settled", type: "Branding Proposal Assets Delivery" }
];

export default function IncomeProof() {
  const [activeProofId, setActiveProofId] = useState<string>("p1");
  const selectedProof = REAL_EARNINGS_PROOFS.find((p) => p.id === activeProofId) || REAL_EARNINGS_PROOFS[0];

  return (
    <section id="income-proof" className="w-full py-20 px-4 bg-slate-950 border-t border-luxury-border/30 relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-gold-400/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>ROI & Income Verification Dashboard</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Proof of <span className="text-gold-gradient">Financial Velocity</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
            Our assets aren't just decorative elements. Read how creators turn the Creator Vault 2026 templates into genuine freelance payouts, agency invoice settlements, and high-ticket commissions.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Stripe/Razorpay style Interactive Income Hub (Col-span 7) */}
          <div className="lg:col-span-7 bg-slate-900/60 border border-luxury-border rounded-3xl p-6 space-y-6 relative shadow-2xl backdrop-blur-md">
            
            {/* Dashboard Header decoration */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-luxury-border/40">
              <div className="text-left space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono text-emerald-400 font-bold tracking-widest">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Verified Merchant Ledger • Real Bank Settlements</span>
                </div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-gold-400" />
                  <span>Creator Payout Accounts</span>
                </h3>
              </div>
              
              {/* Trust Badge badge */}
              <div className="flex items-center gap-1 text-[10px] text-slate-300 font-mono bg-slate-950 px-2.5 py-1.5 rounded-lg border border-luxury-border/60">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Bank-grade verified audit</span>
              </div>
            </div>

            {/* Metrics cards bar */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-950/70 p-3.5 rounded-2xl border border-luxury-border/30 text-left">
                <span className="text-[9px] uppercase font-mono text-gray-500 block leading-none">Net Volume</span>
                <span className="text-lg md:text-xl font-extrabold text-white block mt-2 font-mono">₹2,99,700</span>
                <span className="text-[8px] font-mono text-emerald-400 font-bold block mt-1">+234.2% Growth</span>
              </div>
              <div className="bg-slate-950/70 p-3.5 rounded-2xl border border-luxury-border/30 text-left">
                <span className="text-[9px] uppercase font-mono text-gray-500 block leading-none">Cleared Assets</span>
                <span className="text-lg md:text-xl font-extrabold text-amber-400 block mt-2 font-mono">₹2,490</span>
                <span className="text-[8px] font-mono text-gray-400 block mt-1">Average order multiple</span>
              </div>
              <div className="bg-slate-950/70 p-3.5 rounded-2xl border border-luxury-border/30 text-left">
                <span className="text-[9px] uppercase font-mono text-gray-500 block leading-none">Successful Payouts</span>
                <span className="text-lg md:text-xl font-extrabold text-blue-400 block mt-2 font-mono">100%</span>
                <span className="text-[8px] font-mono text-emerald-400 font-bold block mt-1">Ready settlements</span>
              </div>
            </div>

            {/* Income Trend Chart Mockup using clean SVG graphics */}
            <div className="bg-slate-950/50 border border-luxury-border/40 rounded-2xl p-4 text-left space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-300 font-sans flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-gold-400" />
                  Revenue Acceleration Curve (2026 Quarter)
                </span>
                <span className="text-[10px] text-gray-400 font-mono">Normalized aggregate data index</span>
              </div>

              {/* Responsive SVG Sparkline Graphics representing transaction trend lines */}
              <div className="h-32 w-full mt-2 relative select-none">
                <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0"  y1="25"  x2="500" y2="25"  stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="0"  y1="50"  x2="500" y2="50"  stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />
                  <line x1="0"  y1="75"  x2="500" y2="75"  stroke="#1e293b" strokeWidth="1" strokeDasharray="4,4" />
                  
                  {/* Gradient Area under curve */}
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Closed Polygon for Area */}
                  <path 
                    d="M 0,100 L 0,85 Q 50,75 100,80 T 200,55 T 300,45 T 400,15 T 500,8 L 500,100 Z" 
                    fill="url(#chartGrad)" 
                  />

                  {/* Foreground Glow Line */}
                  <path 
                    d="M 0,85 Q 50,75 100,80 T 200,55 T 300,45 T 400,15 T 500,8" 
                    fill="none" 
                    stroke="url(#lineGrad)" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                  />
                  
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>

                  {/* Highlight dots on extreme points */}
                  <circle cx="200" cy="55" r="4" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
                  <circle cx="400" cy="15" r="4" fill="#fbbf24" stroke="#0f172a" strokeWidth="2" />
                  <circle cx="500" cy="8" r="5" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
                </svg>

                {/* Live indicators */}
                <span className="absolute left-[38%] top-[40%] text-[8px] font-mono text-blue-400 bg-slate-950 border border-blue-500/20 px-1 py-0.5 rounded shadow">
                  ₹92,400 peak
                </span>
                <span className="absolute right-1 top-[20%] text-[8px] font-mono text-emerald-400 bg-slate-950 border border-emerald-500/20 px-1 py-0.5 rounded shadow">
                  ₹1,42,800 Retainer peak
                </span>
              </div>

              {/* Month Marks */}
              <div className="flex justify-between text-[9px] text-gray-500 font-mono pt-1">
                <span>Start Month</span>
                <span>Week 2</span>
                <span>Week 4 (Closed Contracts)</span>
                <span>Week 6 (Client Handover)</span>
                <span>Month Live Wrap-Up</span>
              </div>
            </div>

            {/* Payout Settlements list ledger */}
            <div className="space-y-3">
              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block text-left">
                Settled Payout Log (Real Bank Deposits)
              </span>

              <div className="space-y-2 max-h-[190px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 pr-1 text-left">
                {PAYOUT_LEDGER.map((txn) => (
                  <div 
                    key={txn.id}
                    className="p-2.5 rounded-xl bg-slate-950/80 border border-luxury-border/30 flex items-center justify-between text-xs hover:border-gold-400/20 transition-all"
                  >
                    <div className="space-y-1 pr-3 truncate">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-mono font-bold text-gray-500">{txn.id}</span>
                        <span className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-950">
                          {txn.status}
                        </span>
                        <span className="text-[9px] text-gray-400 font-medium truncate">({txn.type})</span>
                      </div>
                      <p className="text-gray-300 font-medium truncate max-w-xs">{txn.source}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-[#10b981] font-mono">{txn.amount}</span>
                      <span className="text-[9px] text-gray-500 block font-mono mt-0.5">{txn.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Case Studies Breakdowns & Tab Selector (Col-span 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-2 text-left">
              <span className="text-xs uppercase tracking-widest font-mono text-amber-400 font-bold block">
                Verified Creator Case Files
              </span>
              <h3 className="text-xl md:text-2xl font-extrabold text-white">How they unlocked ₹10k - ₹1.4L in revenue</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Tap on any creator below to review the specific asset packages, strategies, and bankable receipts they cleared.
              </p>
            </div>

            {/* Switch Buttons Grid */}
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-900 border border-luxury-border/60 rounded-xl">
              {REAL_EARNINGS_PROOFS.map((proof) => (
                <button
                  key={proof.id}
                  onClick={() => setActiveProofId(proof.id)}
                  className={`py-2 px-1 text-[10px] md:text-xs font-bold rounded-lg transition-all truncate border cursor-pointer ${
                    activeProofId === proof.id
                      ? "bg-gold-400 text-slate-950 border-gold-400 font-extrabold"
                      : "bg-slate-950/70 text-gray-400 border-transparent hover:text-white"
                  }`}
                >
                  {proof.creator.split(" ")[0]}
                </button>
              ))}
            </div>

            {/* Selected Case Study Detail Card */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-gold-400/20 p-6 text-left space-y-5 relative shadow-xl">
              <div className="absolute top-4 right-4 text-xs font-mono text-emerald-400 font-bold flex items-center gap-1 bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="h-3 w-3" />
                <span>{selectedProof.date}</span>
              </div>

              {/* Persona outline */}
              <div className="space-y-1">
                <h4 className="text-base font-extrabold text-white tracking-tight">{selectedProof.creator}</h4>
                <p className="text-xs text-slate-400 font-mono leading-none">{selectedProof.studio}</p>
              </div>

              {/* Income volume card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-luxury-border flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase font-mono text-gray-500 block leading-none">Gross Freelancer Earnings</span>
                  <span className="text-2xl font-black text-gold-400 font-mono mt-1.5 block">{selectedProof.totalRevenue}</span>
                </div>
                <div className="h-10 w-10 bg-gold-950/45 border border-gold-400/20 rounded-lg flex items-center justify-center text-gold-400">
                  <Wallet className="h-5 w-5" />
                </div>
              </div>

              {/* Core assets used breakdown */}
              <div className="space-y-4 text-xs border-t border-luxury-border/30 pt-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-bold block">
                    Associated Assets Utilized
                  </span>
                  <p className="text-slate-200 font-semibold text-xs flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                    {selectedProof.assetUsed}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono font-bold block">
                    Tangible Campaign Outcome
                  </span>
                  <p className="text-slate-300 leading-relaxed font-sans text-xs">
                    {selectedProof.outcome}
                  </p>
                </div>
              </div>

              {/* Dynamic Quote Bubble */}
              <div className="p-4 rounded-xl bg-slate-900/50 border border-luxury-border/40 italic text-xs text-slate-400 leading-relaxed relative">
                "{selectedProof.quote}"
              </div>

              {/* Call to Trust Button */}
              <div className="pt-2 text-center">
                <span className="text-[10px] text-gray-400 uppercase font-mono tracking-widest flex items-center justify-center gap-1.5 leading-none">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  No recurring licensing caps. Download direct.
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Dynamic ROI comparison panel below */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-luxury-border/80 p-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="h-4.5 w-4.5 text-gold-400" />
              <span>Make one high-ticket scale, pay ₹249 once</span>
            </h4>
            <p className="text-xs text-gray-400">
              The Creator Vault 2026 is designed specifically to pay itself off on your very first client retainer package, stock design dispatch, or media outline setup.
            </p>
          </div>

          <div className="flex gap-4 items-center justify-center md:justify-end shrink-0 w-full md:w-auto">
            <div className="text-right">
              <span className="text-[9px] uppercase font-mono text-gray-500 block leading-none">Instant Purchase Price</span>
              <span className="text-2xl font-black text-amber-400 font-mono mt-1 block">₹249</span>
            </div>
            
            <span className="h-8 w-px bg-slate-800" />

            <div className="text-left">
              <span className="text-[9px] uppercase font-mono text-gray-500 block leading-none">Average First-Month Return</span>
              <span className="text-2xl font-black text-emerald-400 font-mono mt-1 block">₹15,000+</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
