import React, { useState } from 'react';
import { Sparkles, Search, SlidersHorizontal, Music, Droplet, ArrowUpRight, Plus, X, Layers, Check, RefreshCw } from 'lucide-react';
import { StyleAesthetic, AestheticFamily, Product } from '../types';

interface StyleUniverseExplorerProps {
  aesthetics: StyleAesthetic[];
  activeAesthetic: StyleAesthetic | null;
  onSelectAesthetic: (aesthetic: StyleAesthetic) => void;
  products: Product[];
  onOpenQuickView: (product: Product) => void;
  onAddNewAesthetic?: (newAesthetic: StyleAesthetic) => void;
}

export const StyleUniverseExplorer: React.FC<StyleUniverseExplorerProps> = ({
  aesthetics,
  activeAesthetic,
  onSelectAesthetic,
  products,
  onOpenQuickView,
  onAddNewAesthetic
}) => {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMoodBoardModal, setActiveMoodBoardModal] = useState<StyleAesthetic | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Form state for creating custom aesthetic
  const [newForm, setNewForm] = useState({
    name: '',
    family: 'Cyber & Dark' as AestheticFamily,
    tagline: '',
    description: '',
    quote: '',
    musicVibe: '',
    matchingPerfumeNote: '',
    coverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    hex1: '#00e5ff',
    hex2: '#050505',
    hex3: '#d946ef',
    hex4: '#64748b'
  });

  const families: string[] = [
    'All',
    'Cyber & Dark',
    'Luxury & Chic',
    'Soft & Whimsical',
    'Subculture & Y2K',
    'Minimal & Modern',
    'Street & Urban'
  ];

  const filteredAesthetics = aesthetics.filter(a => {
    const matchesFamily = selectedFamily === 'All' || a.family === selectedFamily;
    const matchesSearch = searchQuery === '' || 
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.musicVibe.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.matchingPerfumeNote.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFamily && matchesSearch;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.name) return;

    const newAesthetic: StyleAesthetic = {
      id: `custom-${Date.now()}`,
      name: newForm.name,
      family: newForm.family,
      coverImage: newForm.coverImage,
      heroBannerImage: newForm.coverImage,
      tagline: newForm.tagline || 'Custom synthesized aesthetic',
      description: newForm.description || 'Personalized AI aesthetic created in AURACLUB.',
      quote: newForm.quote || 'Fashion is the armor to survive everyday life.',
      colorPalette: [
        { name: 'Color 1', hex: newForm.hex1 },
        { name: 'Color 2', hex: newForm.hex2 },
        { name: 'Color 3', hex: newForm.hex3 },
        { name: 'Color 4', hex: newForm.hex4 }
      ],
      musicVibe: newForm.musicVibe || 'Ambient Electronic',
      matchingPerfumeNote: newForm.matchingPerfumeNote || 'Oud & Silver',
      fabricTextures: ['Technical Cotton', 'Sheer Silk', 'Embossed Leather'],
      moodBoardImages: [
        newForm.coverImage,
        'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop'
      ],
      matchedProductIds: ['c1', 's1', 'p1'],
      trendingInfluencers: ['@auraclub_insider'],
      accentGradient: 'from-cyan-400 via-purple-500 to-pink-500',
      aiPromptRecipe: `Editorial fashion campaign for ${newForm.name}, dramatic lighting`
    };

    if (onAddNewAesthetic) {
      onAddNewAesthetic(newAesthetic);
    }
    setIsCreateModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>AI STYLE UNIVERSE</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-display">
            Explore Aesthetics.
          </h1>
          <p className="text-neutral-400 text-sm max-w-2xl">
            Instead of browsing plain categories, immerse yourself in complete visual universes. Select an aesthetic to instantly transform the entire storefront experience.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>Add Aesthetic</span>
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Family Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          {families.map((fam) => (
            <button
              key={fam}
              onClick={() => setSelectedFamily(fam)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedFamily === fam
                  ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/20'
                  : 'bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300'
              }`}
            >
              {fam}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search aesthetics, scents, music..."
            className="w-full bg-white/5 border border-white/10 pl-10 pr-4 py-2.5 rounded-full text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
          />
        </div>
      </div>

      {/* AESTHETICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAesthetics.map((a) => {
          const isActive = activeAesthetic?.id === a.id;
          return (
            <div
              key={a.id}
              className={`group relative rounded-[32px] overflow-hidden border transition-all duration-500 flex flex-col justify-between h-[480px] backdrop-blur-xl ${
                isActive
                  ? 'border-cyan-400 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-400'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20'
              }`}
            >
              {/* Background Image with Dark Vignette */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={a.coverImage}
                  alt={a.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
              </div>

              {/* Active Badge */}
              {isActive && (
                <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-cyan-400 text-black text-[10px] font-mono font-black uppercase tracking-widest flex items-center gap-1 shadow-lg shadow-cyan-400/40">
                  <Check className="w-3 h-3" />
                  <span>ACTIVE STOREFRONT</span>
                </div>
              )}

              {/* TOP CARD CONTENT */}
              <div className="relative z-10 p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-cyan-300">
                    {a.family}
                  </span>
                  {a.isTrending && (
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300">
                      TRENDING
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black text-white uppercase tracking-tight font-display pt-2 group-hover:text-cyan-300 transition-colors">
                  {a.name}
                </h3>
                <p className="text-xs text-neutral-300 font-light italic line-clamp-2">
                  "{a.tagline}"
                </p>
              </div>

              {/* BOTTOM CARD CONTENT & MOOD METRICS */}
              <div className="relative z-10 p-6 space-y-4">
                
                {/* Micro Badges: Music & Scent */}
                <div className="space-y-1.5 text-[11px] font-mono">
                  <div className="flex items-center gap-2 text-neutral-300 bg-black/40 p-2 rounded-xl border border-white/10 backdrop-blur-md">
                    <Music className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">{a.musicVibe}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-300 bg-black/40 p-2 rounded-xl border border-white/10 backdrop-blur-md">
                    <Droplet className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="truncate">{a.matchingPerfumeNote}</span>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5">
                    {a.colorPalette.map((col, idx) => (
                      <span
                        key={idx}
                        className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setActiveMoodBoardModal(a)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-bold uppercase tracking-wider flex items-center gap-1 group/btn"
                  >
                    <span>Mood Board</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

                {/* ACTION BUTTON */}
                <button
                  onClick={() => onSelectAesthetic(a)}
                  className={`w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    isActive
                      ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/20'
                      : 'bg-white/10 hover:bg-white/20 border border-white/15 text-white'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isActive ? 'Storefront Applied' : 'Apply to Storefront'}</span>
                </button>

              </div>
            </div>
          );
        })}
      </div>

      {/* FULL MOOD BOARD MODAL */}
      {activeMoodBoardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-[#0a0b10] border border-white/15 rounded-[36px] overflow-hidden shadow-2xl p-6 sm:p-10 space-y-8 my-8">
            
            <button
              onClick={() => setActiveMoodBoardModal(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* MOOD BOARD HEADER */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>EDITORIAL MOOD BOARD</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight font-display">
                {activeMoodBoardModal.name} Universe
              </h2>
              <p className="text-neutral-300 text-sm max-w-xl italic">
                "{activeMoodBoardModal.quote}"
              </p>
            </div>

            {/* MOOD BOARD IMAGES GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeMoodBoardModal.moodBoardImages.map((img, i) => (
                <div key={i} className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 relative group">
                  <img src={img} alt="Mood detail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-mono text-cyan-300 uppercase tracking-widest">
                    ASSET #0{i+1} • {activeMoodBoardModal.fabricTextures[i] || 'Fabric Texture'}
                  </span>
                </div>
              ))}
            </div>

            {/* SPECS & METRICS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono">
              <div>
                <span className="text-neutral-400 block text-[10px] uppercase mb-1">Color Palette</span>
                <div className="flex items-center gap-1.5">
                  {activeMoodBoardModal.colorPalette.map((col, idx) => (
                    <div key={idx} className="flex items-center gap-1">
                      <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: col.hex }} />
                      <span className="text-[10px] text-neutral-300">{col.hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-neutral-400 block text-[10px] uppercase mb-1">Soundtrack Vibe</span>
                <span className="text-cyan-300 font-bold">{activeMoodBoardModal.musicVibe}</span>
              </div>

              <div>
                <span className="text-neutral-400 block text-[10px] uppercase mb-1">Molecular Scent</span>
                <span className="text-purple-300 font-bold">{activeMoodBoardModal.matchingPerfumeNote}</span>
              </div>

              <div>
                <span className="text-neutral-400 block text-[10px] uppercase mb-1">Gen Z Trend Status</span>
                <span className="text-emerald-400 font-bold">98% Viral Index</span>
              </div>
            </div>

            {/* CURATED MATCHING PRODUCTS */}
            <div className="space-y-4 pt-2">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Curated Specimen Matches in Storefront</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {products
                  .filter(p => activeMoodBoardModal.matchedProductIds.includes(p.id) || p.auraArchetypes.some(arch => activeMoodBoardModal.name.toLowerCase().includes(arch.toLowerCase())))
                  .slice(0, 3)
                  .map(p => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setActiveMoodBoardModal(null);
                        onOpenQuickView(p);
                      }}
                      className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 cursor-pointer transition-all flex items-center gap-3 group"
                    >
                      <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="overflow-hidden">
                        <div className="text-xs font-bold text-white truncate group-hover:text-cyan-300">{p.name}</div>
                        <div className="text-[10px] text-cyan-400 font-mono">${p.price}</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* MODAL ACTION */}
            <div className="pt-4 flex gap-4">
              <button
                onClick={() => {
                  onSelectAesthetic(activeMoodBoardModal);
                  setActiveMoodBoardModal(null);
                }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-black font-black uppercase text-xs tracking-widest hover:scale-[1.01] transition-transform shadow-xl shadow-cyan-500/20"
              >
                Apply {activeMoodBoardModal.name} Storefront Look
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CREATE CUSTOM AESTHETIC MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl">
          <div className="relative w-full max-w-lg bg-[#0d0f17] border border-white/15 rounded-[32px] p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-white uppercase font-display">
                Synthesize Custom Aesthetic
              </h3>
              <p className="text-xs text-neutral-400">
                Define a new style universe to expand AURACLUB's catalog.
              </p>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-neutral-400 mb-1">Aesthetic Name</label>
                <input
                  type="text"
                  required
                  value={newForm.name}
                  onChange={e => setNewForm({...newForm, name: e.target.value})}
                  placeholder="e.g. Cyber Balletcore"
                  className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Category Family</label>
                <select
                  value={newForm.family}
                  onChange={e => setNewForm({...newForm, family: e.target.value as AestheticFamily})}
                  className="w-full bg-[#161a26] border border-white/10 px-4 py-2.5 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  {families.filter(f => f !== 'All').map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Tagline</label>
                <input
                  type="text"
                  value={newForm.tagline}
                  onChange={e => setNewForm({...newForm, tagline: e.target.value})}
                  placeholder="e.g. Neon tulle with cybernetic lace"
                  className="w-full bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-400 mb-1">Music Vibe</label>
                  <input
                    type="text"
                    value={newForm.musicVibe}
                    onChange={e => setNewForm({...newForm, musicVibe: e.target.value})}
                    placeholder="e.g. Hyperpop / Lofi"
                    className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-neutral-400 mb-1">Perfume Note</label>
                  <input
                    type="text"
                    value={newForm.matchingPerfumeNote}
                    onChange={e => setNewForm({...newForm, matchingPerfumeNote: e.target.value})}
                    placeholder="e.g. Electric Jasmine"
                    className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Color Hex Codes</label>
                <div className="grid grid-cols-4 gap-2">
                  <input type="color" value={newForm.hex1} onChange={e => setNewForm({...newForm, hex1: e.target.value})} className="w-full h-9 rounded-lg bg-transparent cursor-pointer" />
                  <input type="color" value={newForm.hex2} onChange={e => setNewForm({...newForm, hex2: e.target.value})} className="w-full h-9 rounded-lg bg-transparent cursor-pointer" />
                  <input type="color" value={newForm.hex3} onChange={e => setNewForm({...newForm, hex3: e.target.value})} className="w-full h-9 rounded-lg bg-transparent cursor-pointer" />
                  <input type="color" value={newForm.hex4} onChange={e => setNewForm({...newForm, hex4: e.target.value})} className="w-full h-9 rounded-lg bg-transparent cursor-pointer" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-cyan-400 text-black font-bold uppercase text-xs tracking-widest hover:bg-cyan-300 transition-colors pt-2"
              >
                Synthesize & Add Aesthetic
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
