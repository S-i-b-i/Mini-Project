import React, { useState } from 'react';
import { Sparkles, MessageSquare, Send, X, Bot, User } from 'lucide-react';

export const StyleAssistantChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    {
      role: 'model',
      text: 'Welcome to AURACLUB. I am your personal AI Stylist & Olfactory Concierge. Ask me anything about sizing, 500GSM textiles, 3D footwear, or molecular perfume layering.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/style-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          conversationHistory: messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
          }))
        })
      });

      const data = await response.json();
      if (data.success && data.reply) {
        setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
      }
    } catch (err) {
      console.error('Failed style chat:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* FLOATING CHAT BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative px-5 py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider shadow-2xl shadow-cyan-500/30 hover:scale-105 transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-cyan-200 animate-pulse" />
          <span>AURA AI Stylist</span>
        </button>
      )}

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="relative w-80 sm:w-96 rounded-3xl bg-neutral-900/95 border border-white/20 shadow-2xl backdrop-blur-2xl overflow-hidden flex flex-col h-[480px]">
          
          {/* HEADER */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-400/20 border border-cyan-400 flex items-center justify-center text-cyan-300">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase tracking-wider">AURA AI Concierge</div>
                <div className="text-[10px] font-mono text-emerald-400">Online • Powered by Gemini</div>
              </div>
            </div>

            <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-full bg-white/5 text-neutral-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* MESSAGES LIST */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'model' && (
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none font-medium'
                      : 'bg-white/5 border border-white/10 text-neutral-200 rounded-bl-none font-sans'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-neutral-400 font-mono text-[11px] italic">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                <span>Thinking...</span>
              </div>
            )}
          </div>

          {/* INPUT FORM */}
          <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-black/40 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about sizing, perfumes, style..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="p-2.5 rounded-xl bg-cyan-400 text-black hover:bg-cyan-300 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
