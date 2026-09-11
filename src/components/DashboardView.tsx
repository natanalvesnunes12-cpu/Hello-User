import React from 'react';
import { 
  Code2, 
  Folder, 
  FileText, 
  Rocket, 
  Lightbulb, 
  Wrench, 
  Star, 
  ArrowRight, 
  Clock, 
  Plus, 
  Sparkles,
  ExternalLink,
  FolderOpen
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AppCode, 
  AppFile, 
  AppNote, 
  AppProject, 
  AppIdea, 
  ViewState 
} from '../types';

interface DashboardViewProps {
  currentUser: any;
  onChangeView: (view: ViewState) => void;
  codes: AppCode[];
  files: AppFile[];
  notes: AppNote[];
  projects: AppProject[];
  ideas: AppIdea[];
  onOpenNewCode: () => void;
  onOpenNewNote: () => void;
  onOpenNewProject: () => void;
  onOpenUploadFile: () => void;
  t: (key: any) => string;
}

export function DashboardView({
  currentUser,
  onChangeView,
  codes,
  files,
  notes,
  projects,
  ideas,
  onOpenNewCode,
  onOpenNewNote,
  onOpenNewProject,
  onOpenUploadFile,
  t
}: DashboardViewProps) {
  const activeFiles = files.filter(f => !f.trash);
  const activeNotes = notes.filter(n => !n.trash);

  // Calculate statistics
  const stats = [
    { 
      label: t('totalCodes'), 
      count: codes.length, 
      icon: <Code2 size={20} className="text-indigo-400" />,
      color: 'from-indigo-500/20 to-indigo-600/5',
      borderColor: 'hover:border-indigo-500/40',
      view: 'codigos' as ViewState 
    },
    { 
      label: t('totalFiles'), 
      count: activeFiles.length, 
      icon: <Folder size={20} className="text-pink-400" />,
      color: 'from-pink-500/20 to-pink-600/5',
      borderColor: 'hover:border-pink-500/40',
      view: 'arquivos' as ViewState 
    },
    { 
      label: t('totalNotes'), 
      count: activeNotes.length, 
      icon: <FileText size={20} className="text-emerald-400" />,
      color: 'from-emerald-500/20 to-emerald-600/5',
      borderColor: 'hover:border-emerald-500/40',
      view: 'notas' as ViewState 
    },
    { 
      label: t('totalProjects'), 
      count: projects.length, 
      icon: <Rocket size={20} className="text-amber-400" />,
      color: 'from-amber-500/20 to-amber-600/5',
      borderColor: 'hover:border-amber-500/40',
      view: 'projetos' as ViewState 
    },
    { 
      label: t('totalIdeas'), 
      count: ideas.length, 
      icon: <Lightbulb size={20} className="text-yellow-400" />,
      color: 'from-yellow-500/20 to-yellow-600/5',
      borderColor: 'hover:border-yellow-500/40',
      view: 'ideias' as ViewState 
    },
  ];

  // Quick Access Cards
  const quickCards = [
    {
      id: 'codigos',
      title: t('codes'),
      desc: 'Editor de código & runner interativo',
      icon: <Code2 size={26} className="text-indigo-400" />,
      gradient: 'from-indigo-600/20 via-indigo-600/10 to-transparent',
      border: 'border-indigo-500/20 hover:border-indigo-500/50',
      count: codes.length
    },
    {
      id: 'arquivos',
      title: t('files'),
      desc: 'Repositório de documentos & mídias',
      icon: <Folder size={26} className="text-pink-400" />,
      gradient: 'from-pink-600/20 via-pink-600/10 to-transparent',
      border: 'border-pink-500/20 hover:border-pink-500/50',
      count: activeFiles.length
    },
    {
      id: 'notas',
      title: t('notes'),
      desc: 'Anotações rápidas & documentação',
      icon: <FileText size={26} className="text-emerald-400" />,
      gradient: 'from-emerald-600/20 via-emerald-600/10 to-transparent',
      border: 'border-emerald-500/20 hover:border-emerald-500/50',
      count: activeNotes.length
    },
    {
      id: 'projetos',
      title: t('projects'),
      desc: 'Quadro de status & roadmap',
      icon: <Rocket size={26} className="text-amber-400" />,
      gradient: 'from-amber-600/20 via-amber-600/10 to-transparent',
      border: 'border-amber-500/20 hover:border-amber-500/50',
      count: projects.length
    },
    {
      id: 'ideias',
      title: t('ideas'),
      desc: 'Cofre de ideias & insights rápidos',
      icon: <Lightbulb size={26} className="text-yellow-400" />,
      gradient: 'from-yellow-600/20 via-yellow-600/10 to-transparent',
      border: 'border-yellow-500/20 hover:border-yellow-500/50',
      count: ideas.length
    },
    {
      id: 'ferramentas',
      title: t('tools'),
      desc: 'Calculadora, formatador, conversor & mais',
      icon: <Wrench size={26} className="text-cyan-400" />,
      gradient: 'from-cyan-600/20 via-cyan-600/10 to-transparent',
      border: 'border-cyan-500/20 hover:border-cyan-500/50',
      count: 10
    },
  ];

  // Recent activity items synthesized from latest updates
  const recentActivities: { type: string; title: string; subtitle: string; date: string; view: ViewState }[] = [];
  
  if (codes[0]) {
    recentActivities.push({
      type: 'code',
      title: `Código: ${codes[0].name}`,
      subtitle: `${codes[0].language} • ${codes[0].description || 'Atualizado'}`,
      date: codes[0].date,
      view: 'codigos'
    });
  }
  if (notes[0]) {
    recentActivities.push({
      type: 'note',
      title: `Nota: ${notes[0].title}`,
      subtitle: notes[0].content.slice(0, 45) + '...',
      date: notes[0].date,
      view: 'notas'
    });
  }
  if (projects[0]) {
    recentActivities.push({
      type: 'project',
      title: `Projeto: ${projects[0].name}`,
      subtitle: `Status: ${projects[0].status}`,
      date: projects[0].date,
      view: 'projetos'
    });
  }
  if (activeFiles[0]) {
    recentActivities.push({
      type: 'file',
      title: `Arquivo: ${activeFiles[0].name}`,
      subtitle: `${(activeFiles[0].size / 1024).toFixed(1)} KB`,
      date: activeFiles[0].date,
      view: 'arquivos'
    });
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-10 border border-white/[0.08] bg-gradient-to-br from-zinc-900/90 via-[#0d0d12]/80 to-black/90 backdrop-blur-xl shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-semibold text-indigo-300 mb-4">
              <Sparkles size={13} />
              <span>{t('appName')} • Central Digital</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3">
              {currentUser?.name ? `Olá, ${currentUser.name.split(' ')[0]} 👋` : t('welcomeTitle')}
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              {t('welcomeSub')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenNewCode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all cursor-pointer"
            >
              <Plus size={16} />
              <span>{t('newCode')}</span>
            </button>
            <button
              onClick={onOpenNewNote}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-white text-sm font-semibold transition-all cursor-pointer"
            >
              <Plus size={16} />
              <span>{t('newNote')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Row */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span>{t('statistics')}</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {stats.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onChangeView(item.view)}
              className={`text-left p-4 rounded-2xl bg-gradient-to-br ${item.color} border border-white/[0.07] ${item.borderColor} transition-all duration-200 hover:-translate-y-1 hover:shadow-xl cursor-pointer group`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-xl bg-white/[0.06] border border-white/10 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <ArrowRight size={14} className="text-zinc-500 group-hover:text-white transition-colors" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {item.count}
              </div>
              <div className="text-xs text-zinc-400 font-medium mt-1 truncate">
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Access Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">
            {t('quickAccess')}
          </h2>
          <span className="text-xs text-zinc-500">Módulos centrais</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickCards.map((card) => (
            <button
              key={card.id}
              onClick={() => onChangeView(card.id as ViewState)}
              className={`relative overflow-hidden text-left p-5 rounded-2xl bg-gradient-to-br ${card.gradient} bg-zinc-900/40 backdrop-blur-md border ${card.border} transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl cursor-pointer group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-2xl bg-white/[0.06] border border-white/10 group-hover:scale-105 transition-transform">
                  {card.icon}
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/[0.06] text-zinc-300 border border-white/10">
                  {card.count}
                </span>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors mb-1">
                {card.title}
              </h3>
              <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                {card.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Two Column Section: Recent Activity & Quick Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900/50 border border-white/[0.08] backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock size={18} className="text-indigo-400" />
              <span>{t('recentActivity')}</span>
            </h3>
            <span className="text-xs text-zinc-500">Últimas modificações</span>
          </div>

          {recentActivities.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 text-sm">
              {t('noRecentActivity')}
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivities.map((act, idx) => (
                <button
                  key={idx}
                  onClick={() => onChangeView(act.view)}
                  className="w-full text-left p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-white/15 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    <div>
                      <div className="text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors">
                        {act.title}
                      </div>
                      <div className="text-xs text-zinc-400">
                        {act.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-zinc-500 font-mono">
                    {act.date}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mini Guide / Space Info */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-black/50 border border-indigo-500/20 backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm mb-3">
              <Sparkles size={18} />
              <span>Olá Visitante 2.0</span>
            </div>
            <h4 className="text-lg font-extrabold text-white mb-2">
              Seu Espaço Pessoal
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Todos os seus códigos, projetos, notas, links e arquivos são armazenados de maneira criptografada no seu dispositivo. Use a busca global a qualquer momento com <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-zinc-300">Ctrl+K</kbd>.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <button
              onClick={() => onChangeView('favoritos')}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-xs font-semibold text-zinc-200 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Star size={14} className="text-amber-400" />
                <span>Ver Meus Favoritos</span>
              </div>
              <ArrowRight size={14} />
            </button>
            <button
              onClick={() => onChangeView('ferramentas')}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-xs font-semibold text-zinc-200 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Wrench size={14} className="text-cyan-400" />
                <span>Abrir Laboratório</span>
              </div>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
