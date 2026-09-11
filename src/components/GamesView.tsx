import React, { useState } from 'react';
import { 
  Gamepad2, 
  Plus, 
  ExternalLink, 
  Trash2, 
  Star, 
  Edit3, 
  Search, 
  X, 
  Play, 
  Sparkles,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppGame } from '../types';

interface GamesViewProps {
  games: AppGame[];
  onSaveGame: (game: AppGame) => void;
  onDeleteGame: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

export function GamesView({
  games,
  onSaveGame,
  onDeleteGame,
  onToggleFavorite,
  showToast,
  t
}: GamesViewProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGame, setEditingGame] = useState<AppGame | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [engine, setEngine] = useState('Godot 4');
  const [genre, setGenre] = useState('Ação / Aventura');
  const [status, setStatus] = useState('Em desenvolvimento');
  const [playUrl, setPlayUrl] = useState('');

  const openNewModal = () => {
    setEditingGame(null);
    setName('');
    setDescription('');
    setEngine('Godot 4');
    setGenre('Arcade');
    setStatus('Em desenvolvimento');
    setPlayUrl('');
    setIsModalOpen(true);
  };

  const openEditModal = (game: AppGame) => {
    setEditingGame(game);
    setName(game.name);
    setDescription(game.description);
    setEngine(game.engine);
    setGenre(game.genre);
    setStatus(game.status);
    setPlayUrl(game.playUrl || '');
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }

    const newGame: AppGame = {
      id: editingGame ? editingGame.id : 'game_' + Date.now(),
      name: name.trim(),
      description: description.trim(),
      engine: engine.trim(),
      genre: genre.trim(),
      status: status.trim(),
      playUrl: playUrl.trim() || undefined,
      favorite: editingGame ? editingGame.favorite : false,
      date: editingGame ? editingGame.date : new Date().toISOString().split('T')[0]
    };

    onSaveGame(newGame);
    showToast(t('gameSaved'), 'success');
    setIsModalOpen(false);
  };

  const filteredGames = games.filter(g => 
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.genre.toLowerCase().includes(search.toLowerCase()) ||
    g.engine.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Gamepad2 className="text-purple-400" size={28} />
            <span>{t('gamesTitle')}</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            {t('gamesSubtitle')}
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus size={17} />
          <span>{t('newGame')}</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pesquisar jogos por nome, gênero ou engine..."
          className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-purple-500/50"
        />
      </div>

      {/* Games Grid */}
      {filteredGames.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
          <Gamepad2 size={40} className="mx-auto text-zinc-600 mb-3" />
          <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noGames')}</h3>
          <p className="text-xs text-zinc-400 mb-4">{t('noGamesSub')}</p>
          <button
            onClick={openNewModal}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
          >
            {t('newGame')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="group rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-purple-500/30 backdrop-blur-md p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/20">
                    {game.engine}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleFavorite(game.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        game.favorite ? 'text-amber-400 hover:bg-amber-400/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                      }`}
                      title="Favorito"
                    >
                      <Star size={16} fill={game.favorite ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => openEditModal(game)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      title="Editar"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => onDeleteGame(game.id)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1">
                  {game.genre} • {game.status}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                  {game.name}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3 mb-4">
                  {game.description}
                </p>

                {game.playUrl && (
                  <a
                    href={game.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 hover:underline mb-4"
                  >
                    <Play size={13} />
                    <span>Jogar / Testar</span>
                  </a>
                )}
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
                <span className="font-mono text-[11px]">{game.date}</span>
                <button
                  onClick={() => openEditModal(game)}
                  className="text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Detalhes →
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
                  <Gamepad2 size={18} className="text-purple-400" />
                  <span>{editingGame ? 'Editar Jogo' : t('newGame')}</span>
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('gameName')} *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Cyber Dungeon"
                    required
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('gameEngine')}</label>
                    <input
                      type="text"
                      value={engine}
                      onChange={(e) => setEngine(e.target.value)}
                      placeholder="Godot 4, Unity, Canvas..."
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('gameGenre')}</label>
                    <input
                      type="text"
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      placeholder="Arcade, RPG, Puzzle..."
                      className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">{t('gameDesc')}</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mecânica principal, história e escopo..."
                    className="w-full p-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1">Link de Teste / Jogo (opcional)</label>
                  <input
                    type="url"
                    value={playUrl}
                    onChange={(e) => setPlayUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full h-10 px-3 rounded-xl bg-zinc-800 border border-white/10 text-white text-sm outline-none focus:border-purple-500"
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
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold shadow-[0_0_15px_rgba(168,85,247,0.3)]"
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
