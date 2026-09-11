import React, { useState } from 'react';
import { 
  Folder, 
  Plus, 
  Upload, 
  Search, 
  Grid, 
  List, 
  FileText, 
  Image as ImageIcon, 
  Archive, 
  FileCode,
  Lock,
  Download,
  Trash2,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppFile } from '../types';
import { FileCard } from './FileCard';

interface FilesViewProps {
  files: AppFile[];
  onOpenFileModal: () => void;
  onToggleFavorite: (e: React.MouseEvent, id: number) => void;
  onMoveToTrash: (e: React.MouseEvent, id: number) => void;
  onClickFile: (file: AppFile) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

export function FilesView({
  files,
  onOpenFileModal,
  onToggleFavorite,
  onMoveToTrash,
  onClickFile,
  showToast,
  t
}: FilesViewProps) {
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const activeFiles = files.filter(f => !f.trash);

  // Folder categorization by mime/extension
  const getFileCategory = (file: AppFile) => {
    if (file.type?.startsWith('image/')) return 'Imagens';
    if (file.type?.includes('pdf') || file.name.endsWith('.pdf')) return 'PDFs';
    if (file.type?.includes('text') || file.name.endsWith('.txt') || file.name.endsWith('.md')) return 'Documentos';
    if (file.name.endsWith('.zip') || file.name.endsWith('.rar') || file.name.endsWith('.tar')) return 'Compactados';
    return 'Outros';
  };

  const folders = ['all', 'Imagens', 'Documentos', 'PDFs', 'Compactados', 'Outros'];

  const filteredFiles = activeFiles.filter(file => {
    const cat = getFileCategory(file);
    const matchesFolder = selectedFolder === 'all' || cat === selectedFolder;
    const matchesSearch = file.name.toLowerCase().includes(search.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Folder className="text-pink-400" size={28} />
            <span>{t('filesTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('filesSubtitle')}
          </p>
        </div>

        <button
          onClick={onOpenFileModal}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Upload size={17} />
          <span>{t('uploadFile')}</span>
        </button>
      </div>

      {/* Folders Navigation Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {folders.map(folder => {
          const count = folder === 'all' 
            ? activeFiles.length 
            : activeFiles.filter(f => getFileCategory(f) === folder).length;
          const isSelected = selectedFolder === folder;

          return (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? 'bg-pink-500/15 border-pink-500/40 text-white shadow-[0_0_15px_rgba(236,72,153,0.2)]'
                  : 'bg-zinc-900/50 border-white/[0.08] text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <Folder size={18} className={isSelected ? 'text-pink-400' : 'text-zinc-500'} />
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/5">
                  {count}
                </span>
              </div>
              <div className="text-xs font-bold truncate">
                {folder === 'all' ? 'Todos' : folder}
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter and View mode */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar por nome de arquivo..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-pink-500/50"
          />
        </div>

        <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-xl p-1 self-end sm:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}
            title="Visualização em Grade"
          >
            <Grid size={16} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}
            title="Visualização em Lista"
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Grid or List View */}
      {filteredFiles.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <Folder size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noFiles')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noFilesSub')}</p>
          <button
            onClick={onOpenFileModal}
            className="px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold"
          >
            {t('uploadFile')}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredFiles.map((file) => (
            <FileCard
              key={`file-${file.id}`}
              item={file}
              isNote={false}
              onToggleFavorite={onToggleFavorite}
              onDelete={onMoveToTrash}
              onClick={onClickFile}
              t={t}
            />
          ))}
        </div>
      ) : (
        /* List Mode */
        <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 backdrop-blur-md overflow-hidden divide-y divide-white/[0.05]">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              onClick={() => onClickFile(file)}
              className="p-4 flex items-center justify-between gap-4 hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 truncate">
                <div className="p-2.5 rounded-xl bg-white/[0.06] text-pink-400 shrink-0">
                  <Folder size={18} />
                </div>
                <div className="truncate">
                  <div className="text-sm font-bold text-white truncate flex items-center gap-2">
                    <span>{file.name}</span>
                    {file.password && <Lock size={12} className="text-amber-400" />}
                  </div>
                  <div className="text-xs text-zinc-400 font-mono">
                    {(file.size / 1024).toFixed(1)} KB • {file.date}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={(e) => onToggleFavorite(e, file.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    file.favorite ? 'text-amber-400 hover:bg-amber-400/10' : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  <Star size={16} fill={file.favorite ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={(e) => onMoveToTrash(e, file.id)}
                  className="p-2 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
