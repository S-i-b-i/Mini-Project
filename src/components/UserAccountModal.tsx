import React from 'react';
import { 
  X, User, Award, ShieldCheck, Package, 
  Sparkles, Clock, MapPin, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { LoyaltyStatus, Order, AuraProfile } from '../types';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  loyalty: LoyaltyStatus;
  orders: Order[];
  activeAuraProfile: AuraProfile | null;
  onOpenAuraDna: () => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  loyalty,
  orders,
  activeAuraProfile,
  onOpenAuraDna
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 p-[2px]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                alt="Profile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full bg-black"
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">
                Alex Vance
              </h2>
              <p className="text-xs text-cyan-400 font-mono">AURACLUB GOLD VIP • alex.vance@auraclub.fashion</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* LOYALTY CARD */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-900/40 via-yellow-900/20 to-neutral-900 border border-amber-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-mono font-bold uppercase text-amber-300">
                  {loyalty.tierName} Tier Status
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono font-bold border border-amber-400/30">
                {loyalty.points} PTS
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono text-neutral-400">
                <span>Progress to Platinum</span>
                <span>{loyalty.points} / {loyalty.nextTierPoints} PTS</span>
              </div>
              <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
                  style={{ width: `${(loyalty.points / loyalty.nextTierPoints) * 100}%` }}
                />
              </div>
            </div>

            <div className="pt-2">
              <div className="text-[11px] font-mono text-neutral-400 uppercase mb-2">Exclusive VIP Perks</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
                {loyalty.exclusivePerks.map((perk, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ACTIVE AURA DNA PROFILE CARD */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono uppercase text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Synthesized AURA DNA Profile</span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenAuraDna();
                }}
                className="text-xs font-mono text-cyan-300 hover:underline"
              >
                Re-Analyze
              </button>
            </div>

            {activeAuraProfile ? (
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex justify-between text-xs font-bold text-white">
                  <span>{activeAuraProfile.archetype}</span>
                  <span className="font-mono text-cyan-400">{activeAuraProfile.confidenceScore}% Match</span>
                </div>
                <p className="text-xs text-neutral-300">{activeAuraProfile.moodSummary}</p>
              </div>
            ) : (
              <div className="text-xs text-neutral-400 italic">
                No active DNA profile synthesized yet. Click Re-Analyze to get your custom storefront archetype.
              </div>
            )}
          </div>

          {/* ORDER HISTORY */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center gap-2">
              <Package className="w-4 h-4 text-cyan-400" />
              <span>Order History & Delivery Tracking</span>
            </div>

            {orders.length > 0 ? (
              orders.map((ord) => (
                <div key={ord.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white font-bold">{ord.id}</span>
                    <span className="text-cyan-400 font-bold">{ord.status}</span>
                  </div>

                  {/* Delivery Timeline Progress */}
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-cyan-400 w-2/3" />
                  </div>

                  <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                    <span>Tracking: {ord.trackingNumber}</span>
                    <span className="text-white font-bold">${ord.totalAmount}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 rounded-2xl bg-white/5 text-center text-xs font-mono text-neutral-500">
                No orders placed yet.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
