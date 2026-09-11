import React from 'react';
import { 
  Home, 
  Code2, 
  Folder, 
  FileText, 
  Rocket, 
  Gamepad2, 
  Image as ImageIcon, 
  Link2, 
  Wrench, 
  GraduationCap, 
  Lightbulb, 
  Star, 
  Trash2, 
  Settings, 
  User,
  X
} from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  t: (key: any) => string;
  currentUser: any;
  counts: {
    codes: number;
    files: number;
    notes: number;
    projects: number;
    games: number;
    gallery: number;
    links: number;
    studies: number;
    ideas: number;
    favorites: number;
    trash: number;
  };
}

export function Sidebar({ 
  currentView, 
  onChangeView, 
  isOpenMobile, 
  onCloseMobile, 
  t, 
  currentUser,
  counts 
}: SidebarProps) {
  const mainNavItems: { id: ViewState; icon: React.ReactNode; label: string; count?: number }[] = [
    { id: 'inicio', icon: <Home size={18} />, label: t('home') },
    { id: 'codigos', icon: <Code2 size={18} />, label: t('codes'), count: counts.codes },
    { id: 'arquivos', icon: <Folder size={18} />, label: t('files'), count: counts.files },
    { id: 'notas', icon: <FileText size={18} />, label: t('notes'), count: counts.notes },
    { id: 'projetos', icon: <Rocket size={18} />, label: t('projects'), count: counts.projects },
    { id: 'jogos', icon: <Gamepad2 size={18} />, label: t('games'), count: counts.games },
    { id: 'galeria', icon: <ImageIcon size={18} />, label: t('gallery'), count: counts.gallery },
    { id: 'links', icon: <Link2 size={18} />, label: t('links'), count: counts.links },
    { id: 'ferramentas', icon: <Wrench size={18} />, label: t('tools') },
    { id: 'estudos', icon: <GraduationCap size={18} />, label: t('studies'), count: counts.studies },
    { id: 'ideias', icon: <Lightbulb size={18} />, label: t('ideas'), count: counts.ideas },
    { id: 'favoritos', icon: <Star size={18} />, label: t('favorites'), count: counts.favorites },
    { id: 'lixeira', icon: <Trash2 size={18} />, label: t('trash'), count: counts.trash },
  ];

  const handleNavClick = (view: ViewState) => {
    onChangeView(view);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside 
        className={`fixed top-0 left-0 h-screen w-[260px] bg-[#09090b]/95 dark:bg-[#070709]/95 backdrop-blur-2xl border-r border-white/[0.08] flex flex-col z-50 transition-transform duration-300 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-[72px] px-6 flex items-center justify-between border-b border-white/[0.07]">
          <button 
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center text-white font-black text-lg shadow-[0_0_20px_rgba(108,92,231,0.4)] group-hover:scale-105 transition-transform">
              🌐
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-tight text-white flex items-center gap-1.5">
                Olá Visitante
              </div>
              <div className="text-[11px] text-zinc-400 font-medium">
                Central Digital
              </div>
            </div>
          </button>
          
          <button 
            onClick={onCloseMobile}
            className="lg:hidden text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation list with smooth scroll */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 select-none scrollbar-thin">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-wider uppercase text-zinc-500">
            Navegação Principal
          </div>

          {mainNavItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/20 text-white border border-indigo-500/40 shadow-[0_0_15px_rgba(99,102,241,0.25)] font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`${isActive ? 'text-indigo-400' : 'text-zinc-400'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                    isActive 
                      ? 'bg-indigo-500 text-white' 
                      : 'bg-white/[0.07] text-zinc-400'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer Area: User & Settings */}
        <div className="p-3 border-t border-white/[0.07] space-y-1 bg-black/20">
          <button
            onClick={() => handleNavClick('perfil')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
              currentView === 'perfil'
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            {currentUser?.photo ? (
              <img src={currentUser.photo} alt="Avatar" className="w-5 h-5 rounded-full object-cover" />
            ) : (
              <User size={18} className="text-zinc-400" />
            )}
            <span className="truncate flex-1 text-left">{currentUser?.name || t('profile')}</span>
          </button>

          <button
            onClick={() => handleNavClick('configuracoes')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
              currentView === 'configuracoes'
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            <Settings size={18} className="text-zinc-400" />
            <span className="truncate flex-1 text-left">{t('settings')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
