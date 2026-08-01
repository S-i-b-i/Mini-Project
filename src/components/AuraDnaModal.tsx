import React, { useState } from 'react';
import { 
  Sparkles, Upload, Camera, Image as ImageIcon, X, 
  CheckCircle2, RefreshCw, Palette, ShieldCheck, Zap, ArrowRight 
} from 'lucide-react';
import { AuraProfile, StyleArchetype } from '../types';

interface AuraDnaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyAuraProfile: (profile: AuraProfile) => void;
  currentProfile: AuraProfile | null;
}

export const AuraDnaModal: React.FC<AuraDnaModalProps> = ({
  isOpen,
  onClose,
  onApplyAuraProfile,
  currentProfile
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [styleNotes, setStyleNotes] = useState('');
  const [selectedPresetStyle, setSelectedPresetStyle] = useState<StyleArchetype | ''>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AuraProfile | null>(currentProfile);

  if (!isOpen) return null;

  // Handle File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger Gemini AI Analysis via Server API
  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/gemini/aura-dna', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview,
          stylePreferences: `${presetStyleText(selectedPresetStyle)} ${styleNotes}`
        })
      });

      const data = await response.json();
      if (data.success && data.auraProfile) {
        const profile: AuraProfile = {
          archetype: data.auraProfile.archetype as StyleArchetype,
          confidenceScore: data.auraProfile.confidenceScore || 96,
          moodSummary: data.auraProfile.moodSummary,
          keywords: data.auraProfile.keywords || ['Cyber', 'Minimal', 'Tactile'],
          auraColors: {
            primaryHex: data.auraProfile.primaryHex || '#3b82f6',
            secondaryHex: data.auraProfile.secondaryHex || '#8b5cf6',
            accentHex: data.auraProfile.accentHex || '#06b6d4',
            gradientCss: data.auraProfile.gradientCss || 'from-blue-600 via-indigo-600 to-cyan-500'
          },
          stylingDirectives: data.auraProfile.stylingDirectives || [],
          recommendedCategory: data.auraProfile.recommendedCategory || 'clothing',
          recommendedProductIds: ['c1', 's1', 'p1'],
          timestamp: new Date().toLocaleTimeString()
        };
        setAnalysisResult(profile);
      }
    } catch (err) {
      console.error('Failed to analyze AURA DNA:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const presetStyleText = (style: StyleArchetype | '') => {
    switch (style) {
      case 'Quiet Luxury': return 'Monochromatic tailored neutrals, unbranded Italian cashmere, understated elegance.';
      case 'Street Luxe': return '500GSM heavyweight hoodies, translucent 3D sneaker soles, boxy drop-shoulder fits.';
      case 'Cyber Minimal': return 'Metallic chrome accents, sleek seamless rib knits, liquid silicone textures.';
      case 'Old Money': return 'Classic trench coats, crisp tailored pleated trousers, vintage leather tennis runners.';
      case 'Clean Girl': return 'Radiant aqua fragrances, minimalist ribbed knits, fresh solar fig notes.';
      case 'Sport Luxe': return 'High-elasticity body mapping, pneumatic air pod cushion footwear, athleisure.';
      case 'Dark Academia': return 'Smoky sandalwood, black velvet parfum, structured virgin wool tailoring.';
      case 'Future Fashion': return 'Architectural 3D lattice footwear, molecular amber fragrances, neon accents.';
      default: return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden my-8">
        
        {/* HEADER BAR */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400 p-[1.5px]">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
                AURA DNA Engine
                <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px] font-mono border border-cyan-400/30">
                  FLAGSHIP AI
                </span>
              </h2>
              <p className="text-xs text-neutral-400">Upload selfies, outfit inspo or choose vibe tags to transform your storefront.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 border border-white/10 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENT BODY */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* STEP 1: UPLOAD OR SELECT STYLE */}
          {!analysisResult && !isAnalyzing && (
            <div className="space-y-6">
              
              {/* UPLOAD ZONE */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-neutral-300 tracking-wider flex items-center justify-between">
                  <span>1. Upload Selfie / Outfit / Inspo Photo</span>
                  <span className="text-neutral-500">(Optional)</span>
                </label>

                <div className="relative border-2 border-dashed border-white/20 rounded-2xl p-6 text-center hover:border-cyan-400/60 transition-colors bg-black/20 group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  {imagePreview ? (
                    <div className="relative w-full h-48 rounded-xl overflow-hidden bg-black flex items-center justify-center">
                      <img src={imagePreview} alt="Preview" className="max-h-full object-contain" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImagePreview(null);
                          setSelectedFile(null);
                        }}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-white z-20"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-cyan-400 group-hover:scale-110 transition-transform">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div className="text-sm font-medium text-white">Drag & Drop or Click to Upload</div>
                      <div className="text-xs text-neutral-500">Supports JPG, PNG, WEBP (Selfie, Pinterest, Streetwear look)</div>
                    </div>
                  )}
                </div>
              </div>

              {/* PRESET ARCHETYPES */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-neutral-300 tracking-wider">
                  2. Or Select Preferred Aesthetic Archetype
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {([
                    'Quiet Luxury', 'Street Luxe', 'Cyber Minimal', 'Old Money',
                    'Clean Girl', 'Sport Luxe', 'Dark Academia', 'Future Fashion'
                  ] as StyleArchetype[]).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setSelectedPresetStyle(style)}
                      className={`p-3 rounded-xl border text-xs font-medium text-left transition-all ${
                        selectedPresetStyle === style
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 border-cyan-300 text-white shadow-lg shadow-cyan-500/20 font-bold scale-102'
                          : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/30'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* CUSTOM STYLE NOTES */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-neutral-300 tracking-wider">
                  3. Additional Vibe Notes / Moodboard Inspiration
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Heavyweight boxy fits, Tokyo streetwear vibe, molecular amber perfumes..."
                  value={styleNotes}
                  onChange={(e) => setStyleNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* ANALYZE BUTTON */}
              <button
                onClick={handleAnalyze}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-sm tracking-wider uppercase shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-cyan-200 animate-pulse" />
                <span>Synthesize AURA DNA Profile</span>
              </button>

            </div>
          )}

          {/* LOADING STATE */}
          {isAnalyzing && (
            <div className="py-16 text-center space-y-6">
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 border-t-cyan-400 animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-purple-500/20 border-t-purple-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-cyan-300 animate-pulse" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white uppercase tracking-widest font-mono">
                  Gemini Neural Analysis in Progress...
                </h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto">
                  Extracting color spectrums, textile densities, footwear silhouettes, and scent profiles.
                </p>
              </div>
            </div>
          )}

          {/* RESULTS DISPLAY */}
          {analysisResult && !isAnalyzing && (
            <div className="space-y-6">
              
              {/* TOP ARCHETYPE CARD */}
              <div className={`p-6 rounded-2xl bg-gradient-to-r ${analysisResult.auraColors.gradientCss} p-[1.5px] shadow-2xl`}>
                <div className="bg-neutral-950 p-6 rounded-[14px] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
                      <span className="text-xs font-mono uppercase text-neutral-400">Archetype Synthesized</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold">
                      {analysisResult.confidenceScore}% Match
                    </span>
                  </div>

                  <h3 className="text-3xl font-black text-white uppercase tracking-wider">
                    {analysisResult.archetype}
                  </h3>

                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                    {analysisResult.moodSummary}
                  </p>

                  {/* KEYWORDS */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {analysisResult.keywords.map((kw, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-white/10 text-white text-[11px] font-mono">
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* SIGNATURE COLOR PALETTE */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
                  <span>Signature Color Palette</span>
                  <Palette className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg shadow-inner" style={{ backgroundColor: analysisResult.auraColors.primaryHex }} />
                    <div className="text-left">
                      <div className="text-[10px] text-neutral-400 uppercase">Primary</div>
                      <div className="text-xs font-mono text-white font-bold">{analysisResult.auraColors.primaryHex}</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg shadow-inner" style={{ backgroundColor: analysisResult.auraColors.secondaryHex }} />
                    <div className="text-left">
                      <div className="text-[10px] text-neutral-400 uppercase">Secondary</div>
                      <div className="text-xs font-mono text-white font-bold">{analysisResult.auraColors.secondaryHex}</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg shadow-inner" style={{ backgroundColor: analysisResult.auraColors.accentHex }} />
                    <div className="text-left">
                      <div className="text-[10px] text-neutral-400 uppercase">Accent</div>
                      <div className="text-xs font-mono text-white font-bold">{analysisResult.auraColors.accentHex}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* STYLING DIRECTIVES */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <div className="text-xs font-mono uppercase text-cyan-400">AI Styling Directives</div>
                <ul className="space-y-1.5 text-xs text-neutral-300">
                  {analysisResult.stylingDirectives.map((dir, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{dir}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    onApplyAuraProfile(analysisResult);
                    onClose();
                  }}
                  className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs tracking-wider uppercase shadow-xl shadow-cyan-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>Transform Storefront Theme</span>
                </button>

                <button
                  onClick={() => setAnalysisResult(null)}
                  className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-neutral-300 hover:text-white text-xs font-medium"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
