import React, { useState } from 'react';
import { 
  Star, 
  Code2, 
  Folder, 
  FileText, 
  Rocket, 
  Gamepad2, 
  Image as ImageIcon, 
  Link2, 
  GraduationCap, 
  Lightbulb, 
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { 
  AppCode, 
  AppFile, 
  AppNote, 
  AppProject, 
  AppGame, 
  AppGalleryItem, 
  AppLink, 
  AppStudy, 
  AppIdea, 
  ViewState 
} from '../types';

interface FavoritesViewProps {
  codes: AppCode[];
  files: AppFile[];
  notes: AppNote[];
  projects: AppProject[];
  games: AppGame[];
  gallery: AppGalleryItem[];
  links: AppLink[];
  studies: AppStudy[];
  ideas: AppIdea[];
  onChangeView: (view: ViewState) => void;
  onToggleCodeFavorite: (id: string) => void;
  onToggleFileFavorite: (id: number) => void;
  onToggleNoteFavorite: (id: number) => void;
  onToggleProjectFavorite: (id: string) => void;
  onToggleLinkFavorite: (id: string) => void;
  onToggleIdeaFavorite: (id: string) => void;
  t: (key: any) => string;
}

export function FavoritesView({
  codes,
  files,
  notes,
  projects,
  games,
  gallery,
  links,
  studies,
  ideas,
  onChangeView,
  onToggleCodeFavorite,
  onToggleFileFavorite,
  onToggleNoteFavorite,
  onToggleProjectFavorite,
  onToggleLinkFavorite,
  onToggleIdeaFavorite,
  t
}: FavoritesViewProps) {
  const [filterType, setFilterType] = useState<string>('all');

  const favCodes = codes.filter(c => c.favorite);
  const favFiles = files.filter(f => !f.trash && f.favorite);
  const favNotes = notes.filter(n => !n.trash && n.favorite);
  const favProjects = projects.filter(p => p.favorite);
  const favGames = games.filter(g => g.favorite);
  const favGallery = gallery.filter(g => g.favorite);
  const favLinks = links.filter(l => l.favorite);
  const favStudies = studies.filter(s => s.favorite);
  const favIdeas = ideas.filter(i => i.favorite);

  const totalFavorites = 
    favCodes.length + 
    favFiles.length + 
    favNotes.length + 
    favProjects.length + 
    favGames.length + 
    favGallery.length + 
    favLinks.length + 
    favStudies.length + 
    favIdeas.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <Star className="text-amber-400" size={28} fill="currentColor" />
          <span>{t('favoritesTitle')}</span>
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          {t('favoritesSubtitle')}
        </p>
      </div>

      {/* Type filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'all', label: `Todos (${totalFavorites})` },
          { id: 'codes', label: `Códigos (${favCodes.length})` },
          { id: 'projects', label: `Projetos (${favProjects.length})` },
          { id: 'notes', label: `Notas (${favNotes.length})` },
          { id: 'links', label: `Links (${favLinks.length})` },
          { id: 'files', label: `Arquivos (${favFiles.length})` },
          { id: 'ideas', label: `Ideias (${favIdeas.length})` },
          { id: 'gallery', label: `Galeria (${favGallery.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              filterType === tab.id
                ? 'bg-amber-500 text-black font-bold shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                : 'bg-white/[0.04] text-zinc-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {totalFavorites === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <Star size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noFavorites')}</h3>
          <p className="text-xs text-zinc-400">{t('noFavoritesSub')}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Fav Codes */}
          {(filterType === 'all' || filterType === 'codes') && favCodes.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Code2 size={16} /> Códigos ({favCodes.length})</span>
                <button onClick={() => onChangeView('codigos')} className="hover:underline flex items-center gap-1">
                  Ver todos <ArrowRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {favCodes.map(code => (
                  <div key={code.id} className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{code.name}</div>
                      <div className="text-xs text-zinc-400">{code.language}</div>
                    </div>
                    <button
                      onClick={() => onToggleCodeFavorite(code.id)}
                      className="p-1.5 text-amber-400 hover:bg-amber-400/10 rounded-lg"
                    >
                      <Star size={16} fill="currentColor" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fav Projects */}
          {(filterType === 'all' || filterType === 'projects') && favProjects.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-amber-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Rocket size={16} /> Projetos ({favProjects.length})</span>
                <button onClick={() => onChangeView('projetos')} className="hover:underline flex items-center gap-1">
                  Ver todos <ArrowRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {favProjects.map(proj => (
                  <div key={proj.id} className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{proj.name}</div>
                      <div className="text-xs text-zinc-400">{proj.status}</div>
                    </div>
                    <button
                      onClick={() => onToggleProjectFavorite(proj.id)}
                      className="p-1.5 text-amber-400 hover:bg-amber-400/10 rounded-lg"
                    >
                      <Star size={16} fill="currentColor" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fav Links */}
          {(filterType === 'all' || filterType === 'links') && favLinks.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Link2 size={16} /> Links ({favLinks.length})</span>
                <button onClick={() => onChangeView('links')} className="hover:underline flex items-center gap-1">
                  Ver todos <ArrowRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {favLinks.map(link => (
                  <div key={link.id} className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
                    <div className="truncate mr-2">
                      <div className="text-sm font-bold text-white truncate">{link.name}</div>
                      <div className="text-xs text-zinc-400 truncate">{link.url}</div>
                    </div>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-cyan-400 hover:bg-cyan-400/10 rounded-lg shrink-0"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fav Notes */}
          {(filterType === 'all' || filterType === 'notes') && favNotes.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><FileText size={16} /> Notas ({favNotes.length})</span>
                <button onClick={() => onChangeView('notas')} className="hover:underline flex items-center gap-1">
                  Ver todas <ArrowRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {favNotes.map(note => (
                  <div key={note.id} className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{note.title}</div>
                      <div className="text-xs text-zinc-400 line-clamp-1">{note.content}</div>
                    </div>
                    <button
                      onClick={() => onToggleNoteFavorite(note.id)}
                      className="p-1.5 text-amber-400 hover:bg-amber-400/10 rounded-lg"
                    >
                      <Star size={16} fill="currentColor" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
