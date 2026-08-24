import React from 'react';
import { Home, Folder, FileEdit, Star, Trash2, Settings } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  onOpenNoteModal: () => void;
  t: (key: any) => string;
  currentUser: any;
}

export function Sidebar({ currentView, onChangeView, onOpenNoteModal, t, currentUser }: SidebarProps) {
  const navItems: { id: ViewState; icon: React.ReactNode; label: string }[] = [
    { id: 'inicio', icon: <Home size={20} />, label: t('home') },
    { id: 'arquivos', icon: <Folder size={20} />, label: t('files') },
    { id: 'favoritos', icon: <Star size={20} />, label: t('favorites') },
    { id: 'lixeira', icon: <Trash2 size={20} />, label: t('trash') },
  ];

  return (
    <aside className="fixed left-0 top-0 w-[70px] md:w-[250px] h-screen bg-black/40 bg-gradient-to-b from-white/[0.045] to-white/[0.01] backdrop-blur-[25px] border-r border-[var(--border)] py-[28px] px-[8px] md:px-[16px] flex flex-col z-10 transition-all">
      <div className="text-[25px] font-[800] tracking-[-1px] mb-[35px] text-center md:text-left truncate px-[12px] text-white">
        <span className="hidden md:inline">Olá</span>
        <span className="text-[#777] font-normal hidden md:inline">, {currentUser?.name?.split(' ')[0] || 'User'}</span>
        <span className="md:hidden">O</span>
      </div>

      <nav className="flex flex-col gap-[5px] flex-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`w-full flex items-center justify-center md:justify-start gap-[12px] px-[15px] py-[13px] rounded-[12px] cursor-pointer text-[14px] transition-all duration-200 border ${
              currentView === item.id 
                ? 'bg-gradient-to-r from-white/[0.12] to-white/[0.035] text-white border-white/[0.1] shadow-[inset_2px_0_0_white]' 
                : 'bg-transparent text-[#858585] border-transparent hover:bg-gradient-to-r hover:from-[#4834d4]/30 hover:to-[#6c5ce7]/30 hover:text-white hover:border-[#6c5ce7]/30 hover:shadow-[0_0_12px_rgba(108,92,231,0.2)] hover:translate-x-[2px]'
            }`}
          >
            {item.icon}
            <span className="hidden md:block font-normal">{item.label}</span>
          </button>
        ))}

        <button
          onClick={onOpenNoteModal}
          className="w-full flex items-center justify-center md:justify-start gap-[12px] px-[15px] py-[13px] rounded-[12px] cursor-pointer text-[14px] transition-all duration-200 border bg-transparent text-[#858585] border-transparent hover:bg-gradient-to-r hover:from-[#4834d4]/30 hover:to-[#6c5ce7]/30 hover:text-white hover:border-[#6c5ce7]/30 hover:shadow-[0_0_12px_rgba(108,92,231,0.2)] hover:translate-x-[2px] mt-[5px]"
        >
          <FileEdit size={20} />
          <span className="hidden md:block font-normal">{t('newNote')}</span>
        </button>
      </nav>

      <div className="mt-auto">
        {!currentUser?.isGuest ? (
          <button
            onClick={() => onChangeView('configuracoes')}
            className={`w-full flex items-center justify-center md:justify-start gap-[12px] px-[15px] py-[13px] rounded-[12px] cursor-pointer text-[14px] transition-all duration-200 border ${
              currentView === 'configuracoes'
                ? 'bg-gradient-to-r from-white/[0.12] to-white/[0.035] text-white border-white/[0.1] shadow-[inset_2px_0_0_white]' 
                : 'bg-transparent text-[#858585] border-transparent hover:bg-gradient-to-r hover:from-[#4834d4]/30 hover:to-[#6c5ce7]/30 hover:text-white hover:border-[#6c5ce7]/30 hover:shadow-[0_0_12px_rgba(108,92,231,0.2)] hover:translate-x-[2px]'
            }`}
          >
            <Settings size={20} />
            <span className="hidden md:block font-normal">Configurações</span>
          </button>
        ) : (
          <button
            onClick={() => alert('Visitantes não têm acesso às configurações. Crie uma conta ou faça login.')}
            className="w-full flex items-center justify-center md:justify-start gap-[12px] px-[15px] py-[13px] rounded-[12px] cursor-pointer text-[14px] transition-all duration-200 border bg-transparent text-[#858585] border-transparent opacity-40 hover:opacity-60"
          >
            <Settings size={20} />
            <span className="hidden md:block font-normal text-xs">Configurações (Bloqueado)</span>
          </button>
        )}
      </div>
    </aside>
  );
}
