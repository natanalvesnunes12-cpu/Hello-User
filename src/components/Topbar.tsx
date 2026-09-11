import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Menu, 
  Plus, 
  Sun, 
  Moon, 
  LogOut, 
  User as UserIcon, 
  Code2, 
  FileText, 
  Rocket, 
  Link2, 
  Lightbulb, 
  Upload
} from 'lucide-react';
import { Language, LANGUAGES } from '../i18n';
import { ViewState } from '../types';

interface TopbarProps {
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentTheme: string;
  onToggleTheme: () => void;
  currentUser: any;
  onLogout: () => void;
  onChangeView: (view: ViewState) => void;
  onOpenNewCode: () => void;
  onOpenNewNote: () => void;
  onOpenNewProject: () => void;
  onOpenNewLink: () => void;
  onOpenNewIdea: () => void;
  onOpenUploadFile: () => void;
  t: (key: any) => string;
}

export function Topbar({
  onOpenMobileMenu,
  onOpenSearch,
  language,
  onLanguageChange,
  currentTheme,
  onToggleTheme,
  currentUser,
  onLogout,
  onChangeView,
  onOpenNewCode,
  onOpenNewNote,
  onOpenNewProject,
  onOpenNewLink,
  onOpenNewIdea,
  onOpenUploadFile,
  t
}: TopbarProps) {
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const quickAddRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (quickAddRef.current && !quickAddRef.current.contains(event.target as Node)) {
        setIsQuickAddOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-[#09090b]/80 dark:bg-[#070709]/80 backdrop-blur-xl border-b border-white/[0.07] px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Mobile Toggle & Global Search Trigger */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          title="Abrir Menu"
        >
          <Menu size={22} />
        </button>

        <button
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 transition-all text-sm group"
        >
          <div className="flex items-center gap-2.5">
            <Search size={16} className="text-zinc-500 group-hover:text-indigo-400 transition-colors" />
            <span className="hidden sm:inline">{t('search')}</span>
            <span className="sm:hidden">Pesquisar...</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-mono bg-white/[0.06] text-zinc-400 border border-white/10 rounded-md">
              Ctrl+K
            </kbd>
          </div>
        </button>
      </div>

      {/* Right: Quick Action, Theme, Language, Profile */}
      <div className="flex items-center gap-2.5">
        {/* Quick Create Dropdown */}
        <div className="relative" ref={quickAddRef}>
          <button
            onClick={() => setIsQuickAddOpen(!isQuickAddOpen)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all cursor-pointer"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">{t('newAction')}</span>
          </button>

          {isQuickAddOpen && (
            <div className="absolute right-0 mt-2 w-52 py-2 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <button
                onClick={() => { setIsQuickAddOpen(false); onOpenNewCode(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <Code2 size={16} className="text-indigo-400" />
                <span>{t('newCode')}</span>
              </button>
              <button
                onClick={() => { setIsQuickAddOpen(false); onOpenNewNote(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <FileText size={16} className="text-emerald-400" />
                <span>{t('newNote')}</span>
              </button>
              <button
                onClick={() => { setIsQuickAddOpen(false); onOpenNewProject(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <Rocket size={16} className="text-amber-400" />
                <span>{t('newProject')}</span>
              </button>
              <button
                onClick={() => { setIsQuickAddOpen(false); onOpenNewIdea(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <Lightbulb size={16} className="text-yellow-400" />
                <span>{t('newIdea')}</span>
              </button>
              <button
                onClick={() => { setIsQuickAddOpen(false); onOpenNewLink(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <Link2 size={16} className="text-cyan-400" />
                <span>{t('newLink')}</span>
              </button>
              <button
                onClick={() => { setIsQuickAddOpen(false); onOpenUploadFile(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <Upload size={16} className="text-pink-400" />
                <span>{t('addFile')}</span>
              </button>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-white transition-colors"
          title={currentTheme === 'light' ? 'Modo Escuro' : 'Modo Claro'}
        >
          {currentTheme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        {/* Language Selector */}
        <div className="relative">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="h-10 px-2.5 text-xs sm:text-sm text-zinc-300 bg-white/[0.04] border border-white/[0.08] rounded-xl outline-none hover:bg-white/[0.07] cursor-pointer transition-colors"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code} className="bg-zinc-900 text-white">
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        {/* User Profile Pill */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-200 transition-colors cursor-pointer"
          >
            {currentUser?.photo ? (
              <img src={currentUser.photo} alt="Avatar" className="w-6 h-6 rounded-full object-cover" />
            ) : (
              <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'V'}
              </div>
            )}
            <span className="text-xs sm:text-sm font-medium hidden sm:inline max-w-[90px] truncate">
              {currentUser?.name || t('guest')}
            </span>
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 py-2 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <button
                onClick={() => { setIsUserMenuOpen(false); onChangeView('perfil'); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] text-left transition-colors"
              >
                <UserIcon size={16} />
                <span>{t('profile')}</span>
              </button>
              <div className="my-1 border-t border-white/[0.08]" />
              <button
                onClick={() => { setIsUserMenuOpen(false); onLogout(); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 text-left transition-colors"
              >
                <LogOut size={16} />
                <span>{t('logout')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
