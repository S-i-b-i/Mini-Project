import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ArrowRight, CheckCircle2, Sparkles, Lock } from 'lucide-react';
import { Button } from '../ui/Button';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [preference, setPreference] = useState<'all' | 'haute' | 'perfumery'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1000);
  };

  return (
    <section className="relative py-20 md:py-28 bg-[#171717] dark:bg-neutral-950 text-white overflow-hidden border-t border-neutral-800">
      {/* Abstract Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-700/80 text-[#C5A059] text-xs font-semibold uppercase tracking-widest shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Private Atelier Gazette & Drops
          </motion.div>

          {/* Title & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-extrabold text-white tracking-tight leading-[1.08]">
              Gain First Entry To <br />
              <span className="italic font-normal text-[#C5A059]">Limited Haute Releases</span>
            </h2>
            <p className="text-neutral-400 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Subscribe to the private gazette for invitation-only access to private capsule drops, bespoke tailoring appointments, and seasonal lookbook previews.
            </p>
          </motion.div>

          {/* Preferences Selector */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {[
              { id: 'all', label: 'All Atelier Editions' },
              { id: 'haute', label: 'Cashmere & Clothing' },
              { id: 'perfumery', label: 'Grasse Perfumery' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreference(item.id as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all cursor-pointer ${
                  preference === item.id
                    ? 'bg-[#C5A059] text-neutral-950 font-bold shadow-md'
                    : 'bg-neutral-900/80 text-neutral-400 border border-neutral-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>

          {/* Form / Success Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="pt-2 max-w-xl mx-auto"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 rounded-2xl bg-neutral-900/90 border border-[#C5A059]/40 text-center space-y-4 shadow-2xl backdrop-blur-md"
                >
                  <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    Welcome to the Inner Circle
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-md mx-auto">
                    We have dispatched a welcome key and $50 private introductory credit to <strong className="text-white">{email}</strong>.
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setStatus('idle');
                      setEmail('');
                    }}
                    className="text-neutral-400 hover:text-white text-xs"
                  >
                    Subscribe Another Email Address
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="relative flex flex-col sm:flex-row items-center gap-3 p-2 rounded-2xl bg-neutral-900/90 border border-neutral-800 focus-within:border-[#C5A059]/60 transition-all shadow-xl backdrop-blur-md"
                >
                  <div className="flex-1 flex items-center gap-3 px-4 w-full">
                    <Mail className="w-5 h-5 text-neutral-500 shrink-0" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="gold"
                    size="md"
                    isLoading={status === 'loading'}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                    className="w-full sm:w-auto font-bold uppercase tracking-widest text-xs shrink-0 cursor-pointer"
                  >
                    Join Gazette
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Privacy & Guarantee */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#C5A059]" /> Strict Privacy Guarantee
            </span>
            <span>•</span>
            <span>No Unsolicited Emails</span>
            <span>•</span>
            <span>Instant One-Click Opt Out</span>
          </div>

        </div>
      </div>
    </section>
  );
};
