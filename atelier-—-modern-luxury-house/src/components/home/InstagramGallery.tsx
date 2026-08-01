import React from 'react';
import { Instagram, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const InstagramGallery: React.FC = () => {
  const { setQuickViewProduct, products } = useShop();

  const feed = [
    {
      img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=600',
      tag: '@atelier.house',
      product: products[0]
    },
    {
      img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=600',
      tag: '@milan.stylist',
      product: products[4]
    },
    {
      img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=600',
      tag: '@parisian.notes',
      product: products[7]
    },
    {
      img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600',
      tag: '@tokyo.atelier',
      product: products[10]
    }
  ];

  return (
    <section className="py-20 bg-[#FAF8F5] dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059] flex items-center gap-1.5">
              <Instagram className="w-4 h-4" /> #ATELIERHouse
            </span>
            <h2 className="text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              As Worn By Global Tastemakers
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 hover:text-[#C5A059] dark:hover:text-[#C5A059] transition-colors mt-2 sm:mt-0"
          >
            Follow @ATELIERHouse On Instagram →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {feed.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setQuickViewProduct(item.product)}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md border border-neutral-200/80 dark:border-neutral-800"
            >
              <img
                src={item.img}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#C5A059]">
                  {item.tag}
                </span>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <ShoppingBag className="w-4 h-4 text-[#C5A059]" /> Shop This Look
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
