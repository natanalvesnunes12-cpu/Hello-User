import React, { useState } from 'react';
import { 
  Rocket, 
  Plus, 
  ExternalLink, 
  Trash2, 
  Star, 
  Edit3, 
  Search, 
  Calendar, 
  Tag, 
  X, 
  CheckCircle2, 
  Clock, 
  PauseCircle, 
  Lightbulb, 
  Sparkles 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProject, ProjectStatus } from '../types';

interface ProjectsViewProps {
  projects: AppProject[];
  onSaveProject: (project: AppProject) => void;
  onDeleteProject: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

const STATUS_CONFIG: Record<ProjectStatus, { label: string; color: string; bg: string; border: string; icon: any }> = {
  'Em andamento': {
    label: 'Em andamento',
    color: 'text-amber-400',
    bg: 'bg-amber-500/15',
    border: 'border-amber-500/30',
    icon: Clock
  },
  'Concluído': {
    label: 'Concluído',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
    icon: CheckCircle2
  },
  'Pausado': {
    label: 'Pausado',
    color: 'text-red-400',
    bg: 'bg-red-500/15',
    border: 'border-red-500/30',
    icon: PauseCircle
  },
  'Ideia': {
    label: 'Ideia',
    color: 'text-zinc-400',
    bg: 'bg-zinc-500/15',
    border: 'border-zinc-500/30',
    icon: Lightbulb
  }
};

export function ProjectsView({
  projects,
  onSaveProject,
  onDeleteProject,
  onToggleFavorite,
  showToast,
  t
}: ProjectsViewProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<AppProject | null>(null);

  // Form states for modal
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('Em andamento');
  const [image, setImage] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkTitle, setLinkTitle] = useState('');

  const openNewModal = () => {
    setEditingProject(null);
    setName('');
    setDescription('');
    setCategory('Web App');
    setStatus('Em andamento');
    setImage('');
    setLinkUrl('');
    setLinkTitle('Repositório / Link');
    setIsModalOpen(true);
  };

  const openEditModal = (proj: AppProject) => {
    setEditingProject(proj);
    setName(proj.name);
    setDescription(proj.description);
    setCategory(proj.category);
    setStatus(proj.status);
    setImage(proj.image || '');
    setLinkUrl(proj.links?.[0]?.url || '');
    setLinkTitle(proj.links?.[0]?.title || 'Link Principal');
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }

    const links = linkUrl.trim() ? [{ title: linkTitle.trim() || 'Link', url: linkUrl.trim() }] : [];

    const newProject: AppProject = {
      id: editingProject ? editingProject.id : 'proj_' + Date.now(),
      name: name.trim(),
      description: description.trim(),
      category: category.trim() || 'Geral',
      status,
      image: image.trim() || undefined,
      links,
      favorite: editingProject ? editingProject.favorite : false,
      date: editingProject ? editingProject.date : new Date().toISOString().split('T')[0]
    };

    onSaveProject(newProject);
    showToast(t('projectSaved'), 'success');
    setIsModalOpen(false);
  };

  const filteredProjects = projects.filter(p => {
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Rocket className="text-amber-400" size={28} />
            <span>{t('projectsTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('projectsSubtitle')}
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={17} />
          <span>{t('newProject')}</span>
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
            placeholder="Pesquisar projetos por nome, categoria ou descrição..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-amber-500/50"
          />
        </div>

        {/* Status filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedStatus('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedStatus === 'all'
                ? 'bg-white text-black'
                : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
            }`}
          >
            Todos ({projects.length})
          </button>
          {(['Em andamento', 'Concluído', 'Pausado', 'Ideia'] as ProjectStatus[]).map(st => {
            const count = projects.filter(p => p.status === st).length;
            const cfg = STATUS_CONFIG[st];
            return (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                  selectedStatus === st
                    ? 'bg-amber-600 text-white shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <span>{st}</span>
                {count > 0 && <span className="opacity-70 font-mono">({count})</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <Rocket size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noProjects')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noProjectsSub')}</p>
          <button
            onClick={openNewModal}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold"
          >
            {t('newProject')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProjects.map((project) => {
            const statusCfg = STATUS_CONFIG[project.status] || STATUS_CONFIG['Em andamento'];
            const StatusIcon = statusCfg.icon;

            return (
              <div
                key={project.id}
                className="group rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-amber-500/30 backdrop-blur-md p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Status & Actions */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg border ${statusCfg.bg} ${statusCfg.color} ${statusCfg.border}`}>
                      <StatusIcon size={13} />
                      <span>{statusCfg.label}</span>
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onToggleFavorite(project.id)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          project.favorite ? 'text-amber-400 hover:bg-amber-400/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                        }`}
                        title="Favorito"
                      >
                        <Star size={16} fill={project.favorite ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        onClick={() => openEditModal(project)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => onDeleteProject(project.id)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Project Name & Category */}
                  <div className="mb-2">
                    <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider block mb-1">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {project.name}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3 mb-4">
                    {project.description}
                  </p>

                  {/* Links */}
                  {project.links && project.links.length > 0 && (
                    <div className="space-y-1.5 mb-4">
                      {project.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 hover:underline"
                        >
                          <ExternalLink size={13} />
                          <span>{link.title || link.url}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Calendar size={13} />
                    {project.date}
                  </span>
                  <button
                    onClick={() => openEditModal(project)}
                    className="text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                  >
                    Ver detalhes →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-6 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Rocket size={18} className="text-amber-400" />
                  <span>{editingProject ? 'Editar Projeto' : t('newProject')}</span>
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('projectName')} *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Portal de Documentação"
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('projectCategory')}</label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="Web, Mobile, IA..."
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('projectStatus')}</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-amber-500"
                    >
                      <option value="Em andamento">Em andamento</option>
                      <option value="Concluído">Concluído</option>
                      <option value="Pausado">Pausado</option>
                      <option value="Ideia">Ideia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('projectDesc')}</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Breve descrição dos objetivos e escopo do projeto..."
                    className="w-full p-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-amber-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('projectLink')}</label>
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-sm font-semibold transition-colors"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all"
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
