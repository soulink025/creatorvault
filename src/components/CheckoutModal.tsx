import React, { useState, useEffect } from "react";
import { 
  X, 
  Lock, 
  CreditCard, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  ExternalLink, 
  Copy, 
  Check, 
  Loader2,
  QrCode,
  Smartphone,
  CheckCircle
} from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrice?: number;
  initialName?: string;
}

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  initialPrice = 249,
  initialName = "Creator Vault 2026"
}: CheckoutModalProps) {
  const [step, setStep] = useState<"details" | "payment" | "processing" | "success">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  
  // UPI details
  const [upiId, setUpiId] = useState("");
  
  // Card details
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [copiedKey, setCopiedKey] = useState(false);
  const [licenseKey, setLicenseKey] = useState("");

  useEffect(() => {
    if (isOpen) {
      setStep("details");
      // Generate a nice random license key when modal opens
      const chars = "ABCDEFGHJKLMNOPQRSTUVWXYZ0123456789";
      let keyPart1 = "";
      let keyPart2 = "";
      for (let i = 0; i < 4; i++) {
        keyPart1 += chars.charAt(Math.floor(Math.random() * chars.length));
        keyPart2 += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setLicenseKey(`CV26-${keyPart1}-${keyPart2}`);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setStep("payment");
  };

  const handleCompletePayment = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2200);
  };

  const handleCopyLicense = () => {
    navigator.clipboard.writeText(licenseKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark backdrop blur */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-950 border border-luxury-border p-6 md:p-8 text-left shadow-2xl overflow-hidden z-10">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-emerald-500/10 blur-[50px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-blue-500/10 blur-[50px] pointer-events-none" />

        {/* Header (hidden in success screen) */}
        {step !== "success" && step !== "processing" && (
          <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
            <div className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-emerald-400" />
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Secure payment portal</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* STEP 1: BILLING DETAILS */}
        {step === "details" && (
          <form onSubmit={handleNextToPayment} className="space-y-5">
            <div>
              <span className="text-xs text-gold-400 font-mono block mb-1">You are purchasing:</span>
              <h3 className="text-xl font-extrabold text-white tracking-tight">{initialName}</h3>
              <p className="text-xs text-slate-400 mt-1">One-time payment for permanent cloud library access. Safe & clean delivery.</p>
            </div>

            {/* Price tag */}
            <div className="rounded-2xl bg-white/5 p-4 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Launch Special Offer</span>
              <span className="text-2xl font-black text-white">₹{initialPrice.toLocaleString()}</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1.5">Your Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Subhasish Das"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white font-medium text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all placeholder:text-slate-600"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1.5">Delivery Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="e.g. subhasish@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white font-medium text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all placeholder:text-slate-600"
                />
                <span className="text-[9px] text-slate-500 block mt-1.5 font-mono">The complete PDF master library links will be directly emailed to this inbox.</span>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1.5">WhatsApp / Contact Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white font-medium text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all placeholder:text-slate-600 font-mono"
                />
                <span className="text-[9px] text-slate-500 block mt-1.5 font-mono">For instant support, workspace notifications, and live status updates.</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4.5 rounded-xl text-white font-black text-xs tracking-widest uppercase transition-all shadow-xl premium-unique-btn cursor-pointer flex items-center justify-center gap-2 mt-6"
            >
              <span>CONTINUE TO SECURE CHECKOUT</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* STEP 2: PAYMENT METHOD */}
        {step === "payment" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">Subtotal</span>
                <span className="text-lg font-bold text-white block">₹{initialPrice.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">Deliver to</span>
                <span className="text-xs text-slate-300 font-mono block max-w-[200px] truncate">{email}</span>
                <span className="text-[10px] text-slate-400 font-mono block max-w-[200px] truncate">{phone}</span>
              </div>
            </div>

            {/* Payment tab selection */}
            <div>
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-2">Select Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("upi")}
                  className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border text-center transition-all ${
                    paymentMethod === "upi"
                      ? "bg-slate-900 border-gold-400/40 shadow-md ring-1 ring-gold-400/20"
                      : "bg-slate-950/40 border-white/5 text-slate-400 hover:border-white/10"
                  }`}
                >
                  <Smartphone className="h-5 w-5 text-emerald-400 mb-1" />
                  <span className="text-[11px] font-bold tracking-wide uppercase text-white">UPI / QR Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border text-center transition-all ${
                    paymentMethod === "card"
                      ? "bg-slate-900 border-gold-400/40 shadow-md ring-1 ring-gold-400/20"
                      : "bg-slate-950/40 border-white/5 text-slate-400 hover:border-white/10"
                  }`}
                >
                  <CreditCard className="h-5 w-5 text-blue-400 mb-1" />
                  <span className="text-[11px] font-bold tracking-wide uppercase text-white">Cards (RuPay/Visa)</span>
                </button>
              </div>
            </div>

            {/* Dynamic fields based on choice */}
            {paymentMethod === "upi" ? (
              <div className="space-y-3.5 bg-slate-900/60 border border-white/5 p-4 rounded-2xl">
                <div className="flex justify-between gap-4 items-center mb-1">
                  <div>
                    <h4 className="text-xs font-bold text-white">UPI Instant Billing</h4>
                    <p className="text-[10px] text-slate-400 leading-snug">Enter your UPI ID or pay immediately via QR validation.</p>
                  </div>
                  <div className="p-1 px-1.5 bg-emerald-950/40 rounded border border-emerald-900/50 text-[9px] font-mono text-emerald-400 font-bold">
                    SECURE UPI
                  </div>
                </div>

                <div className="space-y-2.5">
                  <input 
                    type="text"
                    placeholder="e.g. name@gpay or mail@paytm"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-slate-700"
                  />
                  <div className="flex items-center gap-3 py-1 text-[10px] text-slate-400 font-mono">
                    <QrCode className="h-5 w-5 text-slate-500 shrink-0" />
                    <span>Or a checkout QR code will generate for mobile scanning upon continuation.</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3 bg-slate-900/60 border border-white/5 p-4 rounded-2xl">
                <h4 className="text-xs font-bold text-white pb-1">Credit / Debit Card Secure Gateway</h4>
                <div>
                  <label className="text-[9px] uppercase font-mono tracking-wider text-slate-500 font-bold block mb-1">Card Number</label>
                  <input 
                    type="text" 
                    placeholder="4111 2222 3333 4444"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-blue-500 placeholder:text-slate-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase font-mono tracking-wider text-slate-500 font-bold block mb-1">Expiry</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white font-mono text-xs text-center focus:outline-none focus:border-blue-500 placeholder:text-slate-700"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-mono tracking-wider text-slate-500 font-bold block mb-1">CVC</label>
                    <input 
                      type="password" 
                      placeholder="•••"
                      maxLength={3}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white font-mono text-xs text-center focus:outline-none focus:border-blue-500 placeholder:text-slate-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Security seals */}
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                <span>256-Bit SSL Encrypted Connection</span>
              </span>
              <span>PCI-DSS Compliant</span>
            </div>

            <div className="flex gap-2.5 pt-4">
              <button
                onClick={() => setStep("details")}
                className="px-4 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-slate-400 font-bold text-xs uppercase"
              >
                Back
              </button>
              <button
                onClick={handleCompletePayment}
                className="flex-1 py-4 rounded-xl text-white font-black text-xs tracking-widest uppercase transition-all shadow-xl premium-unique-btn cursor-pointer"
              >
                PAY ₹{initialPrice.toLocaleString()} SECURELY
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PROCESSING SIMULATION */}
        {step === "processing" && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <Loader2 className="h-10 w-10 text-emerald-400 animate-spin" />
            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">Processing Secure Transaction...</h4>
              <p className="text-xs text-slate-400 max-w-xs font-mono">Communicating with banking node, verifying UPI signature, and registering license index. Do not close or refresh.</p>
            </div>
          </div>
        )}

        {/* STEP 4: SUCCESS! DOWNLOAD HUB */}
        {step === "success" && (
          <div className="space-y-6">
            <div className="text-center space-y-2 py-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 mb-2">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight">PAYMENT SUCCESSFUL</h3>
              <p className="text-xs text-emerald-400 font-bold font-mono uppercase tracking-wider">LICENSE CONFIGURED & REGISTERED</p>
            </div>

            {/* License details pane */}
            <div className="rounded-2xl bg-white/5 border border-white/5 p-4.5 space-y-3.5">
              <div className="space-y-1.5 pb-2 border-b border-white/5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Licensed To:</span>
                  <span className="font-bold text-white">{name} ({email})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">WhatsApp / Contact:</span>
                  <span className="font-mono text-slate-300 font-bold">{phone}</span>
                </div>
              </div>

              {/* Unique License Key Copy Block */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-wider text-slate-500 block mb-0.5">Master License Key</span>
                  <span className="font-mono text-sm font-semibold text-amber-400">{licenseKey}</span>
                </div>
                <button
                  onClick={handleCopyLicense}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-[10px] text-slate-300 font-mono hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
                >
                  {copiedKey ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-slate-500" />
                      <span>COPY KEY</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* IMMEDIATE FULFILLMENT BUTTONS */}
            <div className="space-y-2.5 pt-2">
              <a
                href="https://drive.google.com/drive/folders/mock-creator-vault-2026" 
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs tracking-widest uppercase transition-all shadow-xl text-center"
              >
                <ExternalLink className="h-4.5 w-4.5" />
                <span>📂 OPEN GOOGLE DRIVE MASTER CLOUD VAULT (675GB)</span>
              </a>

              <a
                href="https://drive.google.com/uc?export=download&id=mock-pdf-catalog-id" 
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900 hover:bg-slate-950 text-white border border-white/10 font-extrabold text-xs tracking-widest uppercase transition-all text-center"
              >
                <Download className="h-4.5 w-4.5" />
                <span>📥 DOWNLOAD PDF CATALOG & Notion Workspace</span>
              </a>
            </div>

            <div className="pt-2 text-center">
              <p className="text-[10px] text-slate-500 font-mono">
                A confirmation email has been dispatched to <strong className="text-slate-400 font-semibold">{email}</strong> and instant access catalog link sent via WhatsApp to <strong className="text-slate-400 font-semibold">{phone}</strong>. If you experience delay, please reach support at support@creatorvault.co
              </p>
              <button
                onClick={onClose}
                className="mt-4 text-xs font-mono text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
              >
                Close and return to portal
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
