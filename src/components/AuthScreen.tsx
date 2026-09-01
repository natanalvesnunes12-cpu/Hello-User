import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Language, LANGUAGES } from '../i18n';
import { Github, User } from 'lucide-react';
import { cryptoStorage } from '../utils/cryptoStorage';

interface AuthScreenProps {
  onLogin: (user: any) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: (key: any) => string;
}

export function AuthScreen({ onLogin, language, onLanguageChange, t }: AuthScreenProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [profilePreview, setProfilePreview] = useState('https://placehold.co/200x200/111/fff?text=User');
  
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin is from AI Studio preview or localhost
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data.user) {
        onLogin(event.data.user);
      } else if (event.data?.type === 'OAUTH_AUTH_ERROR') {
        setMessage('Erro ao fazer login com GitHub.');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onLogin]);

  const handleGithubLogin = async () => {
    try {
      const redirectUri = `${window.location.origin}/auth/callback`;
      const response = await fetch(`/api/auth/url?redirectUri=${encodeURIComponent(redirectUri)}`);
      if (!response.ok) {
        throw new Error('Failed to get auth URL');
      }
      const { url } = await response.json();

      const authWindow = window.open(
        url,
        'oauth_popup',
        'width=600,height=700'
      );

      if (!authWindow) {
        alert('Por favor, permita popups para este site para conectar sua conta.');
      }
    } catch (error) {
      console.error('OAuth error:', error);
      setMessage('Erro de conexão com servidor OAuth.');
    }
  };

  const handleGuestLogin = () => {
    onLogin({
      id: 'guest_' + Date.now(),
      name: 'Visitante',
      email: '',
      photo: '',
      isGuest: true
    });
  };

  const handleLogin = () => {
    if (!email || !password) {
      setMessage(t('fillAll'));
      return;
    }
    const users = cryptoStorage.getItem('helloMockUsers', {});
    if (users[email] && users[email].password === password) {
      setMessage('');
      onLogin(users[email]);
    } else {
      setMessage(t('invalidCreds'));
    }
  };

  const handleRegister = () => {
    if (!regName || !regEmail || !regPassword) {
      setMessage(t('fillAll'));
      return;
    }
    if (regPassword.length < 6) {
      setMessage(t('passLength'));
      return;
    }
    const users = cryptoStorage.getItem('helloMockUsers', {});
    
    if (users[regEmail]) {
      setMessage(t('emailExists'));
      return;
    }

    const newUser = {
      id: 'user_' + Date.now(),
      name: regName,
      email: regEmail,
      password: regPassword,
      photo: profilePreview
    };
    users[regEmail] = newUser;
    cryptoStorage.setItem('helloMockUsers', users);
    setMessage(t('accountCreated'));
    
    setTimeout(() => {
      onLogin(newUser);
    }, 800);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) setProfilePreview(reader.result.toString());
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      <div className="absolute top-[20px] right-[20px]">
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          className="h-[46px] px-[13px] text-white bg-[#101010] border border-[var(--border)] rounded-[12px] hover:border-[var(--border-hover)] outline-none cursor-pointer text-[14px] transition-colors"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} className="bg-[#111] text-white" value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[420px] p-[35px] bg-gradient-to-br from-white/[0.08] to-white/[0.025] border border-white/[0.12] rounded-[25px] backdrop-blur-[20px] shadow-[0_30px_100px_rgba(0,0,0,0.7)] mx-4"
      >
        <div className="text-center text-[30px] font-[800] mb-[8px] text-white">
          Hello<span className="text-[#777]">, User</span>
        </div>
        <div className="text-center text-[#777] text-[13px] mb-[30px]">
          {t('subtitle')}
        </div>

        <div className="flex gap-[5px] p-[5px] bg-[#00000055] rounded-[12px] mb-[25px]">
          <button
            onClick={() => { setActiveTab('login'); setMessage(''); }}
            className={`flex-1 p-[11px] border-none rounded-[9px] cursor-pointer transition-all duration-200 ${activeTab === 'login' ? 'bg-white text-black font-bold' : 'bg-transparent text-[#777]'}`}
          >
            {t('loginTab')}
          </button>
          <button
            onClick={() => { setActiveTab('register'); setMessage(''); }}
            className={`flex-1 p-[11px] border-none rounded-[9px] cursor-pointer transition-all duration-200 ${activeTab === 'register' ? 'bg-white text-black font-bold' : 'bg-transparent text-[#777]'}`}
          >
            {t('registerTab')}
          </button>
        </div>

        <div className="min-h-[18px] mb-[12px] text-center text-[#aaa] text-[13px]">
          {message}
        </div>

        {activeTab === 'login' ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <label className="block mb-[7px] text-[#aaa] text-[13px]">
              {t('emailLabel')}
            </label>
            <input
              type="email"
              placeholder={t('emailPlaceholder')}
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="w-full p-[14px] mb-[15px] bg-white/[0.08] border border-white/[0.1] rounded-[12px] text-white outline-none transition-colors focus:border-white/[0.35]"
            />

            <label className="block mb-[7px] text-[#aaa] text-[13px]">
              {t('passwordLabel')}
            </label>
            <input
              type="password"
              placeholder={t('passwordPlaceholder')}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="w-full p-[14px] mb-[15px] bg-white/[0.08] border border-white/[0.1] rounded-[12px] text-white outline-none transition-colors focus:border-white/[0.35]"
            />

            <button
              onClick={handleLogin}
              className="w-full p-[14px] border-none rounded-[12px] bg-white text-black font-bold cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_10px_30px_rgba(255,255,255,0.12)] mb-[15px]"
            >
              {t('loginBtn')}
            </button>

            <div className="flex items-center gap-[10px] mb-[15px]">
              <div className="flex-1 h-[1px] bg-white/[0.1]"></div>
              <span className="text-[#777] text-[12px]">ou conecte com</span>
              <div className="flex-1 h-[1px] bg-white/[0.1]"></div>
            </div>

            <button
              onClick={handleGithubLogin}
              className="w-full p-[14px] border border-white/[0.1] rounded-[12px] bg-[#24292e] text-white font-bold cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:bg-[#2f363d] flex items-center justify-center gap-2 mb-[15px]"
            >
              <Github size={20} />
              GitHub
            </button>

            <button
              onClick={handleGuestLogin}
              className="w-full p-[14px] border border-white/[0.1] rounded-[12px] bg-transparent text-white font-bold cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:bg-white/[0.05] flex items-center justify-center gap-2"
            >
              <User size={20} />
              Entrar como Visitante
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex flex-col items-center mb-[20px]">
              <img
                src={profilePreview}
                className="w-[95px] h-[95px] rounded-full object-cover border-2 border-white/[0.2] bg-[#111] mb-[10px]"
                alt="Profile Preview"
              />
              <label htmlFor="profileImage" className="cursor-pointer text-[#aaa] hover:text-white transition-colors text-[13px]">
                {t('choosePhoto')}
              </label>
              <input
                id="profileImage"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <label className="block mb-[7px] text-[#aaa] text-[13px]">
              {t('nameLabel')}
            </label>
            <input
              type="text"
              placeholder={t('namePlaceholder')}
              value={regName}
              onChange={e => setRegName(e.target.value)}
              className="w-full p-[14px] mb-[15px] bg-white/[0.08] border border-white/[0.1] rounded-[12px] text-white outline-none transition-colors focus:border-white/[0.35]"
            />

            <label className="block mb-[7px] text-[#aaa] text-[13px]">
              {t('emailLabel')}
            </label>
            <input
              type="email"
              placeholder={t('emailPlaceholder')}
              value={regEmail}
              onChange={e => setRegEmail(e.target.value)}
              className="w-full p-[14px] mb-[15px] bg-white/[0.08] border border-white/[0.1] rounded-[12px] text-white outline-none transition-colors focus:border-white/[0.35]"
            />

            <label className="block mb-[7px] text-[#aaa] text-[13px]">
              {t('passwordLabel')}
            </label>
            <input
              type="password"
              placeholder={t('registerPasswordPlaceholder')}
              value={regPassword}
              onChange={e => setRegPassword(e.target.value)}
              className="w-full p-[14px] mb-[15px] bg-white/[0.08] border border-white/[0.1] rounded-[12px] text-white outline-none transition-colors focus:border-white/[0.35]"
            />

            <button
              onClick={handleRegister}
              className="w-full p-[14px] border-none rounded-[12px] bg-white text-black font-bold cursor-pointer transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_10px_30px_rgba(255,255,255,0.12)]"
            >
              {t('registerBtn')}
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
