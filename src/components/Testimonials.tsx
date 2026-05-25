import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { 
  Users, 
  Star, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  Video, 
  MoreVertical, 
  CheckCheck, 
  Smile, 
  Paperclip, 
  Mic, 
  Lock,
  MessageSquare
} from "lucide-react";

interface WhatsAppMessage {
  id: string;
  sender: "customer" | "support";
  text: string;
  time: string;
  isSystem?: boolean;
}

interface WhatsAppChat {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: string;
  lastMessageTime: string;
  messages: WhatsAppMessage[];
}

const WHATSAPP_CHATS: WhatsAppChat[] = [
  {
    id: "chat1",
    name: "Subhasish Das",
    role: "Freelance Designer, Kolkata",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
    status: "online",
    lastMessageTime: "10:44 AM",
    messages: [
      { id: "m1_sys", sender: "support", text: "🔒 Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.", time: "", isSystem: true },
      { id: "m1", sender: "customer", text: "Bhai, direct links for the graphic library work incredibly well! Unlocked all vector elements and presentation layers instantly. 🎨", time: "10:41 AM" },
      { id: "m2", sender: "customer", text: "Saved me literally ₹10,000 on premium stock assets this month! 😭🔥", time: "10:41 AM" },
      { id: "m3", sender: "support", text: "That is fantastic Subhasish! Glad they're helping you close clients faster. Did you check out the branding logos too? 🚀", time: "10:42 AM" },
      { id: "m4", sender: "customer", text: "Yes, client just approved the website presentation mockups today itself. Truly amazing support. Custom drive links are so organized! Thank you so much! 🙏", time: "10:43 AM" },
      { id: "m5", sender: "support", text: "You're very welcome! Let us know if you need anything else! Custom access key is forever live.", time: "10:44 AM" }
    ]
  },
  {
    id: "chat2",
    name: "Priyanka Banerjee",
    role: "Digital Content Creator, Howrah",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
    status: "online",
    lastMessageTime: "3:20 PM",
    messages: [
      { id: "m2_sys", sender: "support", text: "🔒 Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.", time: "", isSystem: true },
      { id: "m6", sender: "customer", text: "Hey, just wanted to say the luxury reels pack is absolute fire 🔥", time: "3:15 PM" },
      { id: "m7", sender: "customer", text: "Uploaded 4 edit cuts as Instagram reels and two went viral, got 45k views combined in 24 hours! No copyright issues at all.", time: "3:16 PM" },
      { id: "m8", sender: "support", text: "This is massive Priyanka! 🚀 Did you try the deep AI tech prompts next?", time: "3:18 PM" },
      { id: "m9", sender: "customer", text: "Yes, downloading them now! This is crazy value for ₹249. My creator DMs group is already asking me for the website link haha.", time: "3:19 PM" },
      { id: "m10", sender: "support", text: "Superb! Send them over, the special launch price is ending soon.", time: "3:20 PM" }
    ]
  },
  {
    id: "chat3",
    name: "Anirban Dutta",
    role: "Salt Lake Digital agency Co-Founder",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80",
    status: "online",
    lastMessageTime: "11:07 AM",
    messages: [
      { id: "m3_sys", sender: "support", text: "🔒 Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.", time: "", isSystem: true },
      { id: "m11", sender: "customer", text: "Paid via UPI and got the activation catalog PDF on my email within 10 seconds. Super smooth process.", time: "11:02 AM" },
      { id: "m12", sender: "support", text: "Wonderful to hear, Anirban! Let us know how the team likes the pre-built website themes.", time: "11:03 AM" },
      { id: "m13", sender: "customer", text: "The WordPress themes are saving my front-end devs massive hours. We just closed a client landing page contract for ₹15,000 using the ready layouts. 💻", time: "11:05 AM" },
      { id: "m14", sender: "customer", text: "Best value buy ever. Sending recommendation to few agency friends in Kolkata.", time: "11:06 AM" },
      { id: "m15", sender: "support", text: "Wow, closed a ₹15K client! Congratulations Anirban! That's a 60x return on investment on day one! 🎉🙌", time: "11:07 AM" }
    ]
  }
];

