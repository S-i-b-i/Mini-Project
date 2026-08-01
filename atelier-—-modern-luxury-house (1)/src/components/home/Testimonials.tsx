import React from 'react';
import { MOCK_REVIEWS } from '../../data/mockProducts';
import { RatingStars } from '../common/RatingStars';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[#F3EFE6] dark:bg-neutral-900/60 border-t border-neutral-300/60 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
            Collector Experiences
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 mt-1">
            Voices of ATELIER Patrons
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_REVIEWS.map((rev) => (
            <div 
              key={rev.id}
              className="p-8 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-md flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#C5A059]/20" />
              
              <div>
                <RatingStars rating={rev.rating} showNumber={false} size="md" />
                <h3 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100 mt-3 mb-2">
                  "{rev.title}"
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                  {rev.content}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-800">
                {rev.avatar && (
                  <img src={rev.avatar} alt={rev.author} className="w-10 h-10 rounded-full object-cover" />
                )}
                <div>
                  <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{rev.author}</p>
                  <p className="text-[10px] text-[#C5A059] font-medium uppercase tracking-wider">
                    Verified ATELIER Patron • {rev.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
