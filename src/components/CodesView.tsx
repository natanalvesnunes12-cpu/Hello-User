import React, { useState } from 'react';
import { 
  Code2, 
  Plus, 
  Copy, 
  Trash2, 
  Star, 
  CopyCheck, 
  Play, 
  ArrowLeft, 
  Save, 
  Files, 
  Check, 
  Search, 
  Eye, 
  Terminal,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppCode, CodeLanguage } from '../types';

interface CodesViewProps {
  codes: AppCode[];
  onSaveCode: (code: AppCode) => void;
  onDeleteCode: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onDuplicateCode: (code: AppCode) => void;
  showToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  t: (key: any) => string;
}

const LANGUAGES: CodeLanguage[] = [
  'HTML', 'CSS', 'JavaScript', 'Python', 'SQL', 'C++', 'C#', 'Java', 'JSON', 'XML', 'Markdown', 'Outro'
];

export function CodesView({
  codes,
  onSaveCode,
  onDeleteCode,
  onToggleFavorite,
  onDuplicateCode,
  showToast,
  t
}: CodesViewProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [editingCode, setEditingCode] = useState<AppCode | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Filtered list
  const filteredCodes = codes.filter(code => {
    const matchesLang = selectedLanguage === 'all' || code.language === selectedLanguage;
    const matchesSearch = 
      code.name.toLowerCase().includes(search.toLowerCase()) || 
      code.description?.toLowerCase().includes(search.toLowerCase()) ||
      code.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    return matchesLang && matchesSearch;
  });

  const handleCopy = (code: AppCode) => {
    navigator.clipboard.writeText(code.code);
    setCopiedId(code.id);
    showToast(t('codeCopied'), 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleNewCode = () => {
    const newCode: AppCode = {
      id: 'code_' + Date.now(),
      name: 'novo_codigo.js',
      language: 'JavaScript',
      description: 'Snippet de script',
      tags: ['javascript', 'snippet'],
      code: '// Seu código aqui\nconsole.log("Olá, Visitante!");',
      favorite: false,
      date: new Date().toISOString().split('T')[0]
    };
    setEditingCode(newCode);
    setIsPreviewOpen(false);
  };

  const handleSaveCurrent = () => {
    if (!editingCode) return;
    if (!editingCode.name.trim()) {
      showToast(t('fillRequired'), 'warning');
      return;
    }
    onSaveCode({
      ...editingCode,
      date: new Date().toISOString().split('T')[0]
    });
    showToast(t('codeSaved'), 'success');
    setEditingCode(null);
  };

  const canPreview = editingCode && (
    editingCode.language === 'HTML' || 
    editingCode.language === 'JavaScript' || 
    editingCode.language === 'CSS'
  );

  // Generate safe HTML bundle for preview
  const generatePreviewSrcDoc = () => {
    if (!editingCode) return '';
    if (editingCode.language === 'HTML') {
      return editingCode.code;
    }
    if (editingCode.language === 'CSS') {
      return `<!DOCTYPE html><html><head><style>${editingCode.code}</style></head><body style="background:#111;color:#fff;font-family:sans-serif;padding:30px;"><div class="cyber-btn" style="display:inline-block;padding:12px 24px;border:1px solid #6c5ce7;border-radius:8px;">Elemento de Teste CSS</div></body></html>`;
    }
    if (editingCode.language === 'JavaScript') {
      return `<!DOCTYPE html><html><body style="background:#09090b;color:#00ff66;font-family:monospace;padding:20px;"><h3>Console Output:</h3><div id="out"></div><script>const _log = console.log; console.log = (...args) => { const el = document.createElement('div'); el.textContent = args.join(' '); document.getElementById('out').appendChild(el); _log(...args); }; try { ${editingCode.code} } catch(e) { console.log('Erro:', e.message); }</script></body></html>`;
    }
    return '';
  };

  return (
    <div className="space-y-6">
      {/* If editing a code, show full-screen interactive editor */}
      {editingCode ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="rounded-3xl bg-zinc-900/90 border border-white/[0.08] backdrop-blur-xl p-5 sm:p-7 shadow-2xl space-y-5"
        >
          {/* Top action bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setEditingCode(null)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 text-zinc-300 hover:text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>{t('backToList')}</span>
              </button>
              <div>
                <input
                  type="text"
                  value={editingCode.name}
                  onChange={(e) => setEditingCode({ ...editingCode, name: e.target.value })}
                  placeholder={t('codeName')}
                  className="text-lg sm:text-xl font-bold text-white bg-transparent border-b border-white/20 focus:border-indigo-500 outline-none px-1 py-0.5"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {canPreview && (
                <button
                  onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isPreviewOpen 
                      ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                      : 'bg-white/[0.06] text-zinc-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Play size={15} />
                  <span>{t('runCode')}</span>
                </button>
              )}

              <button
                onClick={() => handleCopy(editingCode)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 text-zinc-300 hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Copy size={15} />
                <span>{t('copyCode')}</span>
              </button>

              <button
                onClick={handleSaveCurrent}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_20px_rgba(99,102,241,0.35)] transition-all cursor-pointer"
              >
                <Save size={15} />
                <span>{t('save')}</span>
              </button>
            </div>
          </div>

          {/* Meta inputs: Language, Description, Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('codeLanguage')}</label>
              <select
                value={editingCode.language}
                onChange={(e) => setEditingCode({ ...editingCode, language: e.target.value as CodeLanguage })}
                className="w-full h-10 px-3 rounded-xl bg-zinc-800/80 border border-white/10 text-zinc-200 text-sm outline-none focus:border-indigo-500"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('codeDescription')}</label>
              <input
                type="text"
                value={editingCode.description || ''}
                onChange={(e) => setEditingCode({ ...editingCode, description: e.target.value })}
                placeholder="Ex: Algoritmo de busca binária..."
                className="w-full h-10 px-3 rounded-xl bg-zinc-800/80 border border-white/10 text-zinc-200 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t('codeTags')}</label>
              <input
                type="text"
                value={editingCode.tags.join(', ')}
                onChange={(e) => setEditingCode({ ...editingCode, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                placeholder="algoritmo, web, utility"
                className="w-full h-10 px-3 rounded-xl bg-zinc-800/80 border border-white/10 text-zinc-200 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Editor Area with Split View when Preview is Open */}
          <div className={`grid gap-4 ${isPreviewOpen ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
            <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#0a0a0d] flex flex-col">
              <div className="px-4 py-2.5 bg-black/40 border-b border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-indigo-400" />
                  <span>{editingCode.name}</span>
                </div>
                <span>{editingCode.code.split('\n').length} linhas</span>
              </div>
              <textarea
                value={editingCode.code}
                onChange={(e) => setEditingCode({ ...editingCode, code: e.target.value })}
                rows={18}
                placeholder={t('codePlaceholder')}
                className="w-full p-4 bg-transparent text-zinc-100 font-mono text-sm leading-relaxed outline-none resize-none selection:bg-indigo-500/30 selection:text-white"
                spellCheck={false}
              />
            </div>

            {isPreviewOpen && (
              <div className="rounded-2xl border border-white/10 overflow-hidden bg-white flex flex-col shadow-2xl">
                <div className="px-4 py-2.5 bg-zinc-900 border-b border-white/10 flex items-center justify-between text-xs text-zinc-300 font-medium">
                  <div className="flex items-center gap-2">
                    <Eye size={14} className="text-emerald-400" />
                    <span>{t('previewTitle')}</span>
                  </div>
                  <span className="text-[11px] text-zinc-500 font-mono">Sandbox Seguro</span>
                </div>
                <iframe
                  title="Code Preview"
                  sandbox="allow-scripts"
                  srcDoc={generatePreviewSrcDoc()}
                  className="w-full h-[400px] lg:h-full border-none bg-zinc-950"
                />
              </div>
            )}
          </div>
        </motion.div>
      ) : (
        /* Code snippet library view */
        <>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
                <Code2 className="text-indigo-400" size={28} />
                <span>{t('codesTitle')}</span>
              </h1>
              <p className="text-zinc-400 text-sm mt-1">
                {t('codesSubtitle')}
              </p>
            </div>

            <button
              onClick={handleNewCode}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all cursor-pointer self-start sm:self-auto"
            >
              <Plus size={17} />
              <span>{t('newCode')}</span>
            </button>
          </div>

          {/* Filter and Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Pesquisar por nome, descrição ou tag..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-sm outline-none focus:border-indigo-500/50"
              />
            </div>

            {/* Language Pill Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedLanguage('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedLanguage === 'all'
                    ? 'bg-white text-black'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                Todas ({codes.length})
              </button>
              {LANGUAGES.map(lang => {
                const count = codes.filter(c => c.language === lang).length;
                if (count === 0 && selectedLanguage !== lang) return null;
                return (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selectedLanguage === lang
                        ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                        : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {lang} {count > 0 && `(${count})`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code Cards Grid */}
          {filteredCodes.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] p-12 text-center bg-zinc-900/30">
              <Code2 size={40} className="mx-auto text-zinc-600 mb-3" />
              <h3 className="text-base font-bold text-zinc-200 mb-1">{t('noCodes')}</h3>
              <p className="text-xs text-zinc-400 mb-4">{t('noCodesSub')}</p>
              <button
                onClick={handleNewCode}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                {t('newCode')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredCodes.map((code) => {
                const isCopied = copiedId === code.id;
                return (
                  <div
                    key={code.id}
                    className="group relative rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-white/[0.08] hover:border-indigo-500/30 backdrop-blur-md p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Header: Language badge & Actions */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                          {code.language}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onToggleFavorite(code.id)}
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                              code.favorite 
                                ? 'text-amber-400 hover:bg-amber-400/10' 
                                : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                            }`}
                            title="Favorito"
                          >
                            <Star size={16} fill={code.favorite ? 'currentColor' : 'none'} />
                          </button>

                          <button
                            onClick={() => handleCopy(code)}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                            title="Copiar"
                          >
                            {isCopied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                          </button>

                          <button
                            onClick={() => onDuplicateCode(code)}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                            title="Duplicar"
                          >
                            <Files size={16} />
                          </button>

                          <button
                            onClick={() => onDeleteCode(code.id)}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                            title="Excluir"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Code Name & Description */}
                      <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors mb-1 truncate">
                        {code.name}
                      </h3>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-3">
                        {code.description || 'Sem descrição.'}
                      </p>

                      {/* Code Preview snippet */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-[11px] text-zinc-300 line-clamp-3 overflow-hidden select-none mb-3">
                        {code.code}
                      </div>

                      {/* Tags */}
                      {code.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {code.tags.map((tag, i) => (
                            <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-400 border border-white/5">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Footer */}
                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                      <span className="text-zinc-500 font-mono text-[11px]">{code.date}</span>
                      <button
                        onClick={() => { setEditingCode(code); setIsPreviewOpen(false); }}
                        className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-indigo-600 hover:text-white text-zinc-300 font-semibold transition-colors cursor-pointer"
                      >
                        Abrir Editor →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
