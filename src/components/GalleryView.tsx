import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Star, 
  Search, 
  Maximize2, 
  X, 
  Download, 
  ExternalLink,
  Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppGalleryItem } from '../types';

interface GalleryViewProps {
  gallery: AppGalleryItem[];
  onSaveItem: (item: AppGalleryItem) => void;
  onDeleteItem: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

const CATEGORIES = ['Wallpapers', 'Capas', 'Prints', 'Ícones', 'Outros'];

export function GalleryView({
  gallery,
  onSaveItem,
  onDeleteItem,
  onToggleFavorite,
  showToast,
  t
}: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [lightboxItem, setLightboxItem] = useState<AppGalleryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Wallpapers');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Selecione um arquivo de imagem válido', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setUrl(reader.result as string);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }

    const newItem: AppGalleryItem = {
      id: 'gal_' + Date.now(),
      title: title.trim(),
      url: url.trim(),
      category: category.trim(),
      favorite: false,
      date: new Date().toISOString().split('T')[0]
    };

    onSaveItem(newItem);
    showToast(t('imageSaved'), 'success');
    setIsModalOpen(false);
    setTitle('');
    setUrl('');
  };

  const filteredItems = gallery.filter(item => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <ImageIcon className="text-emerald-400" size={28} />
            <span>{t('galleryTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('gallerySubtitle')}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={17} />
          <span>{t('addImage')}</span>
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
            placeholder="Pesquisar imagens..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-emerald-500/50"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-white text-black'
                : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
            }`}
          >
            Todas ({gallery.length})
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <ImageIcon size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noImages')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noImagesSub')}</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
          >
            {t('addImage')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div 
                className="aspect-video w-full overflow-hidden bg-black/40 relative cursor-pointer"
                onClick={() => setLightboxItem(item)}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <div className="p-2 rounded-full bg-black/60 text-white">
                    <Maximize2 size={16} />
                  </div>
                </div>
              </div>

              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="truncate">
                  <div className="text-sm font-bold text-white truncate">{item.title}</div>
                  <div className="text-[11px] text-zinc-400">{item.category}</div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      item.favorite ? 'text-amber-400' : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    <Star size={15} fill={item.favorite ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Full Screen Viewer */}
      <AnimatePresence>
        {lightboxItem && (
          <div 
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <div className="w-full flex items-center justify-between text-white mb-3 px-2">
                <div>
                  <h3 className="text-lg font-bold">{lightboxItem.title}</h3>
                  <span className="text-xs text-zinc-400">{lightboxItem.category} • {lightboxItem.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={lightboxItem.url}
                    download={lightboxItem.title}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                    title="Baixar"
                  >
                    <Download size={18} />
                  </a>
                  <button
                    onClick={() => setLightboxItem(null)}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl max-h-[80vh] flex items-center justify-center bg-black">
                <img
                  src={lightboxItem.url}
                  alt={lightboxItem.title}
                  className="max-h-[80vh] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Image Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <ImageIcon size={18} className="text-emerald-400" />
                  <span>{t('addImage')}</span>
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('imageTitle')} *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Wallpaper Minimalista"
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('imageCategory')}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('imageUrl')} *</label>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Ou envie do computador:</label>
                  <label className="flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-white/20 hover:border-emerald-500/50 bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer text-xs text-zinc-300">
                    <Upload size={16} />
                    <span>Escolher arquivo de imagem</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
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
