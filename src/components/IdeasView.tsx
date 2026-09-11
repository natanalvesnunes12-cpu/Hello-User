import React, { useState } from 'react';
import { 
  Lightbulb, 
  Plus, 
  Trash2, 
  Star, 
  Search, 
  X, 
  Edit3, 
  Sparkles,
  CheckCircle2,
  Calendar,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppIdea, IdeaPriority, IdeaStatus } from '../types';

interface IdeasViewProps {
  ideas: AppIdea[];
  onSaveIdea: (idea: AppIdea) => void;
  onDeleteIdea: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

const PRIORITIES: IdeaPriority[] = ['Alta', 'Média', 'Baixa'];
const STATUSES: IdeaStatus[] = ['Nova', 'Em análise', 'Aprovada', 'Arquivada'];
const CATEGORIES = ['Apps', 'Jogos', 'Negócios', 'Vídeos & Mídia', 'IA', 'Geral'];

export function IdeasView({
  ideas,
  onSaveIdea,
  onDeleteIdea,
  onToggleFavorite,
  showToast,
  t
}: IdeasViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState<AppIdea | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Apps');
  const [priority, setPriority] = useState<IdeaPriority>('Alta');
  const [status, setStatus] = useState<IdeaStatus>('Nova');

  const openNewModal = () => {
    setEditingIdea(null);
    setTitle('');
    setDescription('');
    setCategory('Apps');
    setPriority('Alta');
    setStatus('Nova');
    setIsModalOpen(true);
  };

  const openEditModal = (idea: AppIdea) => {
    setEditingIdea(idea);
    setTitle(idea.title);
    setDescription(idea.description);
    setCategory(idea.category);
    setPriority(idea.priority);
    setStatus(idea.status);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }

    const newIdea: AppIdea = {
      id: editingIdea ? editingIdea.id : 'idea_' + Date.now(),
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      priority,
      status,
      favorite: editingIdea ? editingIdea.favorite : false,
      date: editingIdea ? editingIdea.date : new Date().toISOString().split('T')[0]
    };

    onSaveIdea(newIdea);
    showToast(t('ideaSaved'), 'success');
    setIsModalOpen(false);
  };

  const filteredIdeas = ideas.filter(i => {
    const matchesCat = selectedCategory === 'all' || i.category === selectedCategory;
    const matchesPriority = selectedPriority === 'all' || i.priority === selectedPriority;
    const matchesSearch = 
      i.title.toLowerCase().includes(search.toLowerCase()) || 
      i.description.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesPriority && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Lightbulb className="text-yellow-400" size={28} />
            <span>{t('ideasTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('ideasSubtitle')}
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-600 hover:bg-yellow-500 text-black text-sm font-bold shadow-[0_0_20px_rgba(234,179,8,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={17} />
          <span>{t('newIdea')}</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar ideias por título, categoria ou descrição..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-yellow-500/50"
          />
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedPriority('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedPriority === 'all'
                ? 'bg-white text-black'
                : 'bg-white/[0.04] text-zinc-400 hover:text-white'
            }`}
          >
            Todas ({ideas.length})
          </button>
          {PRIORITIES.map(p => (
            <button
              key={p}
              onClick={() => setSelectedPriority(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedPriority === p
                  ? p === 'Alta' ? 'bg-red-500 text-white font-bold' : p === 'Média' ? 'bg-amber-500 text-black font-bold' : 'bg-blue-500 text-white font-bold'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredIdeas.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <Lightbulb size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noIdeas')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noIdeasSub')}</p>
          <button
            onClick={openNewModal}
            className="px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold"
          >
            {t('newIdea')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredIdeas.map((idea) => {
            const isHigh = idea.priority === 'Alta';
            const isMid = idea.priority === 'Média';

            return (
              <div
                key={idea.id}
                className="group rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-yellow-500/30 backdrop-blur-md p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/[0.07] text-zinc-300">
                        {idea.category}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                        isHigh ? 'bg-red-500/15 text-red-300 border-red-500/30' :
                        isMid ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' :
                        'bg-blue-500/15 text-blue-300 border-blue-500/30'
                      }`}>
                        {idea.priority}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onToggleFavorite(idea.id)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          idea.favorite ? 'text-amber-400 hover:bg-amber-400/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                        }`}
                        title="Favorito"
                      >
                        <Star size={16} fill={idea.favorite ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => openEditModal(idea)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => onDeleteIdea(idea.id)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-yellow-300 transition-colors mb-2">
                    {idea.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-4 mb-4">
                    {idea.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
                  <span className="text-[11px] font-mono">{idea.date}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white/5 text-zinc-300">
                    {idea.status}
                  </span>
                </div>
              </div>
            );
          })}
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
                  <Lightbulb size={18} className="text-yellow-400" />
                  <span>{editingIdea ? 'Editar Ideia' : t('newIdea')}</span>
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('ideaTitle')} *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: SaaS de Análise de Código"
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-yellow-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('ideaCategory')}</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-10 px-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs outline-none"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('ideaPriority')}</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as IdeaPriority)}
                      className="w-full h-10 px-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs outline-none"
                    >
                      {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('ideaStatus')}</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as IdeaStatus)}
                      className="w-full h-10 px-2.5 rounded-xl bg-zinc-800 border border-white/10 text-white text-xs outline-none"
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('ideaDesc')}</label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Detalhes, objetivos, público e diferenciais..."
                    className="w-full p-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-yellow-500 resize-none leading-relaxed"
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
                    className="px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black text-sm font-bold shadow-[0_0_15px_rgba(234,179,8,0.3)]"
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
