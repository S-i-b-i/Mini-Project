import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Upload, 
  Camera, 
  RefreshCw, 
  Compass, 
  Layers, 
  ArrowRight, 
  Check, 
  Calendar, 
  MapPin, 
  Mail, 
  MessageSquare, 
  AlertCircle,
  ArrowLeft,
  ShoppingBag,
  Eye,
  Info
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product } from '../../types';

interface ScannedRecommendation {
  title: string;
  justification: string;
  tips: string;
}

interface ScanResult {
  analysis: string;
  styleVibe: string;
  recommendations: ScannedRecommendation[];
  connectivityMessage: string;
}

export const AIScanView: React.FC = () => {
  const { products, formatPrice, navigateTo, showToast } = useShop();
  const [scanMode, setScanMode] = useState<'visual' | 'diagnostic'>('visual');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  // Visual scan states
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [textPrompt, setTextPrompt] = useState('');
  const [useWebcam, setUseWebcam] = useState(false);
  
  // Webcam capturing ref
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Diagnostic scan states
  const [vibe, setVibe] = useState('minimalist');
  const [palette, setPalette] = useState('neutral');
  const [occasion, setOccasion] = useState('casual');
  const [fit, setFit] = useState('relaxed');

  // Human inquiry connectivity states
  const [isInquirySent, setIsInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryText, setInquiryText] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [isBookingSent, setIsBookingSent] = useState(false);

  // Handle active webcam stream
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (useWebcam && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.play().catch(e => console.error(e));
          }
        })
        .catch((err) => {
          console.error('Webcam Access Denied:', err);
          showToast('Webcam Access Denied', 'Please upload an image file instead.', 'info');
          setUseWebcam(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [useWebcam]);

  // Handle drag events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processImageFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processImageFile(e.target.files[0]);
    }
  };

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Invalid file type. Please upload an image.');
      return;
    }
    setImageFile(file);
    setError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setSelectedImage(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Capture image from video stream
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setSelectedImage(dataUrl);
        setUseWebcam(false);
        setError(null);
      }
    }
  };

  // Convert image to base64 payload helper
  const getCleanBase64 = (dataUrl: string): string => {
    return dataUrl.split(',')[1];
  };

  const getMimeType = (dataUrl: string): string => {
    const match = dataUrl.match(/data:(.*?);/);
    return match ? match[1] : 'image/jpeg';
  };

  // Execute AI Scan
  const executeAIScan = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload: any = {
        mode: scanMode,
      };

      if (scanMode === 'visual') {
        if (!selectedImage) {
          throw new Error('Please take a photo or upload an image first.');
        }
        payload.imageBase64 = getCleanBase64(selectedImage);
        payload.mimeType = getMimeType(selectedImage);
        payload.textInput = textPrompt;
      } else {
        payload.textInput = {
          stylePreference: vibe,
          colorPalette: palette,
          primaryOccasion: occasion,
          cutAndFit: fit
        };
      }

      const response = await fetch('/api/ai-scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Server scan failed. Ensure GEMINI_API_KEY is configured.');
      }

      const data = await response.json();
      setResult(data);
      showToast('Scan Completed Successfully', 'Your bespoke ATELIER style profile is ready.', 'gold');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'A network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Reset Scan State
  const resetScan = () => {
    setResult(null);
    setSelectedImage(null);
    setImageFile(null);
    setTextPrompt('');
    setUseWebcam(false);
    setError(null);
    setIsInquirySent(false);
    setIsBookingSent(false);
  };

  // Submit Simulated Personal Stylist Inquiry
  const submitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryText) {
      showToast('Missing Fields', 'Please complete all details.', 'info');
      return;
    }
    setIsInquirySent(true);
    showToast('Inquiry Forwarded', 'An ATELIER Private Artisan will email you shortly.', 'gold');
  };

  // Submit Simulated Private Fitting Booking
  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) {
      showToast('Missing Fields', 'Please select date and time.', 'info');
      return;
    }
    setIsBookingSent(true);
    showToast('Bespoke Appointment Requested', 'Confirmation pending specialist review.', 'gold');
  };

  // Find products matching the style category for premium recommendations
  const findRelevantProducts = (recomTitle: string): Product[] => {
    const cleanTitle = recomTitle.toLowerCase();
    
    // Find matching categories or search tags
    let matches = products.filter(p => {
      const matchCat = cleanTitle.includes(p.category.toLowerCase());
      const matchSub = cleanTitle.includes(p.subcategory.toLowerCase()) || p.subcategory.toLowerCase().includes(cleanTitle);
      const matchTags = p.tags.some(t => cleanTitle.includes(t.toLowerCase()) || t.toLowerCase().includes(cleanTitle));
      const matchName = p.name.toLowerCase().includes(cleanTitle) || cleanTitle.includes(p.name.toLowerCase());
      return matchCat || matchSub || matchTags || matchName;
    });

    if (matches.length === 0) {
      // Return a random selection of featured items as elegant catalog alternatives
      return products.slice(0, 2);
    }
    return matches.slice(0, 2);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-14" id="ai-scan-section">
      {/* View Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C5A059]/10 text-[#C5A059] dark:text-[#D4AF37] text-xs font-bold tracking-widest uppercase rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Boutique Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-neutral-950 dark:text-neutral-50 mb-4">
          ATELIER <span className="font-serif italic font-normal text-[#C5A059]">AI Scan</span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed">
          Unveil your customized fashion silhouette. Scan your daily look, color palettes, or wardrobe assets through Gemini AI to secure curated suggestions from our Maison's masters.
        </p>
      </div>

      {!result ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* LEFT PANEL: CONFIGURATOR (7 cols on desktop) */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 p-5 sm:p-8 rounded-xl shadow-sm">
            {/* Mode selection tabs */}
            <div className="flex border-b border-neutral-150 dark:border-neutral-800 mb-8 gap-6">
              <button
                onClick={() => { setScanMode('visual'); setError(null); }}
                className={`pb-3 text-xs font-bold tracking-widest uppercase transition-all duration-200 border-b-2 cursor-pointer ${
                  scanMode === 'visual'
                    ? 'text-[#C5A059] border-[#C5A059] dark:text-[#D4AF37] dark:border-[#D4AF37]'
                    : 'text-neutral-400 dark:text-neutral-500 border-transparent hover:text-neutral-600'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Visual Wardrobe Scan</span>
                </div>
              </button>
              <button
                onClick={() => { setScanMode('diagnostic'); setError(null); }}
                className={`pb-3 text-xs font-bold tracking-widest uppercase transition-all duration-200 border-b-2 cursor-pointer ${
                  scanMode === 'diagnostic'
                    ? 'text-[#C5A059] border-[#C5A059] dark:text-[#D4AF37] dark:border-[#D4AF37]'
                    : 'text-neutral-400 dark:text-neutral-500 border-transparent hover:text-neutral-600'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Personal Diagnostic</span>
                </div>
              </button>
            </div>

            {scanMode === 'visual' ? (
              <div className="space-y-6">
                {/* Visual Area */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold tracking-widest text-neutral-400 uppercase">
                    Capture or Upload Style Element
                  </label>
                  
                  {useWebcam ? (
                    <div className="relative aspect-video bg-black rounded-lg overflow-hidden border border-neutral-800">
                      <video 
                        ref={videoRef} 
                        className="w-full h-full object-cover"
                        playsInline 
                        muted
                      />
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                        <button
                          onClick={capturePhoto}
                          className="px-5 py-2.5 bg-white text-black font-semibold text-xs tracking-widest uppercase rounded-full shadow hover:bg-neutral-100 transition-colors cursor-pointer flex items-center gap-2"
                        >
                          <Camera className="w-4 h-4 text-[#C5A059]" />
                          <span>Capture Photo</span>
                        </button>
                        <button
                          onClick={() => setUseWebcam(false)}
                          className="px-5 py-2.5 bg-neutral-900 text-white font-semibold text-xs tracking-widest uppercase rounded-full border border-neutral-700 hover:bg-neutral-800 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                      <canvas ref={canvasRef} className="hidden" />
                    </div>
                  ) : selectedImage ? (
                    <div className="relative aspect-video rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 group">
                      <img 
                        src={selectedImage} 
                        alt="Style scan upload" 
                        className="w-full h-full object-cover"
                      />
                      {/* Interactive Gold Scanner Line Effect */}
                      <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent shadow-[0_0_8px_#C5A059] animate-[bounce_3s_infinite]" />
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4">
                        <button
                          onClick={() => setUseWebcam(true)}
                          className="p-2.5 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 rounded-full hover:text-[#C5A059] transition-colors shadow-lg cursor-pointer"
                          title="Retake camera capture"
                        >
                          <Camera className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="p-2.5 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 rounded-full hover:text-[#C5A059] transition-colors shadow-lg cursor-pointer"
                          title="Upload different image"
                        >
                          <Upload className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => { setSelectedImage(null); setImageFile(null); }}
                          className="p-2.5 bg-rose-600 text-white rounded-full transition-colors shadow-lg cursor-pointer"
                          title="Clear image"
                        >
                          <RefreshCw className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`aspect-video border-2 border-dashed rounded-lg flex flex-col items-center justify-center p-6 text-center transition-all duration-200 ${
                        dragActive
                          ? 'border-[#C5A059] bg-[#C5A059]/5'
                          : 'border-neutral-300 dark:border-neutral-850 hover:border-neutral-400 dark:hover:border-neutral-750 bg-neutral-50 dark:bg-neutral-950/40'
                      }`}
                    >
                      <Upload className="w-8 h-8 text-neutral-400 dark:text-neutral-500 mb-3" />
                      <p className="text-sm font-semibold text-neutral-850 dark:text-neutral-250 mb-1">
                        Drag and drop your outfit image
                      </p>
                      <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-4">
                        Supports JPEG, PNG up to 10MB
                      </p>
                      
                      <div className="flex flex-wrap gap-3 justify-center">
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-2 bg-neutral-900 dark:bg-neutral-800 text-white hover:bg-black dark:hover:bg-neutral-700 font-bold text-xs tracking-widest uppercase transition-all rounded-md cursor-pointer"
                        >
                          Select File
                        </button>
                        <button
                          onClick={() => setUseWebcam(true)}
                          className="px-4 py-2 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 font-bold text-xs tracking-widest uppercase text-neutral-700 dark:text-neutral-300 transition-all rounded-md cursor-pointer flex items-center gap-1.5"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>Use Camera</span>
                        </button>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </div>
                  )}
                </div>

                {/* Text Context input */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold tracking-widest text-neutral-400 uppercase">
                    Add context (Optional)
                  </label>
                  <textarea
                    value={textPrompt}
                    onChange={(e) => setTextPrompt(e.target.value)}
                    placeholder="E.g. I need styling advice for a high-end beach wedding in Saint-Tropez, or are these sneakers a good fit for business casual?"
                    rows={3}
                    className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-250 dark:border-neutral-800 text-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] transition-all duration-150 resize-none text-neutral-900 dark:text-neutral-100"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Preference Grids */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-neutral-400 uppercase mb-2">
                      1. Desired Style Preference Vibe
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'minimalist', label: 'Quiet Luxury', desc: 'Minimalist, sleek tailoring, warm tones' },
                        { id: 'streetwear', label: 'Haute Streetwear', desc: 'Edgy silhouettes, sneakers, bold bags' },
                        { id: 'sartorial', label: 'Classical Sartorial', desc: 'Perfect tailoring, double-breasted coats' },
                        { id: 'avantgarde', label: 'Avant-Garde Luxe', desc: 'Asymmetric cuts, fine leather, silk organza' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setVibe(item.id)}
                          className={`text-left p-3.5 border rounded-lg transition-all text-xs cursor-pointer ${
                            vibe === item.id
                              ? 'border-[#C5A059] bg-[#C5A059]/5 ring-1 ring-[#C5A059]'
                              : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50 dark:bg-neutral-950/20'
                          }`}
                        >
                          <div className="font-bold text-neutral-900 dark:text-neutral-100 flex items-center justify-between mb-1">
                            <span>{item.label}</span>
                            {vibe === item.id && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                          </div>
                          <p className="text-[10px] text-neutral-400 line-clamp-1">{item.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest text-neutral-400 uppercase mb-2">
                      2. Curated Color Palette
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'neutral', label: 'Warm Neutrals', desc: 'Oatmeal, beige, stone' },
                        { id: 'mono', label: 'Monochromatic', desc: 'Charcoal, black, white' },
                        { id: 'jewel', label: 'Rich Jewel', desc: 'Oud rose, deep emerald, burgundy' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setPalette(item.id)}
                          className={`text-left p-3 border rounded-lg transition-all text-xs cursor-pointer ${
                            palette === item.id
                              ? 'border-[#C5A059] bg-[#C5A059]/5 ring-1 ring-[#C5A059]'
                              : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50 dark:bg-neutral-950/20'
                          }`}
                        >
                          <div className="font-bold text-neutral-900 dark:text-neutral-100 flex items-center justify-between mb-0.5">
                            <span>{item.label}</span>
                            {palette === item.id && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                          </div>
                          <p className="text-[9px] text-neutral-400 leading-tight">{item.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest text-neutral-400 uppercase mb-2">
                      3. Destination / Occasion
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'casual', label: 'Resort & Yacht Casual' },
                        { id: 'corporate', label: 'Haute Corporate & Metropol' },
                        { id: 'formal', label: 'Bespoke Evening Gala / Oper' },
                        { id: 'seasonal', label: 'Alps Seasonal Alpine Escape' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setOccasion(item.id)}
                          className={`text-left p-3 border rounded-lg transition-all text-xs cursor-pointer ${
                            occasion === item.id
                              ? 'border-[#C5A059] bg-[#C5A059]/5 ring-1 ring-[#C5A059]'
                              : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50 dark:bg-neutral-950/20'
                          }`}
                        >
                          <div className="font-bold text-neutral-900 dark:text-neutral-100 flex items-center justify-between">
                            <span>{item.label}</span>
                            {occasion === item.id && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest text-neutral-400 uppercase mb-2">
                      4. Desired Silhouette Cut
                    </label>
                    <div className="flex gap-4">
                      {[
                        { id: 'relaxed', label: 'Relaxed Fluid Flow' },
                        { id: 'structured', label: 'Sharp Architectural Tailoring' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setFit(item.id)}
                          className={`flex-1 text-center py-2.5 px-4 border rounded-lg transition-all text-xs cursor-pointer font-bold ${
                            fit === item.id
                              ? 'border-[#C5A059] bg-[#C5A059]/5 text-[#C5A059] dark:text-[#D4AF37]'
                              : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-750 bg-neutral-50 dark:bg-neutral-950/20'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Error banner */}
            {error && (
              <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-600 dark:text-rose-400 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed font-semibold">{error}</p>
              </div>
            )}

            {/* Action buttons */}
            <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-850 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                <Info className="w-3.5 h-3.5" />
                <span>Powered by Gemini 3.6 Flash</span>
              </div>
              <button
                onClick={executeAIScan}
                disabled={loading || (scanMode === 'visual' && !selectedImage)}
                className={`px-8 py-3.5 bg-neutral-950 dark:bg-[#C5A059] hover:bg-neutral-800 dark:hover:bg-[#b08b46] text-white font-bold text-xs tracking-widest uppercase transition-all rounded-md flex items-center gap-2.5 shadow-md cursor-pointer ${
                  loading || (scanMode === 'visual' && !selectedImage)
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                }`}
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059] dark:text-white" />
                    <span>Analyzing Silhouette...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#D4AF37] dark:text-neutral-950" />
                    <span>Initiate Style Scan</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT PANEL: INFO BOX / INSPIRATION (5 cols on desktop) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF8F5] dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 p-6 sm:p-8 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#C5A059]/10 to-transparent rounded-bl-full pointer-events-none" />
              <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-neutral-100 mb-3">
                Why connect through AI Scan?
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                Maison ATELIER is built on custom artisanal connections. The AI Scan translates your personal design profile into our curated database structure. This bridges artificial precision with real-world tailoring expertise.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-[#C5A059]/10 text-[#C5A059] dark:text-[#D4AF37] rounded-full flex items-center justify-center shrink-0 text-xs font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-1">
                      Visual Identification
                    </h4>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Gemini's computer vision identifies jacket styles, footwear profiles, and textile textures to align with our latest creations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-[#C5A059]/10 text-[#C5A059] dark:text-[#D4AF37] rounded-full flex items-center justify-center shrink-0 text-xs font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-1">
                      Artisanal Synthesis
                    </h4>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Recommendations match real, verified inventory in our Paris, London, and Tokyo vaults, including fine silks and Mongolian cashmere.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-[#C5A059]/10 text-[#C5A059] dark:text-[#D4AF37] rounded-full flex items-center justify-center shrink-0 text-xs font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-1">
                      Human Artisan Routing
                    </h4>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      Once scanned, connect seamlessly with a Maison customer stylist via priority chat or private fitting requests.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200/60 dark:border-neutral-800/80 p-5 rounded-xl bg-white dark:bg-neutral-900 flex items-center gap-4">
              <MapPin className="w-6 h-6 text-[#C5A059]" />
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
                  Mayfair Flagship Lounge
                </h5>
                <p className="text-[11px] text-neutral-400">
                  28 Bruton Street, London W1J 6QW
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* SCAN COMPLETED RESULTS PORTFOLIO */
        <div className="space-y-10">
          {/* Back button to scan again */}
          <div className="flex items-center justify-between">
            <button
              onClick={resetScan}
              className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-850 text-xs font-bold tracking-widest uppercase text-neutral-700 dark:text-neutral-300 rounded-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Scanner</span>
            </button>
            <span className="text-xs font-semibold text-neutral-400 italic">
              Portfolio Ref: MS-{(Math.random() * 10000).toFixed(0)}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left Result Column (7 cols): Portfolio Core */}
            <div className="lg:col-span-8 space-y-8">
              {/* Core vibe container */}
              <div className="bg-neutral-950 text-white p-6 sm:p-8 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#C5A059]/20 to-transparent pointer-events-none" />
                <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase block mb-1">
                  Maison Analysis & Silhouette Vibe
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-tight mb-4 text-[#D4AF37]">
                  {result.styleVibe || 'Elegant Atelier Silhouette'}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-normal">
                  {result.analysis}
                </p>
              </div>

              {/* Bespoke Recommendations */}
              <div className="space-y-6">
                <h3 className="text-lg font-serif font-extrabold text-neutral-950 dark:text-neutral-50 border-b border-neutral-150 dark:border-neutral-800 pb-3">
                  Scanned Closet Recommendations
                </h3>

                <div className="space-y-6">
                  {result.recommendations && result.recommendations.map((recom, idx) => {
                    const matchedItems = findRelevantProducts(recom.title);
                    return (
                      <div 
                        key={idx}
                        className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row gap-6"
                      >
                        {/* Recommendation Detail */}
                        <div className="flex-1 space-y-3">
                          <div className="inline-block px-2.5 py-0.5 bg-[#C5A059]/10 text-[#C5A059] dark:text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase rounded">
                            Exquisite Curation
                          </div>
                          <h4 className="font-serif text-base font-bold text-neutral-950 dark:text-neutral-50">
                            {recom.title}
                          </h4>
                          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                            {recom.justification}
                          </p>
                          {recom.tips && (
                            <div className="p-3 bg-neutral-50 dark:bg-neutral-950/40 rounded-lg text-neutral-500 text-[11px] leading-relaxed border-l-2 border-[#C5A059]">
                              <span className="font-bold text-neutral-800 dark:text-neutral-200 block mb-0.5 uppercase tracking-wide text-[9px]">Styling Tip:</span>
                              {recom.tips}
                            </div>
                          )}
                        </div>

                        {/* Real Store Product Link */}
                        {matchedItems && matchedItems.length > 0 && (
                          <div className="md:w-56 shrink-0 border-t md:border-t-0 md:border-l border-neutral-150 dark:border-neutral-800 pt-6 md:pt-0 md:pl-6 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-2.5">
                                Matching Inventory
                              </span>
                              
                              <div className="space-y-3.5">
                                {matchedItems.map((item) => (
                                  <div key={item.id} className="flex gap-2.5 items-center">
                                    <img 
                                      src={item.images[0]} 
                                      alt={item.name} 
                                      className="w-10 h-10 object-cover rounded bg-neutral-100"
                                    />
                                    <div className="min-w-0">
                                      <h5 className="text-[11px] font-bold text-neutral-900 dark:text-neutral-100 truncate">
                                        {item.name}
                                      </h5>
                                      <span className="text-[10px] text-[#C5A059] font-semibold">
                                        {formatPrice(item.price)}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <button
                              onClick={() => {
                                if (matchedItems[0]) {
                                  navigateTo('product-detail', matchedItems[0].id);
                                }
                              }}
                              className="w-full mt-5 py-2 bg-neutral-950 hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest uppercase rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View Creation</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Connection Column (4 cols): User Connectivity Hub */}
            <div className="lg:col-span-4 space-y-6">
              {/* Connect message card */}
              <div className="bg-white dark:bg-neutral-900 border border-[#C5A059]/20 dark:border-[#D4AF37]/20 rounded-xl p-5 sm:p-6 shadow-sm">
                <span className="text-[9px] font-bold tracking-widest text-[#C5A059] uppercase block mb-1">
                  Maison Connection
                </span>
                <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-950 dark:text-neutral-100 mb-3">
                  Connect with our Artisans
                </h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-4">
                  {result.connectivityMessage || 'Our global ateliers are synchronized with your profile. Establish direct contact with our tailoring specialist to refine details.'}
                </p>

                {/* Micro inquiry Form */}
                {!isInquirySent ? (
                  <form onSubmit={submitInquiry} className="space-y-3.5 border-t border-neutral-150 dark:border-neutral-800 pt-4">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">
                      Send Portfolio to Stylist
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs rounded focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-neutral-900 dark:text-neutral-100"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Patron Email Address"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs rounded focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-neutral-900 dark:text-neutral-100"
                    />
                    <textarea
                      required
                      rows={3}
                      placeholder="Refine measurements or add tailoring requests..."
                      value={inquiryText}
                      onChange={(e) => setInquiryText(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs rounded focus:outline-none focus:ring-1 focus:ring-[#C5A059] resize-none text-neutral-900 dark:text-neutral-100"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-neutral-950 dark:bg-[#C5A059] text-white text-[10px] font-bold tracking-widest uppercase rounded hover:bg-neutral-850 dark:hover:bg-[#b08b46] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Transmit Portfolio</span>
                    </button>
                  </form>
                ) : (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400 text-center space-y-2">
                    <Check className="w-5 h-5 mx-auto" />
                    <h5 className="text-xs font-bold uppercase tracking-wider">Portfolio Synced</h5>
                    <p className="text-[10px] leading-relaxed">
                      Your style profile and selections have been synced to our VIP Stylist database. A client manager will contact you at <span className="font-bold">{inquiryEmail}</span> within 2 hours.
                    </p>
                  </div>
                )}
              </div>

              {/* Private showroom booking */}
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/80 rounded-xl p-5 sm:p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3.5">
                  <Calendar className="w-4 h-4 text-[#C5A059]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-neutral-100">
                    Book Private Fitting
                  </h4>
                </div>
                
                {!isBookingSent ? (
                  <form onSubmit={submitBooking} className="space-y-3">
                    <p className="text-[11px] text-neutral-400 leading-normal mb-2">
                      Schedule a private 1-on-1 boutique fitting with our master personal shopper in Mayfair or via encrypted secure video stream.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="px-2.5 py-1.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs rounded focus:outline-none text-neutral-900 dark:text-neutral-100"
                      />
                      <input
                        type="time"
                        required
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="px-2.5 py-1.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs rounded focus:outline-none text-neutral-900 dark:text-neutral-100"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full mt-2 py-2 border border-neutral-900 dark:border-[#C5A059] text-neutral-900 dark:text-white text-[10px] font-bold tracking-widest uppercase rounded hover:bg-neutral-100 dark:hover:bg-neutral-850 transition-colors cursor-pointer"
                    >
                      Request Appointment
                    </button>
                  </form>
                ) : (
                  <div className="p-4 bg-[#C5A059]/10 border border-[#C5A059]/20 rounded-lg text-[#C5A059] text-center space-y-2">
                    <Check className="w-5 h-5 mx-auto text-[#C5A059]" />
                    <h5 className="text-xs font-bold uppercase tracking-wider">Fitting Requested</h5>
                    <p className="text-[10px] leading-relaxed text-neutral-500">
                      Private Fitting consultation request sent for {bookingDate} at {bookingTime}. An invite has been dispatched to your calendar.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
