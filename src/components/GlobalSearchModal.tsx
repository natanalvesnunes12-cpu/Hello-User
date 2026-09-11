import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Code2, 
  FileText, 
  Folder, 
  Rocket, 
  Lightbulb, 
  Link2, 
  GraduationCap, 
  Gamepad2, 
  Wrench 
} from 'lucide-react';
import { AppCode, AppNote, AppFile, AppProject, AppIdea, AppLink, AppStudy, AppGame, ViewState } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewState) => void;
  data: {
    codes: AppCode[];
    notes: AppNote[];
    files: AppFile[];
    projects: AppProject[];
    ideas: AppIdea[];
    links: AppLink[];
    studies: AppStudy[];
    games: AppGame[];
  };
  t: (key: any) => string;
}

export function GlobalSearchModal({ isOpen, onClose, onNavigate, data, t }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredCodes = q ? data.codes.filter(c => c.name.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q) || c.language.toLowerCase().includes(q)) : [];
  const filteredNotes = q ? data.notes.filter(n => !n.trash && (n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q))) : [];
  const filteredFiles = q ? data.files.filter(f => !f.trash && f.name.toLowerCase().includes(q)) : [];
  const filteredProjects = q ? data.projects.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) : [];
  const filteredIdeas = q ? data.ideas.filter(i => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)) : [];
  const filteredLinks = q ? data.links.filter(l => l.name.toLowerCase().includes(q) || l.url.toLowerCase().includes(q) || l.description.toLowerCase().includes(q)) : [];
  const filteredStudies = q ? data.studies.filter(s => s.subject.toLowerCase().includes(q) || s.topic.toLowerCase().includes(q) || s.content.toLowerCase().includes(q)) : [];
  const filteredGames = q ? data.games.filter(g => g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q)) : [];

  const hasResults = 
    filteredCodes.length > 0 || 
    filteredNotes.length > 0 || 
    filteredFiles.length > 0 || 
    filteredProjects.length > 0 || 
    filteredIdeas.length > 0 || 
    filteredLinks.length > 0 || 
    filteredStudies.length > 0 || 
    filteredGames.length > 0;

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl bg-zinc-900/95 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <Search size={20} className="text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search')}
            className="w-full bg-transparent border-none outline-none text-white text-base placeholder:text-zinc-500 font-medium"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results Area */}
        <div className="overflow-y-auto p-4 space-y-4 flex-1 scrollbar-thin">
          {!q && (
            <div className="py-12 text-center text-zinc-500 text-sm">
              Digite uma palavra-chave para buscar em códigos, arquivos, notas, projetos, links e ideias.
            </div>
          )}

          {q && !hasResults && (
            <div className="py-12 text-center text-zinc-500 text-sm">
              Nenhum item encontrado para &ldquo;{query}&rdquo;.
            </div>
          )}

          {/* Códigos */}
          {filteredCodes.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">
                <Code2 size={14} /> Códigos ({filteredCodes.length})
              </div>
              <div className="space-y-1">
                {filteredCodes.map(code => (
                  <button
                    key={code.id}
                    onClick={() => { onNavigate('codigos'); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-200">{code.name}</div>
                      <div className="text-xs text-zinc-400">{code.description || code.language}</div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
                      {code.language}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Notas */}
          {filteredNotes.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                <FileText size={14} /> Notas ({filteredNotes.length})
              </div>
              <div className="space-y-1">
                {filteredNotes.map(note => (
                  <button
                    key={note.id}
                    onClick={() => { onNavigate('notas'); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                  >
                    <div className="text-sm font-semibold text-zinc-200">{note.title}</div>
                    <div className="text-xs text-zinc-400 line-clamp-1">{note.content}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projetos */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                <Rocket size={14} /> Projetos ({filteredProjects.length})
              </div>
              <div className="space-y-1">
                {filteredProjects.map(proj => (
                  <button
                    key={proj.id}
                    onClick={() => { onNavigate('projetos'); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-200">{proj.name}</div>
                      <div className="text-xs text-zinc-400">{proj.description}</div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                      {proj.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Arquivos */}
          {filteredFiles.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-pink-400 uppercase tracking-wider mb-2">
                <Folder size={14} /> Arquivos ({filteredFiles.length})
              </div>
              <div className="space-y-1">
                {filteredFiles.map(file => (
                  <button
                    key={file.id}
                    onClick={() => { onNavigate('arquivos'); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors flex items-center justify-between"
                  >
                    <div className="text-sm font-semibold text-zinc-200">{file.name}</div>
                    <span className="text-xs text-zinc-400 font-mono">
                      {(file.size / 1024).toFixed(1)} KB
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Ideias */}
          {filteredIdeas.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-yellow-400 uppercase tracking-wider mb-2">
                <Lightbulb size={14} /> Ideias ({filteredIdeas.length})
              </div>
              <div className="space-y-1">
                {filteredIdeas.map(idea => (
                  <button
                    key={idea.id}
                    onClick={() => { onNavigate('ideias'); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                  >
                    <div className="text-sm font-semibold text-zinc-200">{idea.title}</div>
                    <div className="text-xs text-zinc-400">{idea.description}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {filteredLinks.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                <Link2 size={14} /> Links ({filteredLinks.length})
              </div>
              <div className="space-y-1">
                {filteredLinks.map(link => (
                  <button
                    key={link.id}
                    onClick={() => { onNavigate('links'); onClose(); }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-200">{link.name}</div>
                      <div className="text-xs text-zinc-400 truncate max-w-sm">{link.url}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-black/40 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
          <div>Pressione <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-zinc-300">ESC</kbd> para fechar</div>
          <div>Navegação rápida da central</div>
        </div>
      </div>
    </div>
  );
}
