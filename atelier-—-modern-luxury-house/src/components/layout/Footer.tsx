import React, { useState } from 'react';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  ArrowRight, 
  Globe, 
  ShieldCheck, 
  Sparkles,
  Check
} from 'lucide-react';
import { useShop, CURRENCIES } from '../../context/ShopContext';

export const Footer: React.FC = () => {
  const { navigateTo, updateFilter, showToast, currency, setCurrency } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [footerCurrencyDropdown, setFooterCurrencyDropdown] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showToast('Privilege Invitation Sent', 'Check your inbox for 10% welcome invitation code.', 'gold');
    setEmail('');
  };

  return (
    <footer className="bg-[#121212] text-neutral-300 pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Top Section: Brand Statement & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-3xl font-serif font-extrabold tracking-[0.2em] text-white">
              ATELIER
            </span>
            <p className="text-xs font-semibold tracking-widest text-[#C5A059] uppercase">
              PARIS • MILAN • TOKYO • NEW YORK
            </p>
            <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
              ATELIER is an enterprise haute fashion house dedicated to timeless craftsmanship, bespoke Mongolian cashmere outerwear, Italian leather accessories, and hand-poured Grasse perfumery.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-full bg-neutral-900 hover:bg-[#C5A059] hover:text-black text-neutral-300 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-neutral-900 hover:bg-[#C5A059] hover:text-black text-neutral-300 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-neutral-900 hover:bg-[#C5A059] hover:text-black text-neutral-300 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-7 bg-neutral-900/80 p-8 rounded-2xl border border-neutral-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#C5A059] text-xs font-bold uppercase tracking-widest mb-2">
                <Sparkles className="w-4 h-4" /> The ATELIER Gazette & Private Drops
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                Join our private collector society
              </h3>
              <p className="text-xs text-neutral-400 max-w-lg mb-6">
                Receive confidential lookbook invitations, private trunk show notifications, and a complimentary $100 voucher code towards your inaugural creation.
              </p>
            </div>

            {subscribed ? (
              <div className="p-4 bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-xl text-[#C5A059] text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4" /> Thank you for subscribing. Check your inbox for code WELCOME10.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your confidential email address..."
                  required
                  className="flex-1 bg-black/60 border border-neutral-700 focus:border-[#C5A059] text-white text-xs px-4 py-3.5 rounded-xl outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="py-3.5 px-6 bg-[#C5A059] hover:bg-[#d6b068] text-black font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Request Invitation <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Middle Columns: Sitemap Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-neutral-800 text-xs">
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[#C5A059] mb-4">
              Creations
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button 
                  onClick={() => { updateFilter('category', 'clothing'); navigateTo('shop'); }}
                  className="hover:text-white transition-colors"
                >
                  Cashmere Outerwear
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { updateFilter('category', 'sneakers'); navigateTo('shop'); }}
                  className="hover:text-white transition-colors"
                >
                  Vibram® Articulated Runners
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { updateFilter('category', 'perfumes'); navigateTo('shop'); }}
                  className="hover:text-white transition-colors"
                >
                  Grasse Extrait de Parfum
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { updateFilter('category', 'accessories'); navigateTo('shop'); }}
                  className="hover:text-white transition-colors"
                >
                  Florentine Leather Bags
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-[#C5A059] mb-4">
              Maison & Heritage
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">Our Artisanal Craft</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">Sustainable Traceability</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">Bespoke Tailoring</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">Private Press & Lookbooks</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-[#C5A059] mb-4">
              Client Concierge
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li>
                <button 
                  onClick={() => navigateTo('ai-scan')} 
                  className="hover:text-white font-semibold text-[#C5A059] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  ✦ AI Style Scanner
                </button>
              </li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">Track Your Courier</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">White-Glove Returns</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">Complimentary Alterations</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white transition-colors">24/7 Live Concierge</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-[#C5A059] mb-4">
              Legal & Privacy
            </h4>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Certificate</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessibility Standards</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Currency */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 ATELIER MAISON DE MODE S.A. All Rights Reserved. Crafted with precision for enterprise luxury.</p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" /> 256-Bit SSL Encrypted
            </div>
            
            <div className="relative flex items-center gap-1.5 text-neutral-400">
              <button 
                onClick={() => setFooterCurrencyDropdown(!footerCurrencyDropdown)}
                className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[#C5A059]" />
                <span>Currency:</span>
                <span className="font-bold text-white flex items-center gap-1">
                  <span>{CURRENCIES[currency]?.flag}</span>
                  <span>{currency}</span>
                </span>
              </button>

              {footerCurrencyDropdown && (
                <div className="absolute right-0 bottom-full mb-2 w-48 max-h-60 overflow-y-auto bg-[#1F1F1F] border border-neutral-800 rounded-lg shadow-2xl py-1 z-50">
                  {(Object.keys(CURRENCIES) as any[]).map((c) => {
                    const details = CURRENCIES[c as any];
                    return (
                      <button
                        key={c}
                        onClick={() => {
                          setCurrency(c as any);
                          setFooterCurrencyDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-[11px] hover:bg-neutral-800 transition-colors flex items-center justify-between gap-2 ${
                          currency === c ? 'text-[#C5A059] font-bold bg-neutral-900/60' : 'text-neutral-300'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-sm">{details.flag}</span>
                          <span className="font-semibold">{c}</span>
                          <span className="text-neutral-500 font-normal">({details.symbol.trim()})</span>
                        </span>
                        <span className="text-[9px] text-neutral-400 truncate max-w-[80px]">
                          {details.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