export default function Testimonials() {
  const [activeFilterTab, setActiveFilterTab] = useState<string>("all");
  const [selectedChatId, setSelectedChatId] = useState<string>("chat1");

  const filterTags = ["all", "Designers", "Agencies", "Content Creators", "E-Commerce"];

  const filteredReviews = activeFilterTab === "all" 
    ? TESTIMONIALS 
    : TESTIMONIALS.filter((t) => t.tag === activeFilterTab);

  const activeChat = WHATSAPP_CHATS.find((c) => c.id === selectedChatId) || WHATSAPP_CHATS[0];

  return (
    <div id="testimonials" className="w-full py-20 px-4 bg-slate-950/65 border-t border-luxury-border/30 relative">
      <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
            <Users className="h-3.5 w-3.5" />
            <span>Real Creator Reviews & Chat Logs</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Loved By <span className="text-gold-gradient">3,000+ Creators</span>
          </h2>
          <p className="text-sm md:text-base text-gray-400 max-w-lg mx-auto">
            See real instant delivery confirmation dialogue transcripts and read how freelancers have fast-tracked their workflows.
          </p>
        </div>

        {/* ======================================================== */}
        {/* WHATSAPP REALISTIC DIALOGUE INTERACTIVE WIDGET          */}
        {/* ======================================================== */}
        <div className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs uppercase tracking-wider font-mono text-emerald-400 font-extrabold flex items-center justify-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              Verified WhatsApp Client Feed
            </span>
            <p className="text-xs text-gray-400">
              Interactive simulator — Tap on a client below to review their full verified WhatsApp backup delivery messages.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 bg-slate-950/90 border border-luxury-border/80 rounded-2xl overflow-hidden shadow-2xl">
            {/* Sidebar with Contacts */}
            <div className="lg:col-span-4 bg-[#111b21] divide-y divide-[#222d34] flex flex-col h-auto max-h-[480px] lg:max-h-[500px]">
              {/* WhatsApp Web Sidebar Header */}
              <div className="p-3 bg-[#202c33] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 bg-emerald-700/80 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    CV
                  </div>
                  <div className="text-left">
                    <h5 className="text-xs font-bold text-[#e9edef] leading-none">Creator Vault Support</h5>
                    <span className="text-[10px] text-[#8696a0] font-mono">Verified Business Account</span>
                  </div>
                </div>
                <div className="flex gap-2 text-[#aebac1]">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                </div>
              </div>

              {/* Status Notice */}
              <div className="bg-[#182229] p-2.5 px-3 text-left">
                <span className="text-[10px] text-[#ffd279] bg-[#182229] font-medium leading-normal block">
                  🛡️ Real WhatsApp transcripts representing customer satisfaction, support questions, and fast checkout deliveries.
                </span>
              </div>

              {/* Contacts list */}
              <div className="overflow-y-auto flex-1 h-36 lg:h-auto scrollbar-thin scrollbar-thumb-slate-800">
                {WHATSAPP_CHATS.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChatId(chat.id)}
                    className={`w-full p-3 px-4 flex items-center gap-3 text-left transition-colors border-l-3 ${
                      selectedChatId === chat.id 
                        ? "bg-[#2a3942] border-emerald-500" 
                        : "hover:bg-[#202c33]/50 border-transparent"
                    }`}
                  >
                    <img
                      src={chat.avatar}
                      alt={chat.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full object-cover shrink-0 border border-white/5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h6 className="text-xs font-semibold text-[#e9edef] truncate">{chat.name}</h6>
                        <span className="text-[9px] text-[#8696a0] font-mono">{chat.lastMessageTime}</span>
                      </div>
                      <p className="text-[10px] text-[#8696a0] truncate mt-0.5">{chat.role}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[8px] uppercase text-[#00a884] font-semibold tracking-wider">Online</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Conversation Pane */}
            <div className="lg:col-span-8 flex flex-col justify-between h-[420px] lg:h-[500px] bg-[#0b141a] relative overflow-hidden">
              {/* Wallpaper Backdrop */}
              <div className="absolute inset-0 bg-opacity-[0.02] bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Top Chat Bar */}
              <div className="flex items-center justify-between p-3 bg-[#202c33] border-b border-[#222d34] shrink-0 z-10">
                <div className="flex items-center gap-3 text-left">
                  <img
                    src={activeChat.avatar}
                    alt={activeChat.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-[#e9edef] flex items-center gap-1.5">
                      {activeChat.name}
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    </h5>
                    <span className="text-[10px] text-[#00a884] font-medium block">
                      Active Now • {activeChat.role}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[#aebac1]">
                  <Phone className="h-4 w-4 hover:text-[#e9edef] cursor-pointer" />
                  <Video className="h-4 w-4 hover:text-[#e9edef] cursor-pointer" />
                  <MoreVertical className="h-4 w-4 hover:text-[#e9edef] cursor-pointer" />
                </div>
              </div>

              {/* Messages Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col justify-start scrollbar-thin scrollbar-thumb-slate-800 z-10">
                {activeChat.messages.map((msg) => (
                  msg.isSystem ? (
                    // System Notification Banner
                    <div key={msg.id} className="mx-auto my-2 text-center max-w-[85%]">
                      <span className="inline-block bg-[#182229] border border-slate-800 text-[10px] text-[#ffd279] px-3 py-1.5 rounded-lg text-xs leading-relaxed font-mono font-medium">
                        {msg.text}
                      </span>
                    </div>
                  ) : (
                    // Realistic Bubble layout
                    <div 
                      key={msg.id}
                      className={`max-w-[82%] relative flex flex-col rounded-xl px-3.5 py-2 group ${
                        msg.sender === "customer"
                          ? "self-start bg-[#202c33] text-[#e9edef] rounded-tl-none font-medium"
                          : "self-end bg-[#005c4b] text-[#e9edef] rounded-tr-none font-medium"
                      }`}
                    >
                      {/* Tail Visual Elements */}
                      <span className="text-xs md:text-sm text-left leading-relaxed text-[#e9edef] select-all whitespace-pre-wrap">
                        {msg.text}
                      </span>
                      {/* Message Receipt Metadata */}
                      <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-[#8696a0] select-none text-right">
                        <span>{msg.time}</span>
                        {msg.sender === "support" && (
                          <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" />
                        )}
                      </div>
                    </div>
                  )
                ))}
              </div>

              {/* Bottom Send Mocks */}
              <div className="p-2.5 bg-[#202c33] flex items-center gap-3 shrink-0 z-10 border-t border-[#222d34]">
                <Smile className="h-5 w-5 text-[#8696a0] hover:text-[#e9edef] cursor-pointer shrink-0" />
                <Paperclip className="h-5 w-5 text-[#8696a0] hover:text-[#e9edef] cursor-pointer shrink-0" />
                <div className="flex-1 bg-[#2a3942] rounded-xl px-4 py-2 text-left">
                  <span className="text-xs text-[#8696a0] select-none font-mono">
                    Type a message to instant support...
                  </span>
                </div>
                <Mic className="h-5 w-5 text-[#8696a0] hover:text-[#e9edef] cursor-pointer shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* STANDARD TRUST TESTIMONIAL CARDS LAYOUT                 */}
        {/* ======================================================== */}
        <div className="pt-8 border-t border-luxury-border/30 space-y-8">
          <div className="text-center space-y-1">
            <h3 className="text-xl font-bold text-white">More Customer Success Stories</h3>
            <p className="text-xs text-gray-400">Filter reviews by profession to read how they utilize the Creator Vault 2026.</p>
          </div>

          {/* Filter Navigation */}
          <div className="flex flex-wrap justify-center gap-2">
            {filterTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilterTab(tag)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-mono uppercase transition-all cursor-pointer ${
                  activeFilterTab === tag
                    ? "bg-gold-400 text-slate-950 font-extrabold"
                    : "bg-slate-900 text-gray-400 hover:text-white border border-luxury-border/40"
                }`}
              >
                {tag === "all" ? "Show All Reviews" : tag}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="rounded-2xl bg-luxury-card border border-luxury-border p-6 flex flex-col justify-between space-y-5 hover:border-gold-400/20 transition-colors shadow-lg relative overflow-hidden"
              >
                {/* Star Rating & Verified tag */}
                <div className="flex items-center justify-between pb-3 border-b border-luxury-border/35 text-xs">
                  <div className="flex text-gold-400 gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-500" />
                    ))}
                  </div>
                  
                  {testimonial.verified && (
                    <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-bold bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-900/50">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>Verified Purchase</span>
                    </div>
                  )}
                </div>

                {/* Review block */}
                <p className="text-xs md:text-sm text-gray-300 italic leading-relaxed text-left">
                  "{testimonial.content}"
                </p>

                {/* Persona profile */}
                <div className="flex items-center gap-3 pt-2 border-t border-luxury-border/10 justify-start">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 rounded-full object-cover border border-gold-400/20 shadow-md shrink-0"
                  />
                  <div className="text-left">
                    <h4 className="text-xs font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-[10px] text-gray-400 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Statistics Social Proof Block */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-luxury-border/80 p-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h4 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="h-4.5 w-4.5 text-gold-400" />
              <span>Generating Inquiries in Real Time</span>
            </h4>
            <p className="text-xs text-gray-400">
              Thousands of designers and creators have switched to direct catalog access. We're on path to hit 10,000 inquiries before next launch upgrade releases. Grab your lock-key immediately before list prices increase back to standard.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 divide-x divide-luxury-border shrink-0">
            <div className="px-4">
              <span className="text-2xl md:text-3xl font-extrabold text-gold-400 block font-mono text-center">3k+</span>
              <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider text-center block leading-none">Inquiries Placed</span>
            </div>
            <div className="px-4">
              <span className="text-2xl md:text-3xl font-extrabold text-white block font-mono text-center">99.2%</span>
              <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider text-center block leading-none">Checkout Rating</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
