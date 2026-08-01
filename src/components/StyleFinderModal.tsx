import React, { useState } from 'react';
import { X, Sparkles, Upload, CheckCircle2, ArrowRight, RefreshCw, Music, Droplet, Camera, ShieldCheck, Zap } from 'lucide-react';
import { StyleAesthetic, Product } from '../types';

interface StyleFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  aesthetics: StyleAesthetic[];
  onApplyAesthetic: (aesthetic: StyleAesthetic) => void;
  products: Product[];
  onOpenQuickView: (product: Product) => void;
}

export const StyleFinderModal: React.FC<StyleFinderModalProps> = ({
  isOpen,
  onClose,
  aesthetics,
  onApplyAesthetic,
  products,
  onOpenQuickView
}) => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'upload'>('quiz');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    primaryAesthetic: StyleAesthetic;
    confidence: number;
    secondaryAesthetic: StyleAesthetic;
    secondaryConfidence: number;
    explanation: string;
  } | null>(null);

  // Upload simulation state
  const [dragOver, setDragOver] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const quizQuestions = [
    {
      id: 'vibe',
      title: 'What energy best describes your ideal daily aura?',
      options: [
        { label: 'Subtle, unbranded luxury & cashmere elegance', aestheticId: 'quiet-luxury' },
        { label: 'Futuristic tactical gear, dark tones & neon accents', aestheticId: 'cyberpunk' },
        { label: 'Sleek basics, dewy glass skin & gold hoops', aestheticId: 'clean-girl' },
        { label: 'Gothic tweed, classical literature & moody libraries', aestheticId: 'dark-academia' },
        { label: '2000s cyber optimism, chrome & metallic silver', aestheticId: 'y2k' },
        { label: 'Ethereal forest romanticism, lace & mossy greens', aestheticId: 'fairycore' }
      ]
    },
    {
      id: 'environment',
      title: 'Where do you feel most inspired?',
      options: [
        { label: 'High-rise glass architecture & nocturnal neon cityscapes', aestheticId: 'cyberpunk' },
        { label: 'Lakeside Italian villas & private beach clubs', aestheticId: 'old-money' },
        { label: 'Sunlit minimal apartments & pilates studios', aestheticId: 'clean-girl' },
        { label: 'Vintage archives, vinyl shops & rain-slicked cobblestone', aestheticId: 'dark-academia' },
        { label: 'Enchanted botanical gardens & misty morning forests', aestheticId: 'fairycore' }
      ]
    },
    {
      id: 'footwear',
      title: 'Choose your signature footwear choice:',
      options: [
        { label: '3D printed pneumatic soles & metallic grails', aestheticId: 'cyberpunk' },
        { label: 'Sleek leather loafers & Italian driving shoes', aestheticId: 'quiet-luxury' },
        { label: 'Chunky Y2K wraps & silver reflective trainers', aestheticId: 'y2k' },
        { label: 'Equestrian leather boots or vintage oxfords', aestheticId: 'dark-academia' },
        { label: 'Ballet Mary Janes with silk ribbon ties', aestheticId: 'coquette' }
      ]
    }
  ];

  const handleSelectOption = (aestheticId: string) => {
    const updatedAnswers = { ...answers, [quizQuestions[currentQuestion].id]: aestheticId };
    setAnswers(updatedAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      runAnalysis(aestheticId);
    }
  };

  const runAnalysis = (targetId?: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const matchId = targetId || 'cyberpunk';
      const matched = aesthetics.find(a => a.id === matchId) || aesthetics[0];
      const secondMatched = aesthetics.find(a => a.id !== matchId) || aesthetics[1];

      setAnalysisResult({
        primaryAesthetic: matched,
        confidence: 94,
        secondaryAesthetic: secondMatched,
        secondaryConfidence: 82,
        explanation: `Your spatial choices, footwear preferences, and color resonance indicate a strong affinity for ${matched.name}. We synthesized custom storefront recommendations tailored to your neural style vector.`
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleSimulatedFileUpload = (fileUrl: string) => {
    setUploadedPreview(fileUrl);
    runAnalysis('cyberpunk');
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setAnalysisResult(null);
    setUploadedPreview(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#090a0f] border border-white/15 rounded-[36px] overflow-hidden shadow-2xl p-6 sm:p-10 space-y-8 my-8">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* MODAL TITLE */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>AI STYLE FINDER & SCANNER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight font-display">
            Discover Your Neural Aesthetic.
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm">
            Answer a few quick questions or upload an outfit/selfie screenshot. AI will assign your confidence scores and morph the entire storefront.
          </p>
        </div>

        {!analysisResult && !isAnalyzing && (
          <div className="space-y-6">
            
            {/* TAB SELECTOR */}
            <div className="flex bg-white/5 p-1 rounded-full border border-white/10 max-w-sm">
              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex-1 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'quiz' ? 'bg-cyan-400 text-black shadow-md' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Style Quiz
              </button>
              <button
                onClick={() => setActiveTab('upload')}
                className={`flex-1 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'upload' ? 'bg-cyan-400 text-black shadow-md' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Upload Photo / Selfie
              </button>
            </div>

            {/* TAB 1: QUIZ */}
            {activeTab === 'quiz' && (
              <div className="space-y-6 bg-white/[0.02] border border-white/10 p-6 sm:p-8 rounded-[28px]">
                <div className="flex justify-between items-center text-xs font-mono text-cyan-400">
                  <span>QUESTION 0{currentQuestion + 1} / 0{quizQuestions.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}% COMPLETE</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight">
                  {quizQuestions[currentQuestion].title}
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {quizQuestions[currentQuestion].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(opt.aestheticId)}
                      className="w-full text-left p-4 rounded-2xl bg-white/5 hover:bg-cyan-400/10 border border-white/10 hover:border-cyan-400/50 transition-all flex items-center justify-between group"
                    >
                      <span className="text-xs sm:text-sm text-neutral-200 group-hover:text-white font-medium">
                        {opt.label}
                      </span>
                      <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: UPLOAD */}
            {activeTab === 'upload' && (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleSimulatedFileUpload('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800');
                }}
                className={`p-10 rounded-[28px] border-2 border-dashed text-center space-y-4 transition-all ${
                  dragOver ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/15 bg-white/[0.02]'
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-cyan-400/20 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-400/30">
                  <Upload className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white uppercase">
                    Drag & Drop Selfie, Outfit photo, or Pinterest screenshot
                  </h4>
                  <p className="text-xs text-neutral-400">
                    Supports JPG, PNG, WEBP up to 25MB. AI will extract neural fashion vectors.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => handleSimulatedFileUpload('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800')}
                    className="px-6 py-3 rounded-full bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider hover:bg-cyan-300 transition-colors"
                  >
                    Simulate Outfit Scan
                  </button>
                  <button
                    onClick={() => handleSimulatedFileUpload('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800')}
                    className="px-6 py-3 rounded-full bg-white/10 text-white border border-white/20 font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-colors"
                  >
                    Simulate Cyber Look
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* LOADING SCAN ANIMATION */}
        {isAnalyzing && (
          <div className="py-16 text-center space-y-6">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-cyan-400/20 animate-ping" />
              <div className="w-full h-full rounded-full border-4 border-t-cyan-400 border-r-purple-500 border-b-transparent border-l-transparent animate-spin flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-cyan-400" />
              </div>
            </div>

            <div className="space-y-2 font-mono">
              <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest animate-pulse">
                SYNTHESIZING NEURAL STYLE VECTOR...
              </p>
              <p className="text-neutral-400 text-xs">
                Scanning silhouette geometry, color resonance, and scent affinity...
              </p>
            </div>
          </div>
        )}

        {/* ANALYSIS RESULTS */}
        {analysisResult && !isAnalyzing && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* RESULT BADGES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* PRIMARY MATCH */}
              <div className="p-6 rounded-[28px] bg-gradient-to-br from-cyan-950/60 to-black border border-cyan-400/50 space-y-4 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded-full border border-cyan-400/30">
                    PRIMARY MATCH
                  </span>
                  <span className="text-2xl font-black font-mono text-cyan-300">
                    {analysisResult.confidence}%
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white uppercase font-display">
                    {analysisResult.primaryAesthetic.name}
                  </h3>
                  <p className="text-xs text-neutral-300 italic pt-1">
                    "{analysisResult.primaryAesthetic.tagline}"
                  </p>
                </div>

                <div className="space-y-2 text-xs font-mono text-neutral-300 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-2">
                    <Music className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{analysisResult.primaryAesthetic.musicVibe}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplet className="w-3.5 h-3.5 text-purple-400" />
                    <span>{analysisResult.primaryAesthetic.matchingPerfumeNote}</span>
                  </div>
                </div>
              </div>

              {/* SECONDARY MATCH */}
              <div className="p-6 rounded-[28px] bg-white/[0.02] border border-white/10 space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-400/30">
                    SECONDARY RESONANCE
                  </span>
                  <span className="text-2xl font-black font-mono text-purple-400">
                    {analysisResult.secondaryConfidence}%
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black text-white uppercase font-display">
                    {analysisResult.secondaryAesthetic.name}
                  </h3>
                  <p className="text-xs text-neutral-400 italic pt-1">
                    "{analysisResult.secondaryAesthetic.tagline}"
                  </p>
                </div>

                <div className="text-xs text-neutral-400 pt-2 border-t border-white/10">
                  <p>{analysisResult.explanation}</p>
                </div>
              </div>

            </div>

            {/* CURATED SPECIMENS PREVIEW */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Recommended Specimen Matches for Storefront:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {products.slice(0, 3).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onOpenQuickView(p);
                    }}
                    className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 cursor-pointer transition-all flex items-center gap-3 group"
                  >
                    <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold text-white truncate group-hover:text-cyan-300">{p.name}</div>
                      <div className="text-[10px] text-cyan-400 font-mono">${p.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  onApplyAesthetic(analysisResult.primaryAesthetic);
                  onClose();
                }}
                className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-black font-black uppercase text-xs tracking-widest hover:scale-[1.01] transition-transform shadow-xl shadow-cyan-500/20"
              >
                Transform Storefront to {analysisResult.primaryAesthetic.name}
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
