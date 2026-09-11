import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Star, 
  Pin, 
  Search, 
  Edit3, 
  Check, 
  Copy, 
  Calendar, 
  X,
  Sparkles,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppNote } from '../types';

interface NotesViewProps {
  notes: AppNote[];
  onSaveNote: (note: AppNote) => void;
  onMoveToTrash: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onTogglePin?: (id: number) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

const CATEGORIES = ['todas', 'pessoal', 'trabalho', 'ideias', 'estudos'];

export function NotesView({
  notes,
  onSaveNote,
  onMoveToTrash,
  onToggleFavorite,
  onTogglePin,
  showToast,
  t
}: NotesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [search, setSearch] = useState('');
  const [editingNote, setEditingNote] = useState<AppNote | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Modal form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('pessoal');
  const [pinned, setPinned] = useState(false);
  const [password, setPassword] = useState('');

  const activeNotes = notes.filter(n => !n.trash);

  const openNewNote = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
    setCategory('pessoal');
    setPinned(false);
    setPassword('');
    setIsModalOpen(true);
  };

  const openEditNote = (note: AppNote) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category || 'pessoal');
    setPinned(!!note.pinned);
    setPassword(note.password || '');
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }

    const noteToSave: AppNote = {
      id: editingNote ? editingNote.id : Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      pinned,
      password: password.trim() || undefined,
      favorite: editingNote ? editingNote.favorite : false,
      trash: false,
      date: editingNote ? editingNote.date : new Date().toLocaleDateString('pt-BR')
    };

    onSaveNote(noteToSave);
    showToast(t('noteSaved'), 'success');
    setIsModalOpen(false);
  };

  const filteredNotes = activeNotes
    .filter(n => {
      const matchesCat = selectedCategory === 'todas' || n.category === selectedCategory;
      const matchesSearch = 
        n.title.toLowerCase().includes(search.toLowerCase()) || 
        n.content.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <FileText className="text-emerald-400" size={28} />
            <span>{t('notesTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('notesSubtitle')}
          </p>
        </div>

        <button
          onClick={openNewNote}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={17} />
          <span>{t('newNote')}</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar nas notas..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-emerald-500/50"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap capitalize transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <FileText size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noNotes')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noNotesSub')}</p>
          <button
            onClick={openNewNote}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
          >
            {t('newNote')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className={`group rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border ${
                note.pinned ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-white/[0.08]'
              } hover:border-emerald-500/40 backdrop-blur-md p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    {note.pinned && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 flex items-center gap-1">
                        <Pin size={11} className="fill-current" /> Fixada
                      </span>
                    )}
                    {note.category && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.06] text-zinc-400 uppercase">
                        {note.category}
                      </span>
                    )}
                    {note.password && (
                      <span className="text-amber-400 p-1" title="Protegido por senha">
                        <Lock size={13} />
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleFavorite(note.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        note.favorite ? 'text-amber-400 hover:bg-amber-400/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                      }`}
                      title="Favorito"
                    >
                      <Star size={16} fill={note.favorite ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => openEditNote(note)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      title="Editar"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => onMoveToTrash(note.id)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      title="Mover para lixeira"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                  {note.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-5 whitespace-pre-wrap mb-4">
                  {note.content}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
                <span className="font-mono text-[11px]">{note.date}</span>
                <button
                  onClick={() => openEditNote(note)}
                  className="text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Abrir nota →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText size={18} className="text-emerald-400" />
                  <span>{editingNote ? 'Editar Nota' : t('newNote')}</span>
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('noteTitle')} *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Título da anotação..."
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">Categoria</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none"
                    >
                      {['pessoal', 'trabalho', 'ideias', 'estudos', 'geral'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">Senha (opcional)</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Senha para proteger"
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-zinc-400">{t('noteContent')} *</label>
                    <label className="flex items-center gap-1.5 text-xs text-zinc-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pinned}
                        onChange={(e) => setPinned(e.target.checked)}
                        className="rounded accent-emerald-500"
                      />
                      <span>Fixar no topo</span>
                    </label>
                  </div>
                  <textarea
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Escreva sua anotação aqui..."
                    required
                    className="w-full p-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-emerald-500 resize-none leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-sm font-semibold"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  >
                    {t('save')}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
