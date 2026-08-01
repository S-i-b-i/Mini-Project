import React, { useState } from 'react';
import { X, Clock, User, Bookmark, Share2, Sparkles, ArrowRight } from 'lucide-react';
import { BlogArticle } from '../types';

interface EditorialBlogModalProps {
  articles: BlogArticle[];
  onClose: () => void;
}

export const EditorialBlogModal: React.FC<EditorialBlogModalProps> = ({
  articles,
  onClose
}) => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* EDITORIAL HEADER */}
      <div className="border-b border-white/10 pb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-400/10 text-purple-300 text-xs font-mono uppercase border border-purple-400/30">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>AURACLUB Journal</span>
        </div>
        <h1 className="text-4xl font-black text-white uppercase tracking-tight">
          Editorial & Future Culture
        </h1>
        <p className="text-sm text-neutral-400 max-w-xl">
          Deep dives into AI fashion synthesis, 500GSM textile engineering, and olfactory art.
        </p>
      </div>

      {/* ARTICLE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((art) => (
          <div
            key={art.id}
            onClick={() => setSelectedArticle(art)}
            className="group cursor-pointer rounded-3xl bg-neutral-900 border border-white/10 hover:border-purple-400/50 overflow-hidden backdrop-blur-xl transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <img
                src={art.heroImage}
                alt={art.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 text-purple-300 text-[10px] font-mono font-bold uppercase backdrop-blur-md">
                {art.category}
              </div>
            </div>

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
                  <span>{art.date}</span>
                  <span>•</span>
                  <span>{art.readTime}</span>
                </div>

                <h3 className="text-xl font-black text-white group-hover:text-purple-300 transition-colors">
                  {art.title}
                </h3>

                <p className="text-xs text-neutral-400 line-clamp-2">
                  {art.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-neutral-300">
                <span>By {art.author}</span>
                <span className="text-purple-400 flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ARTICLE DETAIL MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl overflow-y-auto">
          <div className="relative w-full max-w-3xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8 p-6 lg:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-neutral-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase text-purple-400">{selectedArticle.category} • {selectedArticle.readTime}</div>
              <h2 className="text-2xl font-black text-white uppercase">{selectedArticle.title}</h2>
              <p className="text-xs text-neutral-400">{selectedArticle.subtitle}</p>
            </div>

            <img
              src={selectedArticle.heroImage}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-64 object-cover rounded-2xl bg-black"
            />

            <div className="space-y-4 text-xs text-neutral-300 leading-relaxed font-sans">
              {selectedArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Author: {selectedArticle.author} ({selectedArticle.authorTitle})</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
