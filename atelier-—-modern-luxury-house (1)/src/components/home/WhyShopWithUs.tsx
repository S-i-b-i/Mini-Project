import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Headset } from 'lucide-react';

export const WhyShopWithUs: React.FC = () => {
  const pillars = [
    {
      icon: Truck,
      title: 'Global Express Courier',
      description: 'Complimentary 2-4 day DHL Express delivery on all orders exceeding $500, delivered in luxury hardbox packaging.'
    },
    {
      icon: ShieldCheck,
      title: 'Artisanal Certificate',
      description: 'Every creation includes a signed certificate of origin and individual serial stamp guaranteeing authentic provenance.'
    },
    {
      icon: RefreshCw,
      title: 'White-Glove Returns',
      description: 'Enjoy 30 days of complimentary home pickup returns and sample-first trial guarantees on all fragrances.'
    },
    {
      icon: Headset,
      title: 'Private Concierge',
      description: 'Dedicated personal stylists and horology advisors available 24/7 via private live chat or direct phone.'
    }
  ];

  return (
    <section className="py-16 bg-[#FAF8F5] dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div 
                key={i} 
                className="p-6 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 dark:bg-neutral-800 text-[#C5A059] flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100 mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                    {p.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
