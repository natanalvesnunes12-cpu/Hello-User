import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, LANGUAGES } from '../i18n';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle2, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  X
} from 'lucide-react';
import { cryptoStorage } from '../utils/cryptoStorage';

interface AuthScreenProps {
  onLogin: (user: any) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: (key: any) => string;
}

// Google SVG icon
function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function AuthScreen({ onLogin, language, onLanguageChange, t }: AuthScreenProps) {
  // Main view modes: 'auth' (tabs Entrar/Criar conta) or 'recovery' (Esqueci minha senha)
  const [viewMode, setViewMode] = useState<'auth' | 'recovery'>('auth');
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Form Fields - Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Form Fields - Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Form Fields - Recovery
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySuccessMessage, setRecoverySuccessMessage] = useState('');

  // Status & Feedback
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Terms Modal
  const [showTermsModal, setShowTermsModal] = useState(false);

  const clearFeedback = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleTabChange = (tab: 'login' | 'register') => {
    setActiveTab(tab);
    clearFeedback();
  };

  // 1. Handle Login
  const handleLoginSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    clearFeedback();

    const cleanEmail = loginEmail.trim().toLowerCase();
    const cleanPassword = loginPassword.trim();

    if (!cleanEmail || !cleanPassword) {
      setErrorMessage(t('fillAll') || 'Por favor, preencha todos os campos.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage('Por favor, informe um endereço de e-mail válido.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const users = cryptoStorage.getItem('helloMockUsers', {});
      const existingUser = users[cleanEmail];

      if (existingUser && existingUser.password === cleanPassword) {
        setSuccessMessage(t('loginSuccess') || 'Login realizado com sucesso! Bem-vindo.');
        setTimeout(() => {
          onLogin(existingUser);
        }, 600);
      } else {
        setIsLoading(false);
        setErrorMessage(t('invalidCreds') || 'E-mail ou senha incorretos. Verifique suas credenciais.');
      }
    }, 450);
  };

  // 2. Handle Register
  const handleRegisterSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    clearFeedback();

    const cleanName = regName.trim();
    const cleanEmail = regEmail.trim().toLowerCase();
    const cleanPassword = regPassword.trim();
    const cleanConfirm = regConfirmPassword.trim();

    if (!cleanName || !cleanEmail || !cleanPassword || !cleanConfirm) {
      setErrorMessage(t('fillAll') || 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage('Por favor, informe um endereço de e-mail válido.');
      return;
    }

    if (cleanPassword.length < 6) {
      setErrorMessage(t('passLength') || 'A senha deve conter no mínimo 6 caracteres.');
      return;
    }

    if (cleanPassword !== cleanConfirm) {
      setErrorMessage(t('passwordMismatch') || 'As senhas não coincidem. Digite novamente.');
      return;
    }

    if (!acceptedTerms) {
      setErrorMessage(t('mustAcceptTerms') || 'Você deve aceitar os termos de uso para criar sua conta.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const users = cryptoStorage.getItem('helloMockUsers', {});
      if (users[cleanEmail]) {
        setIsLoading(false);
        setErrorMessage(t('emailExists') || 'Este e-mail já está cadastrado. Tente entrar na sua conta.');
        return;
      }

      const newUser = {
        id: 'user_' + Date.now(),
        name: cleanName,
        email: cleanEmail,
        password: cleanPassword,
        photo: `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(cleanName)}`,
        role: 'Membro',
        joinedDate: new Date().toISOString()
      };

      users[cleanEmail] = newUser;
      cryptoStorage.setItem('helloMockUsers', users);

      setSuccessMessage(t('accountCreated') || 'Conta criada com sucesso! Redirecionando...');
      setTimeout(() => {
        onLogin(newUser);
      }, 700);
    }, 500);
  };

  // 3. Handle Guest Login
  const handleGuestSubmit = () => {
    clearFeedback();
    setIsLoading(true);
    setSuccessMessage(t('guestSuccess') || 'Entrando como visitante...');

    setTimeout(() => {
      const guestUser = {
        id: 'guest_' + Date.now(),
        name: 'Visitante',
        email: '',
        photo: '',
        role: 'Visitante',
        isGuest: true
      };
      onLogin(guestUser);
    }, 400);
  };

  // 4. Handle Google Sign-In
  const handleGoogleSubmit = () => {
    clearFeedback();
    setIsLoading(true);
    setSuccessMessage(t('googleSuccess') || 'Conectando com o Google...');

    setTimeout(() => {
      const users = cryptoStorage.getItem('helloMockUsers', {});
      const googleEmail = 'google.user@gmail.com';
      let googleUser = users[googleEmail];

      if (!googleUser) {
        googleUser = {
          id: 'user_google_' + Date.now(),
          name: 'Usuário Google',
          email: googleEmail,
          photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          role: 'Conta Google',
          isGoogleAuth: true
        };
        users[googleEmail] = googleUser;
        cryptoStorage.setItem('helloMockUsers', users);
      }

      onLogin(googleUser);
    }, 600);
  };

  // 5. Handle Password Recovery
  const handleRecoverySubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    clearFeedback();

    const cleanEmail = recoveryEmail.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMessage('Por favor, informe seu e-mail cadastrado.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage('Por favor, informe um endereço de e-mail válido.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const users = cryptoStorage.getItem('helloMockUsers', {});
      const user = users[cleanEmail];

      if (user) {
        setRecoverySuccessMessage(
          `Instruções de recuperação foram enviadas para ${cleanEmail}. (Sua senha é: ${user.password})`
        );
      } else {
        setRecoverySuccessMessage(
          `Se o e-mail ${cleanEmail} estiver cadastrado no Hello, User, você receberá as instruções em instantes.`
        );
      }
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-[#070709] px-4 py-8 overflow-hidden select-none">
      {/* Subtle ambient lighting - minimal, not overwhelming */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-500/[0.04] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -top-24 right-10 w-96 h-96 bg-zinc-700/[0.03] blur-[100px] rounded-full pointer-events-none" />

      {/* Top Bar: Discreet Language Selector */}
      <div className="absolute top-5 right-5 z-20">
        <div className="relative">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            aria-label="Idioma do sistema"
            className="h-9 px-3.5 bg-zinc-900/80 hover:bg-zinc-800/90 text-zinc-300 hover:text-white border border-white/[0.08] hover:border-white/[0.16] rounded-xl outline-none cursor-pointer text-xs font-medium backdrop-blur-md transition-all appearance-none pr-7 shadow-sm"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} className="bg-[#121215] text-white" value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400 text-[10px]">
            ▼
          </div>
        </div>
      </div>

      {/* Main Authentication Card */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-[430px] p-6 sm:p-8 bg-[#0c0d10]/95 border border-white/[0.08] rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.85)] relative z-10 backdrop-blur-xl"
      >
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] mb-3 text-[11px] font-medium text-zinc-400">
            <Sparkles size={12} className="text-zinc-400" />
            <span>Portal Seguro</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            HELLO<span className="text-zinc-500 font-light">, USER</span>
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1 font-normal tracking-wide">
            "Seu espaço. Seus arquivos. Seu mundo."
          </p>
        </div>

        {/* Dynamic Status / Feedback Banners */}
        <AnimatePresence mode="wait">
          {errorMessage && (
            <motion.div
              key="error-box"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 text-red-300 text-xs leading-relaxed"
            >
              <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
              <div className="flex-1">{errorMessage}</div>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              key="success-box"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5 text-emerald-300 text-xs leading-relaxed"
            >
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
              <div className="flex-1">{successMessage}</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View Mode Switcher: Auth Tabs vs Password Recovery */}
        {viewMode === 'recovery' ? (
          /* ============================================================ */
          /* 3. RECUPERAÇÃO DE SENHA ("Esqueci minha senha")             */
          /* ============================================================ */
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <button
                type="button"
                onClick={() => {
                  setViewMode('auth');
                  clearFeedback();
                  setRecoverySuccessMessage('');
                }}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
                title="Voltar ao login"
              >
                <ArrowLeft size={16} />
              </button>
              <h2 className="text-sm font-semibold text-zinc-200">
                {t('recoveryTitle') || 'Recuperar Senha'}
              </h2>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed">
              {t('recoverySubtitle') || 'Digite seu e-mail cadastrado para enviarmos as instruções de redefinição de acesso.'}
            </p>

            {recoverySuccessMessage ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs leading-relaxed space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{recoverySuccessMessage}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('auth');
                    setActiveTab('login');
                    clearFeedback();
                    setRecoverySuccessMessage('');
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 text-xs font-semibold transition-all text-center"
                >
                  Voltar para Entrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleRecoverySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    {t('emailLabel') || 'E-mail'}
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="seuemail@gmail.com"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs sm:text-sm transition-all duration-150 active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  {isLoading ? 'Enviando instruções...' : (t('sendInstructions') || 'Enviar Instruções')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setViewMode('auth');
                    clearFeedback();
                  }}
                  className="w-full text-center text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  {t('backToLogin') || 'Voltar ao Login'}
                </button>
              </form>
            )}
          </motion.div>
        ) : (
          /* ============================================================ */
          /* 1 & 2. ABAS: [ 🔐 Entrar ]  [ ✨ Criar conta ]               */
          /* ============================================================ */
          <div>
            {/* Tab Navigation */}
            <div className="flex p-1 bg-zinc-900/70 border border-white/[0.06] rounded-xl mb-5">
              <button
                type="button"
                onClick={() => handleTabChange('login')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
                  activeTab === 'login'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white bg-transparent'
                }`}
              >
                <span>🔐</span>
                <span>{t('loginTab') || 'Entrar'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('register')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
                  activeTab === 'register'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white bg-transparent'
                }`}
              >
                <span>✨</span>
                <span>{t('registerTab') || 'Criar conta'}</span>
              </button>
            </div>

            {/* Tab 1: 🔐 Entrar */}
            {activeTab === 'login' && (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleLoginSubmit}
                className="space-y-4"
              >
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    {t('emailLabel') || 'E-mail'}
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="seuemail@gmail.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Password Field with Eye toggle */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-zinc-300">
                      {t('passwordLabel') || 'Senha'}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('recovery');
                        setRecoveryEmail(loginEmail);
                        clearFeedback();
                      }}
                      className="text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                    >
                      {t('forgotPassword') || 'Esqueci minha senha'}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      placeholder="Digite sua senha"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 p-1 rounded-md transition-colors"
                      title={showLoginPassword ? 'Ocultar senha' : 'Ver senha'}
                    >
                      {showLoginPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {/* Main Submit Button: Entrar */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs sm:text-sm transition-all duration-150 active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  {isLoading ? 'Entrando...' : (t('loginBtn') || 'Entrar')}
                </button>

                {/* Divider: ──── ou ──── */}
                <div className="flex items-center gap-3 py-1">
                  <div className="flex-1 h-[1px] bg-white/[0.08]" />
                  <span className="text-[11px] text-zinc-500 font-medium lowercase">
                    {t('orDivider') || 'ou'}
                  </span>
                  <div className="flex-1 h-[1px] bg-white/[0.08]" />
                </div>

                {/* Secondary Button: Continuar com Google */}
                <button
                  type="button"
                  onClick={handleGoogleSubmit}
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-850 text-zinc-200 border border-white/[0.08] hover:border-white/[0.16] text-xs sm:text-sm font-medium transition-all duration-150 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <GoogleIcon className="w-4 h-4" />
                  <span>{t('continueWithGoogle') || 'Continuar com Google'}</span>
                </button>

                {/* Guest Button: Entrar como visitante */}
                <button
                  type="button"
                  onClick={handleGuestSubmit}
                  disabled={isLoading}
                  className="w-full py-2 px-4 rounded-xl bg-transparent hover:bg-white/[0.04] text-zinc-400 hover:text-zinc-200 border border-transparent hover:border-white/[0.06] text-xs font-medium transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <User size={14} className="text-zinc-500" />
                  <span>{t('guestLogin') || 'Entrar como visitante'}</span>
                </button>
              </motion.form>
            )}

            {/* Tab 2: ✨ Criar conta */}
            {activeTab === 'register' && (
              <motion.form
                key="register-form"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleRegisterSubmit}
                className="space-y-3.5"
              >
                {/* Username */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    {t('nameLabel') || 'Nome de usuário'}
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="Como quer ser chamado?"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    {t('emailLabel') || 'E-mail'}
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="seuemail@gmail.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Password with Eye */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    {t('passwordLabel') || 'Senha'}
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      placeholder="Crie uma senha"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 p-1 rounded-md transition-colors"
                      title={showRegPassword ? 'Ocultar senha' : 'Ver senha'}
                    >
                      {showRegPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password with Eye */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    {t('confirmPasswordLabel') || 'Confirmar senha'}
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    <input
                      type={showRegConfirmPassword ? 'text' : 'password'}
                      required
                      placeholder="Digite novamente"
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 bg-zinc-900/60 border border-white/[0.08] focus:border-white/30 rounded-xl text-white placeholder:text-zinc-600 text-xs sm:text-sm outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 p-1 rounded-md transition-colors"
                      title={showRegConfirmPassword ? 'Ocultar senha' : 'Ver senha'}
                    >
                      {showRegConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {/* Terms of Use Checkbox */}
                <div className="flex items-center gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="terms-checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-white focus:ring-0 focus:ring-offset-0 cursor-pointer accent-white"
                  />
                  <label htmlFor="terms-checkbox" className="text-xs text-zinc-400 cursor-pointer leading-tight">
                    Aceito os{' '}
                    <button
                      type="button"
                      onClick={() => setShowTermsModal(true)}
                      className="text-zinc-200 underline hover:text-white transition-colors cursor-pointer"
                    >
                      termos de uso
                    </button>
                  </label>
                </div>

                {/* Submit Button: Criar conta */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs sm:text-sm transition-all duration-150 active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-sm mt-2"
                >
                  {isLoading ? 'Criando conta...' : (t('registerBtn') || 'Criar conta')}
                </button>

                {/* Switch back to Login */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => handleTabChange('login')}
                    className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Já tenho uma conta
                  </button>
                </div>
              </motion.form>
            )}
          </div>
        )}
      </motion.div>

      {/* Terms of Use Modal */}
      <AnimatePresence>
        {showTermsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1013] border border-white/[0.1] rounded-2xl p-6 max-w-md w-full shadow-2xl relative"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
                <div className="flex items-center gap-2 text-white font-semibold text-sm">
                  <ShieldCheck size={18} className="text-emerald-400" />
                  <span>Termos de Uso e Privacidade</span>
                </div>
                <button
                  onClick={() => setShowTermsModal(false)}
                  className="text-zinc-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 text-xs text-zinc-300 leading-relaxed max-h-[260px] overflow-y-auto pr-1">
                <p>
                  Bem-vindo ao <strong>Hello, User</strong>. Ao utilizar a plataforma, você concorda com os seguintes termos:
                </p>
                <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2 text-zinc-400">
                  <p>
                    🔒 <strong>Armazenamento Seguro:</strong> Todos os seus dados, notas e arquivos são gravados com criptografia local no seu próprio navegador.
                  </p>
                  <p>
                    🛡️ <strong>Privacidade Total:</strong> Nós não vendemos nem compartilhamos seus dados pessoais com terceiros.
                  </p>
                  <p>
                    ⚡ <strong>Soberania dos Dados:</strong> Você pode exportar ou excluir todos os seus dados a qualquer momento nas Configurações da plataforma.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.08] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setAcceptedTerms(true);
                    setShowTermsModal(false);
                  }}
                  className="py-2 px-4 rounded-xl bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Entendi e Aceito
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
