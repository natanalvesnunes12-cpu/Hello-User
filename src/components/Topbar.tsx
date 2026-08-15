import React from 'react';
import { Search, User, LogOut } from 'lucide-react';
import { Language, LANGUAGES } from '../i18n';

interface TopbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: (key: any) => string;
  user: any;
  onLogout: () => void;
}

export function Topbar({ searchQuery, onSearchChange, language, onLanguageChange, t, user, onLogout }: TopbarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-[15px] mb-[42px]">
      <div className="relative flex-1 sm:max-w-[650px]">
        <Search className="absolute left-[18px] top-1/2 -translate-y-1/2 text-[#666]" size={16} />
        <input
          type="text"
          placeholder={t('search')}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full h-[46px] pl-[42px] pr-[18px] text-white bg-white/[0.035] border border-white/[0.09] rounded-[13px] outline-none text-[14px] transition-all duration-250 placeholder:text-[#666] focus:border-white/[0.25] focus:bg-white/[0.055] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.025)]"
        />
      </div>
      <div className="flex items-center gap-[15px]">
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
        <button 
          onClick={onLogout}
          title={t('logout')}
          className="flex items-center gap-[8px] px-[15px] py-[11px] rounded-[30px] bg-white/[0.045] border border-[var(--border)] text-[#ddd] text-[14px] whitespace-nowrap cursor-pointer hover:bg-white/[0.08] transition-colors"
        >
          {user?.photo ? (
            <img src={user.photo} alt={user.name} className="w-[18px] h-[18px] rounded-full object-cover" />
          ) : (
            <User size={16} />
          )}
          <span>{user?.name || t('user')}</span>
          <LogOut size={14} className="ml-1 text-[#aaa] hover:text-white" />
        </button>
      </div>
    </div>
  );
}
