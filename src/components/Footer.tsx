import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Globe, Instagram, Twitter } from 'lucide-react';

interface FooterProps {
  onOpenAuraDna: () => void;
  onOpenShop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAuraDna, onOpenShop }) => {
  return (
    <footer className="border-t border-white/10 bg-[#050505]/90 backdrop-blur-2xl text-neutral-400 text-xs py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* NEWSLETTER BANNER */}
      <div className="p-8 rounded-[32px] bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-black border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
        <div className="space-y-1">
          <div className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 font-display">
            Join AURACLUB VIP Insiders
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-xs text-neutral-400">Receive private drop notifications, exclusive AURA DNA styling insights, and secret 20% discounts.</p>
        </div>

        <div className="flex w-full md:w-auto gap-2">
          <input
            type="email"
            placeholder="Enter your email..."
            className="px-5 py-3 rounded-full bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-cyan-400 w-full sm:w-64"
          />
          <button className="px-8 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-xs uppercase tracking-widest shrink-0 transition-all">
            Join VIP
          </button>
        </div>
      </div>

      {/* FOOTER LINKS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6">
        
        <div className="space-y-3">
          <div className="text-sm font-black text-white uppercase tracking-widest font-sans">
            AURA<span className="text-cyan-400">CLUB</span>
          </div>
          <p className="text-neutral-500 leading-relaxed">
            "Effortless Style. Personal Presence."<br />
            Wear the Vibe.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-white font-bold uppercase tracking-wider">Navigation</div>
          <ul className="space-y-1.5 text-neutral-400">
            <li><button onClick={onOpenShop} className="hover:text-white transition-colors">Shop All Products</button></li>
            <li><button onClick={onOpenAuraDna} className="hover:text-cyan-300 transition-colors">AURA DNA AI Analysis</button></li>
            <li><button onClick={onOpenShop} className="hover:text-white transition-colors">3D Sneaker Lattice</button></li>
            <li><button onClick={onOpenShop} className="hover:text-white transition-colors">Molecular Perfumery</button></li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-white font-bold uppercase tracking-wider">Client Services</div>
          <ul className="space-y-1.5 text-neutral-400">
            <li><span>2-Day Worldwide Express</span></li>
            <li><span>30-Day Complimentary Returns</span></li>
            <li><span>Olfactory Authenticity Guarantee</span></li>
            <li><span>Sustainability & Bio-TPU</span></li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-white font-bold uppercase tracking-wider">Flagships</div>
          <div className="text-neutral-400 space-y-1">
            <div>PARIS: 14 Rue du Faubourg Saint-Honoré</div>
            <div>TOKYO: 5-7-1 Minamiaoyama, Minato-ku</div>
            <div>NEW YORK: 742 Fifth Avenue</div>
          </div>
        </div>

      </div>

      {/* COPYRIGHT BOTTOM BAR */}
      <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-500 font-mono text-[11px]">
        <div>© 2026 AURACLUB INC. ALL RIGHTS RESERVED.</div>
        <div className="flex items-center gap-4">
          <span>TERMS OF SERVICE</span>
          <span>PRIVACY POLICY</span>
          <span>SYSTEM STATUS: 100% OPERATIONAL</span>
        </div>
      </div>

    </footer>
  );
};
