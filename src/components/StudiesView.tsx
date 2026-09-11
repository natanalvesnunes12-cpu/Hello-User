import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Trash2, 
  Star, 
  Search, 
  X, 
  Edit3, 
  BookOpen, 
  CheckCircle2, 
  Calendar 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppStudy, StudyType } from '../types';

interface StudiesViewProps {
  studies: AppStudy[];
  onSaveStudy: (study: AppStudy) => void;
  onDeleteStudy: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

const TYPES: StudyType[] = ['Matéria', 'Resumo', 'Anotação', 'Exercício'];

export function StudiesView({
  studies,
  onSaveStudy,
  onDeleteStudy,
  onToggleFavorite,
  showToast,
  t
}: StudiesViewProps) {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudy, setEditingStudy] = useState<AppStudy | null>(null);

  // Form states
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [type, setType] = useState<StudyType>('Resumo');
  const [content, setContent] = useState('');

  const openNewModal = () => {
    setEditingStudy(null);
    setSubject('');
    setTopic('');
    setType('Resumo');
    setContent('');
    setIsModalOpen(true);
  };

  const openEditModal = (s: AppStudy) => {
    setEditingStudy(s);
    setSubject(s.subject);
    setTopic(s.topic);
    setType(s.type);
    setContent(s.content);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !topic.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }

    const newStudy: AppStudy = {
      id: editingStudy ? editingStudy.id : 'study_' + Date.now(),
      subject: subject.trim(),
      topic: topic.trim(),
      type,
      content: content.trim(),
      favorite: editingStudy ? editingStudy.favorite : false,
      date: editingStudy ? editingStudy.date : new Date().toISOString().split('T')[0]
    };

    onSaveStudy(newStudy);
    showToast(t('studySaved'), 'success');
    setIsModalOpen(false);
  };

  const filteredStudies = studies.filter(s => {
    const matchesType = selectedType === 'all' || s.type === selectedType;
    const matchesSearch = 
      s.subject.toLowerCase().includes(search.toLowerCase()) || 
      s.topic.toLowerCase().includes(search.toLowerCase()) ||
      s.content.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <GraduationCap className="text-blue-400" size={28} />
            <span>{t('studiesTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('studiesSubtitle')}
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={17} />
          <span>{t('newStudy')}</span>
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
            placeholder="Pesquisar por matéria, tópico ou anotação..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-blue-500/50"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedType('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedType === 'all'
                ? 'bg-white text-black'
                : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
            }`}
          >
            Todos ({studies.length})
          </button>
          {TYPES.map(t => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedType === t
                  ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.3)]'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Studies Grid */}
      {filteredStudies.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <GraduationCap size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noStudies')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noStudiesSub')}</p>
          <button
            onClick={openNewModal}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
          >
            {t('newStudy')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className="group rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-blue-500/30 backdrop-blur-md p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-300 border border-blue-500/20">
                    {study.type}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleFavorite(study.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        study.favorite ? 'text-amber-400 hover:bg-amber-400/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                      }`}
                      title="Favorito"
                    >
                      <Star size={16} fill={study.favorite ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => openEditModal(study)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      title="Editar"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => onDeleteStudy(study.id)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1">
                  {study.subject}
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                  {study.topic}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-4 whitespace-pre-wrap mb-4">
                  {study.content}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
                <span className="font-mono text-[11px]">{study.date}</span>
                <button
                  onClick={() => openEditModal(study)}
                  className="text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Abrir anotação →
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
                  <GraduationCap size={18} className="text-blue-400" />
                  <span>{editingStudy ? 'Editar Estudo' : t('newStudy')}</span>
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('studySubject')} *</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex: Algoritmos"
                      required
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('studyType')}</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as StudyType)}
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none"
                    >
                      {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('studyTopic')} *</label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Ex: Teoria de Grafos e Árvores"
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('studyContent')}</label>
                  <textarea
                    rows={6}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Escreva seus resumos, conceitos-chave, perguntas e respostas..."
                    className="w-full p-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-blue-500 resize-none leading-relaxed"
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
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-[0_0_15px_rgba(59,130,246,0.3)]"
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
