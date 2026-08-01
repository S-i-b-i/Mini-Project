import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Check, 
  Key, 
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { AuthMode } from '../../types';

interface AuthPageProps {
  initialMode?: AuthMode;
  isModal?: boolean;
  onSuccess?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ 
  initialMode = 'login', 
  isModal = false,
  onSuccess 
}) => {
  const { login, setAuthModalOpen, showToast, navigateTo } = useShop();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [loginRole, setLoginRole] = useState<'customer' | 'admin'>('customer');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(true);

  // OTP state
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [otpTimer, setOtpTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Loading & Error feedback states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Countdown timer for OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (mode === 'verify' && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [mode, otpTimer]);

  // Password strength logic
  const calculateStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const passwordStrength = calculateStrength(password);
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Unbreakable'];
  const strengthColors = ['bg-rose-500', 'bg-amber-500', 'bg-blue-500', 'bg-emerald-500'];

  // Handle OTP digit input auto-advance
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value.slice(-1);
    setOtp(updated);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim().slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const digits = pastedData.split('');
      const updated = [...otp];
      digits.forEach((digit, i) => {
        if (i < 6) updated[i] = digit;
      });
      setOtp(updated);
      otpRefs.current[Math.min(digits.length, 5)]?.focus();
    }
  };

  const handleResendOtp = () => {
    if (!canResend) return;
    setOtpTimer(60);
    setCanResend(false);
    showToast('Security Code Dispatched', `A fresh 6-digit code was sent to ${email || 'your email'}.`, 'info');
  };

  // Submissions
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (mode === 'login') {
        if (!email) {
          setErrorMessage('Please enter a valid email address.');
          return;
        }
        login(email, loginRole);
        if (onSuccess) {
          onSuccess();
        } else {
          navigateTo(loginRole === 'admin' ? 'admin' : 'dashboard');
        }
      } 
      else if (mode === 'register') {
        if (!fullName || !email || !password) {
          setErrorMessage('Please complete all required security credentials.');
          return;
        }
        if (password !== confirmPassword) {
          setErrorMessage('Passwords do not match. Please verify your entries.');
          return;
        }
        // Advance to OTP verification
        setMode('verify');
        setOtpTimer(60);
        showToast('Verification Code Sent', `We sent a 6-digit PIN to ${email}.`, 'info');
      } 
      else if (mode === 'verify') {
        const fullOtp = otp.join('');
        if (fullOtp.length < 6) {
          setErrorMessage('Please enter the complete 6-digit security code.');
          return;
        }
        login(email || 'patron@atelier.house');
        showToast('Account Activated', 'Welcome to the ATELIER Privilege Society.', 'gold');
        if (isModal) setAuthModalOpen(false);
        if (onSuccess) onSuccess();
        else navigateTo('dashboard');
      } 
      else if (mode === 'forgot') {
        if (!email) {
          setErrorMessage('Please enter your account email.');
          return;
        }
        setResetSent(true);
        showToast('Reset Link Dispatched', 'Instructions have been dispatched to your email.', 'info');
      }
    }, 600);
  };

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      login(`patron.${provider.toLowerCase()}@atelier.house`);
      showToast('Authenticated', `Signed in via ${provider} Single Sign-On.`, 'gold');
      if (isModal) setAuthModalOpen(false);
      if (onSuccess) onSuccess();
      else navigateTo('dashboard');
    }, 500);
  };

  return (
    <div className={`relative w-full overflow-hidden flex items-center justify-center ${isModal ? '' : 'min-h-[85vh] py-12 px-4'}`}>
      
      {/* Background Animated Ambient Glowing Waves for Glassmorphism */}
      {!isModal && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 40, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-32 -left-32 w-96 h-96 bg-[#C5A059]/15 dark:bg-[#C5A059]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
              y: [0, 40, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] bg-indigo-500/10 dark:bg-amber-500/5 rounded-full blur-3xl"
          />
        </div>
      )}

      {/* Main Glassmorphic Card Container */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`relative w-full ${isModal ? 'max-w-md' : 'max-w-lg'} bg-white/75 dark:bg-neutral-900/80 backdrop-blur-2xl border border-white/60 dark:border-neutral-800/80 rounded-3xl shadow-2xl p-6 sm:p-10 z-10`}
      >
        {/* Top Brand Logo Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.35em] text-[#C5A059] mb-1">
            <Sparkles className="w-3.5 h-3.5" /> ATELIER MAISON <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
            {mode === 'login' && (loginRole === 'admin' ? 'Maison Admin Sign In' : 'Patron Portal Sign In')}
            {mode === 'register' && 'Join Privilege Society'}
            {mode === 'verify' && 'Security Verification'}
            {mode === 'forgot' && 'Reset Account Access'}
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            {mode === 'login' && (loginRole === 'admin' ? 'Authorized access only. Enter administrative keys & email.' : 'Enter your credentials to manage bespoke orders & private vault.')}
            {mode === 'register' && 'Unlock instant +1,000 welcome points and complimentary shipping.'}
            {mode === 'verify' && `We dispatched a 6-digit security PIN to ${email || 'your email'}.`}
            {mode === 'forgot' && 'Enter your registered email to receive a secure login link.'}
          </p>
        </div>

        {/* Dynamic Mode Switcher Tabs */}
        {(mode === 'login' || mode === 'register') && (
          <div className="flex bg-neutral-200/60 dark:bg-neutral-800/80 p-1 rounded-2xl mb-8 border border-neutral-300/50 dark:border-neutral-700/50">
            <button
              onClick={() => {
                setMode('login');
                setErrorMessage('');
              }}
              className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-md'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMode('register');
                setLoginRole('customer');
                setErrorMessage('');
              }}
              className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-md'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              New Patron
            </button>
          </div>
        )}

        {/* Error Alert Box */}
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 rounded-xl flex items-center gap-2.5 text-xs text-rose-800 dark:text-rose-200 font-medium"
          >
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}

        {/* Forms Container */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <AnimatePresence mode="wait">
            
            {/* LOGIN FORM */}
            {mode === 'login' && (
              <motion.div
                key="login-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {/* Access Portal Role Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Access Portal
                  </label>
                  <div className="grid grid-cols-2 bg-neutral-100 dark:bg-neutral-950 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginRole('customer');
                        setEmail('');
                      }}
                      className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                        loginRole === 'customer'
                          ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs'
                          : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                      }`}
                    >
                      Customer Patron
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginRole('admin');
                        setEmail('admin@atelier.house');
                      }}
                      className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                        loginRole === 'admin'
                          ? 'bg-[#C5A059] text-neutral-950 shadow-xs'
                          : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                      }`}
                    >
                      Maison Admin
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    {loginRole === 'admin' ? 'Admin Staff Email' : 'Patron Email'}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={loginRole === 'admin' ? 'admin@atelier.house' : 'alexander.wright@atelier.house'}
                      className="w-full pl-10 pr-4 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 transition-all shadow-xs"
                    />
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    <span>Password</span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setErrorMessage('');
                      }}
                      className="text-[#C5A059] hover:underline cursor-pointer lowercase font-normal"
                    >
                      Forgot code?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-10 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 transition-all shadow-xs"
                    />
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-black dark:hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me Checkbox */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="accent-[#C5A059] w-4 h-4 rounded cursor-pointer"
                    />
                    <span className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">Remember on this device</span>
                  </label>
                </div>

                {/* Main Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" />
                  ) : (
                    <>
                      Sign In To Vault <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {/* REGISTER FORM */}
            {mode === 'register' && (
              <motion.div
                key="register-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Eleanor Vance"
                      className="w-full pl-10 pr-4 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] transition-all"
                    />
                    <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="eleanor@domain.com"
                      className="w-full pl-10 pr-4 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] transition-all"
                    />
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Create Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full pl-10 pr-10 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] transition-all"
                    />
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-black dark:hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex gap-1">
                        {[0, 1, 2, 3].map((lvl) => (
                          <div
                            key={lvl}
                            className={`h-1 flex-1 rounded-full transition-colors ${
                              passwordStrength > lvl ? strengthColors[passwordStrength - 1] : 'bg-neutral-200 dark:bg-neutral-800'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-[10px] text-right font-bold text-neutral-500">
                        Strength: {passwordStrength > 0 ? strengthLabels[passwordStrength - 1] : 'Very Weak'}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-10 pr-4 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059] transition-all"
                    />
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                {/* Terms Agreement Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="accent-[#C5A059] w-4 h-4 mt-0.5 rounded cursor-pointer"
                    />
                    <span className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-tight">
                      I agree to the <a href="#" className="underline text-[#C5A059]">ATELIER Terms of Service</a> & <a href="#" className="underline text-[#C5A059]">Privacy Charter</a>.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !termsAccepted}
                  className="w-full py-3.5 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" />
                  ) : (
                    <>
                      Register Patron Account <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {/* FORGOT PASSWORD FORM */}
            {mode === 'forgot' && (
              <motion.div
                key="forgot-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {resetSent ? (
                  <div className="py-6 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h3 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                      Reset Link Dispatched
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-xs mx-auto">
                      We sent a secure password reset link to <strong>{email}</strong>. Please check your inbox or spam folder.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setResetSent(false);
                      }}
                      className="py-3 px-6 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
                    >
                      Return To Sign In
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-1.5">
                        Registered Email
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="patron@domain.com"
                          className="w-full pl-10 pr-4 py-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs text-neutral-900 dark:text-neutral-100 outline-none focus:border-[#C5A059]"
                        />
                        <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isLoading ? <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" /> : 'Dispatch Reset Link'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="w-full py-2.5 text-xs text-neutral-500 hover:text-black dark:hover:text-white flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                    </button>
                  </>
                )}
              </motion.div>
            )}

            {/* OTP VERIFICATION FORM */}
            {mode === 'verify' && (
              <motion.div
                key="verify-form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 text-center"
              >
                {/* 6-Digit Code Input Boxes */}
                <div className="flex justify-center gap-2 sm:gap-3 py-2" onPaste={handleOtpPaste}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => (otpRefs.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-10 h-14 sm:w-12 sm:h-16 text-center text-xl font-mono font-bold bg-white/90 dark:bg-neutral-800/90 border-2 border-neutral-300 dark:border-neutral-700 rounded-xl outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/30 transition-all text-neutral-900 dark:text-neutral-100 shadow-sm"
                    />
                  ))}
                </div>

                {/* Countdown & Resend timer */}
                <div className="text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
                  {canResend ? (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-[#C5A059] font-bold hover:underline cursor-pointer flex items-center justify-center gap-1 mx-auto"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Resend Security PIN
                    </button>
                  ) : (
                    <p>
                      Resend new security code in <span className="font-mono font-bold text-neutral-900 dark:text-neutral-100">{otpTimer}s</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading || otp.join('').length < 6}
                  className="w-full py-3.5 bg-neutral-900 hover:bg-black text-white dark:bg-neutral-100 dark:text-neutral-950 font-bold text-xs uppercase tracking-[0.2em] rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" /> : 'Verify Code & Activate'}
                </button>

                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className="text-xs text-neutral-500 hover:text-black dark:hover:text-white"
                >
                  Edit Registration Email
                </button>
              </motion.div>
            )}

          </AnimatePresence>

        </form>

        {/* SOCIAL LOGIN BUTTONS */}
        {(mode === 'login' || mode === 'register') && (
          <div className="mt-8 pt-6 border-t border-neutral-200/80 dark:border-neutral-800">
            <div className="relative flex justify-center text-xs mb-4">
              <span className="bg-white/90 dark:bg-neutral-900 px-3 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                Or Single Sign-On With
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Google Button */}
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="py-2.5 px-3 bg-white/90 dark:bg-neutral-800/90 border border-neutral-300 dark:border-neutral-700 rounded-xl text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-white dark:hover:bg-neutral-800 hover:border-neutral-400 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Google</span>
              </button>

              {/* Apple Button */}
              <button
                type="button"
                onClick={() => handleSocialLogin('Apple')}
                className="py-2.5 px-3 bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950 rounded-xl text-xs font-semibold hover:bg-black dark:hover:bg-white transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.35c.67-.82 1.13-1.96.99-3.1-.97.04-2.17.65-2.86 1.46-.61.71-1.15 1.88-.99 3 1.08.08 2.2-.53 2.86-1.36z" />
                </svg>
                <span>Apple ID</span>
              </button>
            </div>
          </div>
        )}

        {/* Security Stamp Footer */}
        <div className="mt-6 pt-4 text-center border-t border-neutral-200/50 dark:border-neutral-800/50">
          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 256-Bit SSL Encrypted Vault Access
          </p>
        </div>

      </motion.div>
    </div>
  );
};
