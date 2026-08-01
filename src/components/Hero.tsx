import React, { useState } from 'react';
import { Sparkles, ArrowRight, Zap, RefreshCw, Compass } from 'lucide-react';
import { ThreeDProductViewer } from './ThreeDProductViewer';
import { Product, StyleAesthetic } from '../types';

interface HeroProps {
  onOpenAuraDna: () => void;
  onOpenShop: () => void;
  onOpenStyleUniverse?: () => void;
  featuredProducts: Product[];
  onSelectProduct: (p: Product) => void;
  activeAesthetic?: StyleAesthetic | null;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenAuraDna,
  onOpenShop,
  onOpenStyleUniverse,
  featuredProducts,
  onSelectProduct,
  activeAesthetic
}) => {
  const [selected3DModel, setSelected3DModel] = useState<'sneaker' | 'perfume' | 'hoodie'>('sneaker');

  const modelColorMap = {
    sneaker: activeAesthetic?.colorPalette[0]?.hex || '#22d3ee',
    perfume: activeAesthetic?.colorPalette[2]?.hex || '#a855f7',
    hoodie: activeAesthetic?.colorPalette[3]?.hex || '#38bdf8'
  };

  const modelNameMap = {
    sneaker: 'Vantage V1 Matrix',
    perfume: 'Liquid Oud Extrait',
    hoodie: 'Cyber Heavyweight Oversized'
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden pt-6 pb-0">
      
      {/* AMBIENT LIGHTING LAYERS */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch w-full">
          
          {/* EDITORIAL LEFT SECTION */}
          <div className="lg:col-span-5 flex flex-col justify-between z-10 space-y-6">
            <div className="pt-2 sm:pt-6">
              <p className="text-cyan-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                {activeAesthetic ? `${activeAesthetic.name.toUpperCase()} EDITION` : 'AUTUMN / WINTER 2026'}
              </p>
              
              <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-[96px] leading-[0.85] font-black tracking-tighter mb-6 font-display text-white uppercase">
                WEAR <br/>
                THE <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500">
                  {activeAesthetic ? activeAesthetic.name.toUpperCase() : 'VIBE.'}
                </span>
              </h1>

              <p className="text-gray-300 max-w-sm text-base sm:text-lg leading-relaxed font-light italic">
                {activeAesthetic ? `"${activeAesthetic.quote}"` : 'Effortless style tailored to your digital presence through predictive fashion DNA.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={onOpenShop}
                className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform shadow-xl shadow-white/10"
              >
                Explore Drops
              </button>
              
              {onOpenStyleUniverse && (
                <button
                  onClick={onOpenStyleUniverse}
                  className="px-8 py-4 backdrop-blur-md bg-white/5 border border-white/20 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Compass className="w-3.5 h-3.5 text-cyan-400" />
                  Style Universe
                </button>
              )}
            </div>
          </div>

          {/* CENTER: INTERACTIVE PRODUCT FOCUS */}
          <div className="lg:col-span-4 relative flex flex-col justify-center items-center z-10">
            
            {/* 3D Model Selector Tabs */}
            <div className="w-full flex items-center justify-between mb-3 bg-white/5 border border-white/10 p-1.5 rounded-2xl backdrop-blur-xl">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider px-2">
                3D Specimen
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSelected3DModel('sneaker')}
                  className={`px-3 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all ${
                    selected3DModel === 'sneaker'
                      ? 'bg-cyan-400 text-black shadow-md shadow-cyan-400/20'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Sneaker
                </button>
                <button
                  onClick={() => setSelected3DModel('perfume')}
                  className={`px-3 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all ${
                    selected3DModel === 'perfume'
                      ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Scent
                </button>
                <button
                  onClick={() => setSelected3DModel('hoodie')}
                  className={`px-3 py-1 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all ${
                    selected3DModel === 'hoodie'
                      ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Apparel
                </button>
              </div>
            </div>

            {/* THREE.JS VIEWER CONTAINER */}
            <div className="w-full relative">
              <ThreeDProductViewer
                modelType={selected3DModel}
                accentColor={modelColorMap[selected3DModel]}
                productName={modelNameMap[selected3DModel]}
                height="h-[380px] sm:h-[440px]"
              />

              {/* Floating 3D Metadata Element */}
              <div className="absolute -right-2 top-10 backdrop-blur-md bg-cyan-500/20 p-3.5 rounded-2xl border border-cyan-400/30 text-[10px] space-y-1.5 z-20 hidden sm:block shadow-xl">
                <p className="text-cyan-300 font-bold uppercase tracking-tighter flex items-center gap-1">
                  <Zap className="w-3 h-3 text-cyan-400" />
                  Material Density
                </p>
                <div className="w-28 h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-cyan-400 animate-pulse"></div>
                </div>
                <p className="text-white opacity-70 font-mono text-[9px] tracking-widest">SCANNING... 88%</p>
              </div>
            </div>

          </div>

          {/* RIGHT SECTION: AURA DNA PANEL */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-4 z-10">
            
            <div className="backdrop-blur-2xl bg-white/[0.03] border border-white/10 rounded-[32px] sm:rounded-[40px] p-6 flex flex-col gap-5 shadow-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-cyan-400 mb-0.5">Profile Active</p>
                  <h4 className="text-lg font-bold text-white uppercase tracking-tight font-display">
                    {activeAesthetic ? activeAesthetic.name : 'Cyber Minimalist'}
                  </h4>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-cyan-400 flex items-center justify-center animate-pulse shadow-lg shadow-cyan-400/20">
                  <div className="w-6 h-6 rounded-full bg-cyan-400/30"></div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="opacity-50">FAMILY</span>
                  <span className="text-cyan-300 font-bold">{activeAesthetic ? activeAesthetic.family : 'Cyber & Dark'}</span>
                </div>
                <div className="w-full h-[1px] bg-white/10"></div>
                
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="opacity-50">SCENT NOTE</span>
                  <span className="text-purple-400 font-bold truncate max-w-[120px]">{activeAesthetic ? activeAesthetic.matchingPerfumeNote : 'Oud & Silver'}</span>
                </div>
                <div className="w-full h-[1px] bg-white/10"></div>
                
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="opacity-50">SOUNDTRACK</span>
                  <span className="text-white font-bold truncate max-w-[120px]">{activeAesthetic ? activeAesthetic.musicVibe : 'Synthwave'}</span>
                </div>
              </div>

              <button
                onClick={onOpenAuraDna}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-cyan-500/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3 h-3 text-cyan-200" />
                Refresh Your DNA
              </button>
            </div>

            {/* SQUARED STAT CARDS */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-3.5 backdrop-blur-md">
                <span className="text-xl mb-1">👟</span>
                <p className="text-[9px] uppercase tracking-tighter opacity-60">Matches</p>
                <p className="text-xs font-bold text-white">12 Sneakers</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-3.5 backdrop-blur-md">
                <span className="text-xl mb-1">🧪</span>
                <p className="text-[9px] uppercase tracking-tighter opacity-60">Scent DNA</p>
                <p className="text-xs font-bold text-white truncate max-w-[90px]">{activeAesthetic ? activeAesthetic.matchingPerfumeNote.split('&')[0] : 'Oud & Metal'}</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* SCROLLING RAIL / FOOTNOTE */}
      <div className="w-full h-12 border-t border-white/10 flex items-center overflow-hidden bg-black/50 backdrop-blur-md mt-6">
        <div className="flex gap-12 whitespace-nowrap text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 animate-ticker">
          <span>* AI POWERED PERSONALIZATION *</span>
          <span>GLOBAL SHIPPING *</span>
          <span>EXCLUSIVE DROPS EVERY FRIDAY *</span>
          <span>AURA DNA PATENT PENDING *</span>
          <span>JOIN THE CLUB *</span>
          <span>BUILT FOR THE NEXT GEN *</span>
          <span>WEAR THE VIBE *</span>
          <span>* AI POWERED PERSONALIZATION *</span>
          <span>GLOBAL SHIPPING *</span>
          <span>EXCLUSIVE DROPS EVERY FRIDAY *</span>
          <span>AURA DNA PATENT PENDING *</span>
          <span>JOIN THE CLUB *</span>
          <span>BUILT FOR THE NEXT GEN *</span>
          <span>WEAR THE VIBE *</span>
        </div>
      </div>

    </section>
  );
};

