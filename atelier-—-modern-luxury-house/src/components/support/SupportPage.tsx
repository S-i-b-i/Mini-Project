import React, { useState } from 'react';
import { 
  HelpCircle, 
  MessageSquare, 
  Search, 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronDown, 
  Sparkles, 
  Send 
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const SupportPage: React.FC = () => {
  const { showToast } = useShop();

  const [faqSearch, setFaqSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const faqs = [
    {
      question: 'How do I authenticate my ATELIER creation?',
      answer: 'Every creation includes a signed paper certificate of origin and an embedded NFC micro-chip or unique serial stamp. You can scan the NFC chip using your smartphone to view the garment’s digital passport on the blockchain.'
    },
    {
      question: 'What is the complimentary global shipping protocol?',
      answer: 'Orders exceeding $500 qualify for complimentary DHL Express Premier Courier delivery worldwide (2-4 business days). All customs duties and import taxes (DDP) are fully prepaid by ATELIER.'
    },
    {
      question: 'How do white-glove home courier returns work?',
      answer: 'You may request a complimentary home courier return pickup within 30 days of receipt. A uniformed courier will arrive with pre-printed luxury return boxes at your chosen time slot.'
    },
    {
      question: 'Can I order bespoke tailoring or custom sizing?',
      answer: 'Yes. Our Paris, Tokyo, and New York flagship boutiques offer master tailoring consultations. You may book a private appointment via our concierge or request tailor sample kits.'
    },
    {
      question: 'How should I care for ATELIER cashmere and raw selvedge denim?',
      answer: 'Cashmere creations should be dry-cleaned or hand-washed in cool water with specialized cedar soap. Selvedge denim is best unwashed for the first 6 months to develop natural patina folds.'
    }
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Inquiry Received', 'Our 24/7 Concierge team will respond within 15 minutes.', 'gold');
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
            Patron Care & Concierge
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mt-2">
            How May We Assist You?
          </h1>
          <p className="text-xs text-neutral-500 mt-2">
            24/7 private client advisors available across London, Paris, New York, and Tokyo.
          </p>

          {/* FAQ Search */}
          <div className="relative mt-6 max-w-md mx-auto">
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Search sizing, returns, duty taxes..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-neutral-300 rounded-2xl text-xs font-semibold shadow-sm outline-none focus:border-black"
            />
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Accordion FAQs */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-serif font-bold text-neutral-900 mb-4">
              Frequently Consulted Answers
            </h2>

            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 text-xs font-bold text-neutral-900 flex justify-between items-center"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#C5A059] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Direct Concierge Contact Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-xl space-y-4">
              <h3 className="text-xl font-serif font-bold text-neutral-900">Direct Concierge Message</h3>
              <p className="text-xs text-neutral-500">
                Receive personalized guidance from a private client stylist.
              </p>

              <form onSubmit={handleSendMessage} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Lady Eleanor Vance"
                    className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="eleanor@domain.com"
                    className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider mb-1">Inquiry Message</label>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Inquire regarding bespoke fit, private appointments, or order changes..."
                    className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#171717] hover:bg-black text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#C5A059]" /> Send Private Inquiry
                </button>
              </form>
            </div>

            {/* Global Flagship Boutiques */}
            <div className="p-6 bg-[#171717] text-white rounded-2xl border border-neutral-800 space-y-3 text-xs">
              <h4 className="font-serif font-bold text-base text-[#C5A059]">Flagship Boutique Concierge</h4>
              <p className="text-neutral-400">Visit our private salons for fitting appointments.</p>
              <div className="space-y-1 text-neutral-300 pt-2 border-t border-neutral-800">
                <p>📍 <strong>Paris:</strong> 14 Rue du Faubourg Saint-Honoré</p>
                <p>📍 <strong>Tokyo:</strong> 5-7-1 Ginza, Chuo-ku, Tokyo</p>
                <p>📍 <strong>New York:</strong> 740 Madison Avenue, NY</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
