import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ArrowLeft,
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck,
  User,
  Stethoscope,
  Building,
  Shield,
  Phone,
  Calendar,
  KeyRound,
  Sparkles,
  HeartPulse,
  Activity
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AarogyamLogo } from '../common/AarogyamLogo';

export const LoginView = () => {
  const { 
    login, 
    registerAccount, 
    changePassword, 
    setPublicView, 
    showToast,
    currentRole,
    setCurrentRole,
    runWithLoader
  } = useApp();

  // Mode: 'login' | 'signup'
  const [authMode, setAuthMode] = useState('login');

  // Admin login mode (toggled by Admin Login button or if arriving as admin)
  const [isAdminMode, setIsAdminMode] = useState(currentRole === 'admin');

  // Sign In inputs - completely blank
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up inputs - completely blank (Patients only)
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regAge, setRegAge] = useState('');
  const [regGender, setRegGender] = useState('Male');
  const [regBloodGroup, setRegBloodGroup] = useState('B+');
  const [termsAgreed, setTermsAgreed] = useState(true);

  // Status & Feedback
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Left card highlight slide & mouse-drag state
  const [heroSlide, setHeroSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDraggingCard, setIsDraggingCard] = useState(false);
  const dragStartXRef = React.useRef(null);

  const heroSlides = [
    {
      lead: 'We Are',
      brand: 'Aarogyam',
      subBrand: 'Mental Health Care',
      desc: 'Evidence-based clinical psychiatry, compassionate therapy, and secure 256-bit encrypted health records.'
    },
    {
      lead: 'Trusted',
      brand: '24×7 Care',
      subBrand: 'Psychiatric Network',
      desc: 'Connect with top psychiatrists, clinical psychologists, and neuropsychiatrists across our hospital nodes.'
    },
    {
      lead: 'Unified',
      brand: 'Digital EHR',
      subBrand: 'Seamless Access',
      desc: 'Book appointments, view e-prescriptions, psychometric lab scores, and manage care from one portal.'
    }
  ];
  const activeSlide = heroSlides[heroSlide];

  const handleCardPointerDown = (e) => {
    if (e.target.closest('button')) return;
    dragStartXRef.current = e.clientX;
    setIsDraggingCard(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleCardPointerMove = (e) => {
    if (!isDraggingCard || dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    setDragOffset(Math.max(-90, Math.min(90, delta)));
  };

  const handleCardPointerUp = (e) => {
    if (!isDraggingCard || dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    if (delta < -35) {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    } else if (delta > 35) {
      setHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    }
    dragStartXRef.current = null;
    setIsDraggingCard(false);
    setDragOffset(0);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  // Role-based portal theme: Patient = Blue, Doctor = Green, Receptionist = Pink, Admin = Blue
  const activePortalKey = isAdminMode ? 'admin' : (currentRole || 'patient');
  const portalThemes = {
    patient: {
      pageBg: 'from-amber-50 via-yellow-50/80 to-orange-50/60',
      leftCard: 'from-amber-400 via-amber-500 to-yellow-600 shadow-[0_24px_48px_-12px_rgba(245,158,11,0.42)]',
      heading: 'text-amber-700',
      accentBorder: 'border-l-amber-400 focus-within:border-l-amber-500',
      focusBorder: 'focus-within:border-l-amber-500',
      button: 'from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-500 hover:via-amber-600 hover:to-yellow-600 text-slate-950 shadow-amber-400/30',
      link: 'text-amber-700 hover:text-amber-900'
    },
    doctor: {
      pageBg: 'from-emerald-100/80 via-teal-100/70 to-sky-100',
      leftCard: 'from-emerald-400 via-emerald-600 to-teal-700 shadow-[0_24px_48px_-12px_rgba(5,150,105,0.45)]',
      heading: 'text-emerald-700',
      accentBorder: 'border-l-emerald-500 focus-within:border-l-emerald-500',
      focusBorder: 'focus-within:border-l-emerald-500',
      button: 'from-emerald-500 via-teal-500 to-green-500 hover:from-emerald-600 hover:via-teal-600 hover:to-green-600 shadow-emerald-500/25',
      link: 'text-emerald-700 hover:text-emerald-900'
    },
    receptionist: {
      pageBg: 'from-pink-100/85 via-rose-100/70 to-purple-100',
      leftCard: 'from-pink-400 via-rose-500 to-fuchsia-600 shadow-[0_24px_48px_-12px_rgba(219,39,119,0.42)]',
      heading: 'text-pink-600',
      accentBorder: 'border-l-pink-500 focus-within:border-l-pink-500',
      focusBorder: 'focus-within:border-l-pink-500',
      button: 'from-pink-500 via-rose-500 to-fuchsia-500 hover:from-pink-600 hover:via-rose-600 hover:to-fuchsia-600 shadow-pink-500/25',
      link: 'text-pink-600 hover:text-pink-800'
    },
    admin: {
      pageBg: 'from-sky-100 via-blue-100/80 to-indigo-100',
      leftCard: 'from-blue-500 via-indigo-600 to-sky-600 shadow-[0_24px_48px_-12px_rgba(37,99,235,0.45)]',
      heading: 'text-blue-600',
      accentBorder: 'border-l-blue-500 focus-within:border-l-blue-500',
      focusBorder: 'focus-within:border-l-blue-500',
      button: 'from-blue-600 via-indigo-500 to-cyan-500 hover:from-blue-700 hover:via-indigo-600 hover:to-cyan-600 shadow-blue-500/25',
      link: 'text-blue-600 hover:text-blue-800'
    }
  };
  const portalTheme = portalThemes[activePortalKey] || portalThemes.patient;

  // Password Reset Modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotNewPass, setForgotNewPass] = useState('');
  const [forgotConfirmPass, setForgotConfirmPass] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Handle Sign In Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleanId = identifier.trim();
    const cleanPass = password.trim();

    if (!cleanId) {
      setError('Please enter your registered email address or User ID.');
      return;
    }
    if (!cleanPass) {
      setError('Please enter your account password.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await runWithLoader('Signing in to Aarogyam...', () => login(cleanId, cleanPass), 1250);
      setIsLoading(false);

      if (!res.success) {
        setError(res.error || 'Authentication failed. Please verify your credentials.');
      }
    } catch (err) {
      setIsLoading(false);
      setError('Authentication check failed. Please verify your credentials and try again.');
    }
  };

  // Handle Sign Up Submit
  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!regName.trim()) {
      setError('Please enter your full legal name.');
      return;
    }
    if (!regEmail.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setError('Password must be at least 6 characters in length.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match. Please re-enter your password.');
      return;
    }
    if (!termsAgreed) {
      setError('You must agree to the Terms of Service and Privacy Policy.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await runWithLoader(
        'Creating patient account...',
        () => registerAccount({
          role: 'Patient',
          fullName: regName.trim(),
          email: regEmail.trim(),
          phone: regPhone.trim(),
          password: regPassword,
          age: regAge,
          gender: regGender,
          bloodGroup: regBloodGroup
        }),
        1250
      );
      setIsLoading(false);

      if (!res.success) {
        setError(res.error || 'Registration failed. Please check your inputs.');
      } else {
        setSuccessMessage(`Account created successfully for ${res.account.name}! Credentials saved to database. You can sign in below.`);
        showToast(`Account created successfully! Credentials saved.`, 'success');
        
        // Ensure patient role mode
        setIsAdminMode(false);
        setCurrentRole('patient');

        // Populate identifier with the newly registered email and keep password populated for effortless sign-in
        setIdentifier(regEmail.trim());
        setPassword(regPassword);
        setAuthMode('login');
      }
    } catch (err) {
      setIsLoading(false);
      setError('An error occurred during account registration. Please try again.');
    }
  };

  // Handle Password Reset
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!forgotEmail.trim()) {
      setError('Please enter your registered email address or User ID.');
      return;
    }
    if (!forgotNewPass || forgotNewPass.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (forgotNewPass !== forgotConfirmPass) {
      setError('Passwords do not match.');
      return;
    }

    const res = changePassword(forgotEmail.trim(), forgotNewPass);
    if (!res.success) {
      setError(res.error || 'Unable to update password for this user ID.');
    } else {
      setForgotSuccess(true);
      showToast('Password updated securely. You can now sign in.', 'success');
      setTimeout(() => {
        setShowForgotModal(false);
        setForgotSuccess(false);
        setPassword('');
      }, 1400);
    }
  };

  return (
    <div className={`min-h-screen bg-linear-to-br ${portalTheme.pageBg} flex flex-col justify-between py-6 sm:py-10 px-4 relative overflow-hidden transition-colors duration-300`}>
      {/* Soft Pastel Ambient Backdrop Shapes */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] bg-indigo-200/50 rounded-full blur-3xl pointer-events-none" />

      {/* Top Utility Bar */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between pb-6 relative z-10">
        <button
          onClick={() => setPublicView('landing')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-indigo-700 bg-white/90 hover:bg-white px-3.5 py-2 rounded-xl border border-white shadow-sm transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home Page</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold text-emerald-800 bg-white/85 px-3 py-1.5 rounded-full border border-emerald-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>DISHA &amp; ISO 27001 Certified System</span>
        </div>
      </div>

      {/* Overlapping Dual-Card Auth Container */}
      <div className="max-w-4xl w-full mx-auto my-auto relative z-10 flex flex-col lg:flex-row items-center justify-center">
        
        {/* Left Overlapping Draggable Portal Gradient Card */}
        <div
          onPointerDown={handleCardPointerDown}
          onPointerMove={handleCardPointerMove}
          onPointerUp={handleCardPointerUp}
          onPointerCancel={handleCardPointerUp}
          style={{
            transform: dragOffset ? `translateX(${dragOffset * 0.35}px)` : undefined
          }}
          title="Drag left or right to switch highlights"
          className={`w-full lg:w-[44%] lg:-mr-10 z-20 rounded-2xl bg-linear-to-br ${portalTheme.leftCard} text-white p-8 sm:p-9 relative overflow-hidden min-h-[340px] lg:min-h-[440px] flex flex-col justify-between mb-[-16px] lg:mb-0 select-none cursor-grab active:cursor-grabbing ${
            isDraggingCard ? '' : 'transition-all duration-300'
          }`}
        >
          {/* Abstract Organic Curved Shapes */}
          <div className="absolute -right-14 -bottom-16 w-64 h-64 rounded-full bg-indigo-700/40 pointer-events-none" />
          <div className="absolute -left-16 bottom-6 w-56 h-56 rounded-full bg-cyan-300/15 pointer-events-none" />
          <div className="absolute right-8 -top-12 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />

          {/* Top Brand Emblem */}
          <div className="relative z-10">
            <AarogyamLogo size="sm" variant="dark" subtitle={null} />
          </div>

          {/* Main Headline & Copy */}
          <div className="relative z-10 my-auto py-6 space-y-3">
            <h2 className="text-2xl sm:text-3xl leading-tight tracking-tight">
              <span className="font-light text-white/90">{activeSlide.lead} </span>
              <span className="font-extrabold text-white">{activeSlide.brand}</span>
              <span className="block font-extrabold text-white">{activeSlide.subBrand}</span>
            </h2>
            <p className="text-xs text-sky-100/90 leading-relaxed max-w-xs">
              {activeSlide.desc}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setPublicView('landing')}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg border border-white/60 hover:bg-white/15 text-white text-xs font-semibold transition cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Slide Indicator Bars */}
          <div className="relative z-10 flex items-center gap-2 pt-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroSlide(idx)}
                aria-label={`Highlight ${idx + 1}`}
                className={`h-1 rounded-full transition-all cursor-pointer ${
                  heroSlide === idx ? 'w-6 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Tall White Card */}
        <div className="w-full lg:w-[60%] bg-white rounded-2xl shadow-[0_24px_56px_-12px_rgba(15,23,42,0.14)] border border-white p-7 pt-10 sm:p-10 lg:pl-18 lg:pr-12 lg:py-12 z-10 min-h-[520px] flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">

            {/* ================================================================= */}
            {/* VIEW A: SIGN IN FORM */}
            {/* ================================================================= */}
            {authMode === 'login' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div>
                  {/* Contextual Role Portal Badge */}
                  {isAdminMode ? (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 border border-blue-200 text-[11px] font-bold mb-2.5">
                      <Shield className="w-3.5 h-3.5 text-blue-700" />
                      <span>Hospital Administration Gateway</span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAdminMode(false);
                          setCurrentRole('patient');
                        }}
                        className="ml-1 text-blue-500 hover:text-blue-800 text-xs font-bold cursor-pointer"
                        title="Exit Admin Mode"
                      >
                        ×
                      </button>
                    </div>
                  ) : currentRole === 'doctor' ? (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-bold mb-2.5">
                      <Stethoscope className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Attending Doctor Access</span>
                      <button
                        type="button"
                        onClick={() => setCurrentRole('patient')}
                        className="ml-1 text-emerald-500 hover:text-emerald-800 text-xs font-bold cursor-pointer"
                        title="General Sign In"
                      >
                        ×
                      </button>
                    </div>
                  ) : currentRole === 'receptionist' ? (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-900 border border-pink-200 text-[11px] font-bold mb-2.5">
                      <Building className="w-3.5 h-3.5 text-pink-700" />
                      <span>Reception Desk Access</span>
                      <button
                        type="button"
                        onClick={() => setCurrentRole('patient')}
                        className="ml-1 text-pink-500 hover:text-pink-800 text-xs font-bold cursor-pointer"
                        title="General Sign In"
                      >
                        ×
                      </button>
                    </div>
                  ) : null}

                  <h1 className={`text-2xl sm:text-3xl font-extrabold ${portalTheme.heading} tracking-tight`}>
                    {isAdminMode
                      ? 'Admin Sign In'
                      : currentRole === 'doctor'
                      ? 'Doctor Portal'
                      : currentRole === 'receptionist'
                      ? 'Front Desk'
                      : 'Hello!'}
                  </h1>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {isAdminMode
                      ? 'Authenticate with administrative credentials to manage hospital governance.'
                      : currentRole === 'doctor'
                      ? 'Enter your clinical credentials to access your consultation suite.'
                      : currentRole === 'receptionist'
                      ? 'Enter your staff credentials to coordinate patient triage and admissions.'
                      : 'Sign in to continue your confidential healthcare journey with Aarogyam.'}
                  </p>
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Success Banner */}
                {successMessage && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>{successMessage}</span>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                  {/* Email / User ID Boxed Accented Input */}
                  <div className={`rounded-lg bg-slate-100/80 border border-slate-200/70 border-l-4 ${portalTheme.accentBorder} focus-within:bg-white focus-within:shadow-md focus-within:border-slate-200 px-3.5 py-2.5 transition-all`}>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {isAdminMode
                        ? 'Administrator Email or ID'
                        : currentRole === 'doctor'
                        ? 'Doctor Email or ID'
                        : currentRole === 'receptionist'
                        ? 'Staff Email or ID'
                        : 'Email or User ID'}
                    </label>
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="name@mhc-pms.org or User ID"
                      className="w-full mt-0.5 text-xs font-medium bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-hidden"
                      autoFocus
                    />
                  </div>

                  {/* Password Boxed Input with Inline FORGOT? */}
                  <div className={`rounded-lg bg-slate-100/80 border border-slate-200/70 border-l-4 ${portalTheme.accentBorder} focus-within:bg-white focus-within:shadow-md focus-within:border-slate-200 px-3.5 py-2.5 transition-all`}>
                    <div className="flex items-center justify-between">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setError('');
                          setShowForgotModal(true);
                        }}
                        className="text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-600 transition cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative mt-0.5">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="••••••••"
                        className="w-full pr-8 text-xs font-medium bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-hidden font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center gap-2 pt-0.5">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-3.5 h-3.5 rounded text-indigo-600 focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
                    />
                    <label htmlFor="rememberMe" className="text-[11px] text-slate-500 font-medium cursor-pointer select-none">
                      Keep me signed in on this device
                    </label>
                  </div>

                  {/* Gradient LOGIN Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3 px-6 rounded-lg font-bold text-xs tracking-widest uppercase bg-linear-to-r ${portalTheme.button} ${activePortalKey === 'patient' ? 'text-slate-950' : 'text-white'} shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-1`}
                  >
                    <span>
                      {isLoading
                        ? 'Signing in...'
                        : isAdminMode
                        ? 'Login as Admin'
                        : currentRole === 'doctor'
                        ? 'Login as Doctor'
                        : currentRole === 'receptionist'
                        ? 'Login to Front Desk'
                        : 'Login'}
                    </span>
                  </button>
                </form>

                {/* Sign Up & Admin Toggle */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <div>
                    <span>Don't have account?</span>
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setSuccessMessage('');
                        setAuthMode('signup');
                      }}
                      className={`font-bold ${portalTheme.link} ml-1 cursor-pointer`}
                    >
                      Sign up
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setSuccessMessage('');
                      const nextAdminState = !isAdminMode;
                      setIsAdminMode(nextAdminState);
                      if (nextAdminState) {
                        setCurrentRole('admin');
                      } else {
                        setCurrentRole('patient');
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border ${
                      isAdminMode
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    <Shield className="w-3 h-3 text-blue-600" />
                    <span>{isAdminMode ? 'Admin Active' : 'Admin Login'}</span>
                  </button>
                </div>

                {/* Footer Notes */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-2.5 text-[10px] text-slate-400">
                  <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-slate-600">Terms</a>
                  <span>•</span>
                  <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-slate-600">Privacy</a>
                  <span>•</span>
                  <span className="font-semibold text-slate-500">Helpline: 1800-599-0019</span>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* VIEW B: SIGN UP (CREATE PATIENT ACCOUNT) FORM */}
            {/* ================================================================= */}
            {authMode === 'signup' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold mb-3">
                    <User className="w-3.5 h-3.5 text-amber-700" />
                    <span>Outpatient Registration</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Create your<br />patient account.
                  </h1>
                  <p className="text-sm text-slate-500 mt-2">
                    Register your confidential personal health profile to book appointments, consult specialists, and access electronic medical records.
                  </p>
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-800">Full legal name</label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 transition text-slate-900 shadow-2xs"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-800">Email address</label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 transition text-slate-900 shadow-2xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-800">Phone number</label>
                      <input
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 transition text-slate-900 shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Age, Gender & Blood Group */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700">Age</label>
                      <input
                        type="number"
                        min="1"
                        max="120"
                        value={regAge}
                        onChange={(e) => setRegAge(e.target.value)}
                        placeholder="Age"
                        className="w-full px-3 py-2 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-900"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700">Gender</label>
                      <select
                        value={regGender}
                        onChange={(e) => setRegGender(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-900 cursor-pointer"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-700">Blood Group</label>
                      <select
                        value={regBloodGroup}
                        onChange={(e) => setRegBloodGroup(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-900 cursor-pointer"
                      >
                        <option value="A+">A+</option>
                        <option value="B+">B+</option>
                        <option value="O+">O+</option>
                        <option value="AB+">AB+</option>
                        <option value="A-">A-</option>
                        <option value="B-">B-</option>
                        <option value="O-">O-</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                  </div>

                  {/* Password & Confirm */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-800">Password</label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 transition text-slate-900 shadow-2xs font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-800">Confirm password</label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 text-xs bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-amber-500 transition text-slate-900 shadow-2xs font-mono"
                      />
                    </div>
                  </div>

                  {/* Terms Checkbox */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="termsCheck"
                      required
                      checked={termsAgreed}
                      onChange={(e) => setTermsAgreed(e.target.checked)}
                      className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 accent-amber-500 cursor-pointer"
                    />
                    <label htmlFor="termsCheck" className="text-xs text-slate-600 cursor-pointer select-none">
                      I agree to the <a href="#terms" onClick={(e) => e.preventDefault()} className="text-amber-700 underline font-semibold">Terms of Service</a> and <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-amber-700 underline font-semibold">Privacy Policy</a>.
                    </label>
                  </div>

                  {/* Pill Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 px-6 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-[0.99] text-slate-950 font-bold text-xs sm:text-sm shadow-md shadow-amber-400/25 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
                  >
                    <span>{isLoading ? 'Creating account...' : 'Create Patient Account'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Switch to Sign In */}
                <div className="pt-2 text-center text-xs text-slate-600">
                  <span>Already have an account?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setSuccessMessage('');
                      setAuthMode('login');
                    }}
                    className="font-bold text-amber-700 hover:text-amber-900 underline underline-offset-3 ml-1.5 cursor-pointer"
                  >
                    Sign in
                  </button>
                </div>

                {/* Footer Notes */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-center gap-3 text-[11px] text-slate-400">
                  <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-slate-600">Terms of Service</a>
                  <span>•</span>
                  <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-slate-600">Privacy Policy</a>
                  <span>•</span>
                  <span className="font-semibold text-slate-500">Helpline: 1800-599-0019</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL: FORGOT / RESET PASSWORD */}
      {/* ========================================================================= */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-amber-500" />
                <h3 className="text-base font-bold text-slate-900">Reset Account Password</h3>
              </div>
              <button 
                onClick={() => setShowForgotModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {forgotSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Password Updated Successfully</h4>
                <p className="text-xs text-slate-500">You can now authenticate with your new credentials.</p>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="mt-4 space-y-3.5 text-xs">
                {error && (
                  <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">Email Address or User ID</label>
                  <input
                    type="text"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="Enter your registered email or ID"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">New Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={forgotNewPass}
                    onChange={(e) => setForgotNewPass(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-slate-700">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={forgotConfirmPass}
                    onChange={(e) => setForgotConfirmPass(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-hidden font-mono"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-2xs"
                  >
                    Save New Password
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Bottom Footer info */}
      <div className="max-w-5xl w-full mx-auto text-center pt-4 text-[11px] text-slate-400">
        © 2026 Aarogyam Hospitals (MHC-PMS). All rights reserved.
      </div>
    </div>
  );
};