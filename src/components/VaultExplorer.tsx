import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CATEGORIES, ASSETS } from "../data";
import { Search, Sparkles, Filter, CheckCircle2, MessageSquare, Download, Folder, FileCode, Check } from "lucide-react";

interface VaultExplorerProps {
  onOpenCheckout?: (price: number, name: string) => void;
}

export default function VaultExplorer({ onOpenCheckout }: VaultExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [clickedAssetId, setClickedAssetId] = useState<string | null>(null);

  // Filter categories helper
  const filteredAssets = useMemo(() => {
    return ASSETS.filter((asset) => {
      const matchCategory = selectedCategory === "all" || asset.categoryId === selectedCategory;
      const matchSearch = 
        asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAssetInquiry = (assetTitle: string) => {
    if (onOpenCheckout) {
      onOpenCheckout(249, `Creator Vault 2026 - ${assetTitle}`);
    } else {
      const el = document.getElementById("pricing-selector");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div id="contents" className="w-full py-20 px-4 bg-luxury-navy text-gray-200">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-luxury-border/30">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gold-950/40 border border-gold-400/20 text-gold-400 text-xs font-semibold rounded-full font-mono uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>Full Access File Explorer</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
              Explore the <span className="text-gold-gradient">Digital Vault</span>
            </h2>
            <p className="text-sm md:text-base text-gray-400">
              One organized PDF acts as your lifetime cloud launcher. Search or filter below to see a partial preview of index assets locked inside.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-500" />
            </div>
            <input
              type="text"
              placeholder="Search assets (e.g., Notion, prompt)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-900 border border-luxury-border rounded-xl text-sm text-gray-300 placeholder:text-gray-500 focus:outline-none focus:border-gold-400 transition-colors shadow-inner"
              id="asset-search-input"
            />
          </div>
        </div>

        {/* Category Toggles (Grid on Mobile, Flex on Desktop) */}
        <div className="flex flex-wrap gap-2">
          {/* Default ALL tab */}
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold font-mono tracking-wide uppercase transition-all border ${
              selectedCategory === "all"
                ? "bg-gold-400 text-slate-950 border-gold-400 font-extrabold"
                : "bg-slate-900 border-luxury-border/60 text-gray-400 hover:text-white"
            }`}
          >
            All Bundles ({ASSETS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const count = ASSETS.filter((a) => a.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono tracking-wide uppercase transition-all border ${
                  selectedCategory === cat.id
                    ? "bg-gold-400 text-slate-950 border-gold-400 font-extrabold"
                    : "bg-slate-900 border-luxury-border/60 text-gray-400 hover:text-white hover:border-gold-400/20"
                }`}
              >
                <span>{cat.name}</span>
                <span className={`px-1.5 py-0.5 rounded text-[9px] ${selectedCategory === cat.id ? "bg-slate-950 text-gold-400 font-bold" : "bg-slate-950 text-gray-500"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asset Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAssets.length > 0 ? (
              filteredAssets.map((asset) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={asset.id}
                  className="group relative rounded-2xl bg-luxury-card/90 border border-luxury-border/60 p-5 flex flex-col justify-between hover:border-gold-400/30 transition-all shadow-lg hover:shadow-gold-400/5 cursor-pointer"
                  onClick={() => setClickedAssetId(clickedAssetId === asset.id ? null : asset.id)}
                >
                  {/* Decorative gold background node */}
                  <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-br from-gold-400/5 to-transparent pointer-events-none rounded-tr-2xl" />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      {asset.badge ? (
                        <span className="text-[9px] uppercase font-mono bg-gold-950/60 border border-gold-400/30 text-gold-400 px-2 py-0.5 rounded font-extrabold">
                          {asset.badge}
                        </span>
                      ) : (
                        <div className="h-2 w-2 rounded-full bg-blue-500" />
                      )}

                      {asset.fileFormat && (
                        <span className="text-[10px] text-gray-400 font-mono font-medium tracking-wider bg-slate-950/60 px-2 py-0.5 rounded border border-luxury-border/40">
                          {asset.fileFormat}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5 text-left">
                      <h4 className="font-sans font-bold text-base text-white group-hover:text-gold-300 transition-colors flex items-start gap-1.5 leading-snug">
                        <Folder className="h-4.5 w-4.5 text-gold-400 shrink-0 mt-0.5" />
                        <span>{asset.title}</span>
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed min-h-[40px]">
                        {asset.description}
                      </p>
                    </div>
                  </div>

                  {/* Open details slide out/drawer mock inside the card */}
                  <div className="border-t border-luxury-border/40 mt-4 pt-4 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500 uppercase font-mono flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Ready inside PDF Vault</span>
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href="https://cosmofeed.com/"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="inline-flex items-center gap-1 text-[11px] text-gold-400 font-bold hover:text-gold-300 font-mono transition-colors border border-gold-400/20 rounded-full px-2.5 py-1 bg-gold-950/20 group-hover:border-gold-400/50 block"
                        title="Secure Direct Payment / Buy"
                      >
                        <span>Secure Buy</span>
                        <Sparkles className="h-3 w-3 text-gold-400" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center space-y-3">
                <p className="text-gray-400">No assets matching "<strong>{searchQuery}</strong>" found inside this selection.</p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                  className="text-xs font-bold font-mono uppercase bg-gold-400 text-slate-950 px-4 py-2 rounded-xl"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Global Catalog Overview Summary Banner */}
        <div className="grid sm:grid-cols-3 gap-4 border border-luxury-border rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-2xl font-extrabold text-white">3,345+ Assets</h4>
            <p className="text-xs text-gray-400">Carefully structured and fully categorized cloud repositories</p>
          </div>
          <div className="space-y-1 border-y sm:border-y-0 sm:border-x border-luxury-border/50 py-4 sm:py-0 sm:px-6">
            <h4 className="text-2xl font-extrabold text-white">Instant Copy</h4>
            <p className="text-xs text-gray-400">Zero search drag. Tap, import directly into Figma, Notion, or Midjourney</p>
          </div>
          <div className="space-y-1 sm:pl-6">
            <h4 className="text-2xl font-extrabold text-white">Lifetime Upgrades</h4>
            <p className="text-xs text-gray-400">Never buy another asset suite. Updates included on Google Drive cloud links</p>
          </div>
        </div>

      </div>
    </div>
  );
}
