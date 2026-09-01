import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { FileCard } from './components/FileCard';
import { UploadModal, NoteModal } from './components/Modals';
import { ViewerModal } from './components/ViewerModal';
import { AuthScreen } from './components/AuthScreen';
import { PresentationScreen } from './components/PresentationScreen';
import { SettingsScreen } from './components/SettingsScreen';
import DiceWaveField from './components/DiceWaveField';
import DottedBackground from './components/DottedBackground';
import InfiniteStairs from './components/InfiniteStairs';
import PixelReveal from './components/PixelReveal';
import AsciiFire from './components/AsciiFire';
import { AppFile, AppNote, ViewState } from './types';
import { Language, useTranslation } from './i18n';
import { motion, AnimatePresence } from 'motion/react';
import { FolderOpen } from 'lucide-react';

import { cryptoStorage } from './utils/cryptoStorage';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentView, setCurrentView] = useState<ViewState>('inicio');
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('helloUserLanguage') as Language) || 'pt-BR';
  });

  const t = useTranslation(language);
  
  const [files, setFiles] = useState<AppFile[]>([]);
  const [notes, setNotes] = useState<AppNote[]>([]);
  
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [viewingItem, setViewingItem] = useState<AppFile | AppNote | null>(null);

  const [quickTitle, setQuickTitle] = useState('');
  const [quickContent, setQuickContent] = useState('');
  const [milestoneMsg, setMilestoneMsg] = useState<string | null>(null);

  // Load user on mount
  useEffect(() => {
    const savedUser = cryptoStorage.getItem('helloUserAuth');
    if (savedUser) setCurrentUser(savedUser);
    
    // Apply global settings
    const theme = localStorage.getItem('helloUser_theme');
    if (theme) {
      document.body.classList.remove("tema-claro", "tema-escuro");
      if (theme === "light") document.body.classList.add("tema-claro");
      if (theme === "dark") document.body.classList.add("tema-escuro");
      if (theme === "auto") {
        const escuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.body.classList.add(escuro ? "tema-escuro" : "tema-claro");
      }
    }

    const animations = localStorage.getItem('helloUser_animations');
    if (animations === 'false') document.body.classList.add("sem-animacoes");
    else document.body.classList.remove("sem-animacoes");

    const glass = localStorage.getItem('helloUser_glass');
    if (glass === 'false') document.body.classList.add("sem-vidro");
    else document.body.classList.remove("sem-vidro");
    
    const lang = localStorage.getItem('helloUser_language');
    if (lang) {
      setLanguage(lang as Language);
    }
  }, []);

  // Load files when user changes
  useEffect(() => {
    if (currentUser?.id) {
      // Migrate old plaintext if exists
      const oldFiles = localStorage.getItem('helloUserFiles');
      const oldNotes = localStorage.getItem('helloUserNotes');
      
      let userFiles = cryptoStorage.getItem(`helloUserFiles_${currentUser.id}`);
      let userNotes = cryptoStorage.getItem(`helloUserNotes_${currentUser.id}`);
      
      if (!userFiles && oldFiles) {
        userFiles = JSON.parse(oldFiles);
        cryptoStorage.setItem(`helloUserFiles_${currentUser.id}`, userFiles);
        localStorage.removeItem('helloUserFiles');
      }
      if (!userNotes && oldNotes) {
        userNotes = JSON.parse(oldNotes);
        cryptoStorage.setItem(`helloUserNotes_${currentUser.id}`, userNotes);
        localStorage.removeItem('helloUserNotes');
      }
      
      setFiles(userFiles || []);
      setNotes(userNotes || []);
    } else {
      setFiles([]);
      setNotes([]);
    }
  }, [currentUser?.id]);

  // Save wrappers
  const handleLogin = (user: any) => {
    setCurrentUser(user);
    cryptoStorage.setItem('helloUserAuth', user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    cryptoStorage.removeItem('helloUserAuth');
    setCurrentView('inicio');
  };

  const handleUpdateUser = (updatedUser: any) => {
    setCurrentUser(updatedUser);
    cryptoStorage.setItem('helloUserAuth', updatedUser);
    
    // update in mock users if not github
    if (updatedUser.email) {
      const users = cryptoStorage.getItem('helloMockUsers', {});
      if (users[updatedUser.email]) {
        users[updatedUser.email] = updatedUser;
        cryptoStorage.setItem('helloMockUsers', users);
      }
    }
  };

  const saveFiles = (newFiles: AppFile[]) => {
    setFiles(newFiles);
    if (currentUser?.id) {
      cryptoStorage.setItem(`helloUserFiles_${currentUser.id}`, newFiles);
    }
  };
  
  const saveNotes = (newNotes: AppNote[]) => {
    setNotes(newNotes);
    if (currentUser?.id) {
      cryptoStorage.setItem(`helloUserNotes_${currentUser.id}`, newNotes);
    }
  };

  const checkMilestone = (count: number, type: 'arquivos' | 'notas') => {
    const milestones = [10, 50, 100, 150, 300, 500, 800];
    if (milestones.includes(count)) {
      setMilestoneMsg(`Você chegou a ${count} ${type}! 🎉`);
      setTimeout(() => setMilestoneMsg(null), 5000);
    }
  };

  const handleAddFile = (file: AppFile) => {
    const newFiles = [...files, file];
    saveFiles(newFiles);
    
    const activeCount = newFiles.filter(f => !f.trash).length;
    checkMilestone(activeCount, 'arquivos');
  };

  const handleAddNote = (note: AppNote) => {
    const newNotes = [...notes, note];
    saveNotes(newNotes);
    
    const activeCount = newNotes.filter(n => !n.trash).length;
    checkMilestone(activeCount, 'notas');
  };

  const handleQuickSave = () => {
    if (!quickTitle.trim() || !quickContent.trim()) {
      alert(t('fillAll'));
      return;
    }
    const newNote: AppNote = {
      id: Date.now(),
      title: quickTitle,
      content: quickContent,
      favorite: false,
      trash: false,
      date: new Date().toLocaleDateString('pt-BR')
    };
    saveNotes([...notes, newNote]);
    setQuickTitle('');
    setQuickContent('');
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('helloUserLanguage', lang);
  };

  const handleClearData = () => {
    if (window.confirm(t('clearConfirm'))) {
      localStorage.removeItem("helloUserFiles");
      localStorage.removeItem("helloUserNotes");
      setFiles([]);
      setNotes([]);
      setCurrentView('inicio');
    }
  };

  const handleToggleFavoriteFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.map(f => f.id === id ? { ...f, favorite: !f.favorite } : f));
  };

  const handleToggleFavoriteNote = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveNotes(notes.map(n => n.id === id ? { ...n, favorite: !n.favorite } : n));
  };

  const handleRestoreFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.map(f => f.id === id ? { ...f, trash: false } : f));
  };

  const handleRestoreNote = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveNotes(notes.map(n => n.id === id ? { ...n, trash: false } : n));
  };

  const handleMoveToTrashFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.map(f => f.id === id ? { ...f, trash: true, favorite: false } : f));
  };
  
  const handleMoveToTrashNote = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveNotes(notes.map(n => n.id === id ? { ...n, trash: true, favorite: false } : n));
  };

  const handlePermanentDeleteFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.filter(f => f.id !== id));
  };

  const handlePermanentDeleteNote = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveNotes(notes.filter(n => n.id !== id));
  };

  const activeFiles = files.filter(f => !f.trash);
  const activeNotes = notes.filter(n => !n.trash);
  
  const allActiveItems = useMemo(() => {
    const list = [...activeFiles, ...activeNotes].sort((a, b) => b.id - a.id);
    if (!searchQuery) return list;
    const lowerQuery = searchQuery.toLowerCase();
    return list.filter(item => {
      const name = 'title' in item ? item.title : (item as AppFile).name;
      return name.toLowerCase().includes(lowerQuery);
    });
  }, [activeFiles, activeNotes, searchQuery]);

  const favorites = allActiveItems.filter(item => item.favorite);
  
  const trashItems = useMemo(() => {
    return [...files.filter(f => f.trash), ...notes.filter(n => n.trash)].sort((a, b) => b.id - a.id);
  }, [files, notes]);

  const stats = {
    files: activeFiles.length,
    notes: activeNotes.length,
    favorites: favorites.length,
    protected: activeFiles.filter(f => f.password).length + activeNotes.filter(n => n.password).length
  };

  const renderEmptyState = (icon: string, message: string, subMessage?: string) => (
    <div className="col-span-full min-h-[220px] flex flex-col justify-center items-center text-center text-[#666] bg-black/40 backdrop-blur-[12px] border border-dashed border-white/[0.1] rounded-[18px] p-6">
      <div className="text-4xl mb-4">{icon}</div>
      <p>{message}</p>
      {subMessage && <p className="mt-2 text-sm">{subMessage}</p>}
    </div>
  );

  const [showPresentation, setShowPresentation] = useState(!localStorage.getItem('helloHasSeenPresentation'));

  if (!currentUser) {
    return (
      <AnimatePresence mode="wait">
        {showPresentation ? (
          <PresentationScreen key="presentation" onStart={() => {
            setShowPresentation(false);
            localStorage.setItem('helloHasSeenPresentation', 'true');
          }} />
        ) : (
          <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="w-full h-full">
            <AuthScreen 
              onLogin={handleLogin}
              language={language}
              onLanguageChange={handleLanguageChange}
              t={t}
            />
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        currentView={currentView}
        onChangeView={setCurrentView}
        onOpenNoteModal={() => setIsNoteModalOpen(true)}
        t={t}
        currentUser={currentUser}
      />

      <main className="flex-1 ml-[70px] md:ml-[250px] p-[25px_20px] md:p-[32px_38px] transition-all max-w-[1400px]">
        <Topbar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          language={language}
          onLanguageChange={handleLanguageChange}
          t={t}
          user={currentUser}
          onLogout={handleLogout}
        />

        {currentView === 'inicio' && (
          <>
            <div className="fixed inset-0 z-[-1] opacity-70 dark:opacity-40">
              <DiceWaveField background="transparent" baseColor="#888888" accentColor="#6c5ce7" glow="rgba(108, 92, 231, 0.05)" />
            </div>
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-[32px]">
              <header>
                <h1 className="text-[clamp(28px,4vw,42px)] font-[800] tracking-[-1.5px] mb-[8px]">
                  {t('welcome').replace('User', currentUser.name.split(' ')[0])}
                </h1>
                <p className="text-[#777] text-[14px] mb-[32px]">{t('subtitle')}</p>
              </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[15px] mb-[40px]">
              <div className="stat-card-custom rounded-[18px] p-[22px] min-h-[120px]">
                <h3 className="text-[30px] font-[800] mb-[6px]">{stats.files}</h3>
                <p className="text-[#777] text-[13px] uppercase">{t('files')}</p>
              </div>
              <div className="stat-card-custom rounded-[18px] p-[22px] min-h-[120px]">
                <h3 className="text-[30px] font-[800] mb-[6px]">{stats.notes}</h3>
                <p className="text-[#777] text-[13px] uppercase">{t('notes')}</p>
              </div>
              <div className="stat-card-custom rounded-[18px] p-[22px] min-h-[120px]">
                <h3 className="text-[30px] font-[800] mb-[6px]">{stats.favorites}</h3>
                <p className="text-[#777] text-[13px] uppercase">{t('favorites')}</p>
              </div>
              <div className="stat-card-custom rounded-[18px] p-[22px] min-h-[120px]">
                <h3 className="text-[30px] font-[800] mb-[6px]">{stats.protected}</h3>
                <p className="text-[#777] text-[13px] uppercase">{t('protected')}</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-[18px]">
                <h2 className="text-[20px] font-[700]">{t('yourFiles')}</h2>
                <button 
                  onClick={() => setIsUploadModalOpen(true)}
                  className="border-none px-[18px] py-[12px] rounded-[11px] bg-white text-black text-[13px] font-[700] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_10px_35px_rgba(255,255,255,0.12)] active:translate-y-0 cursor-pointer"
                >
                  {t('add')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[16px]">
                {allActiveItems.length === 0 ? renderEmptyState('📂', t('noFiles'), t('noFilesSub')) : allActiveItems.map(item => (
                  <FileCard 
                    key={`item-${item.id}`}
                    item={item}
                    isNote={'title' in item}
                    onToggleFavorite={'title' in item ? handleToggleFavoriteNote : handleToggleFavoriteFile}
                    onDelete={'title' in item ? handleMoveToTrashNote : handleMoveToTrashFile}
                    onClick={setViewingItem}
                    t={t}
                  />
                ))}
              </div>
            </div>
          </motion.section>
          </>
        )}

        {currentView === 'arquivos' && (
          <>
            <div className="fixed inset-0 z-[-1] opacity-70 dark:opacity-40">
              <DottedBackground 
                bgColor="transparent" 
                colors={["#6c5ce7", "#4834d4", "#292929", "#111111"]}
                cellSize={20}
                gamma={4}
                useGlyphAtlas={false}
              />
            </div>
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-[32px]">
            <header>
              <h1 className="text-[clamp(28px,4vw,42px)] font-[800] tracking-[-1.5px] mb-[8px]">{t('filesTitle')}</h1>
              <p className="text-[#777] text-[14px] mb-[32px]">{t('filesSubtitle')}</p>
            </header>



            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[16px] mt-4">
              {allActiveItems.length === 0 ? renderEmptyState('📂', t('noFiles')) : allActiveItems.map(item => (
                <FileCard 
                  key={`item-${item.id}`}
                  item={item}
                  isNote={'title' in item}
                  onToggleFavorite={'title' in item ? handleToggleFavoriteNote : handleToggleFavoriteFile}
                  onDelete={'title' in item ? handleMoveToTrashNote : handleMoveToTrashFile}
                  onClick={setViewingItem}
                  t={t}
                />
              ))}
            </div>
          </motion.section>
          </>
        )}

        {currentView === 'favoritos' && (
          <>
            <div className="fixed inset-0 z-[-1] opacity-70 dark:opacity-40">
              <PixelReveal 
                background="transparent" 
                palette={["#6c5ce7", "#4834d4", "#111111"]}
              />
            </div>
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-[32px]">
            <header>
              <h1 className="text-[clamp(28px,4vw,42px)] font-[800] tracking-[-1.5px] mb-[8px]">⭐ {t('favorites')}</h1>
              <p className="text-[#777] text-[14px] mb-[32px]">{t('yourImportantFiles')}</p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[16px]">
              {favorites.length === 0 ? renderEmptyState('⭐', t('noFavorites')) : favorites.map(item => (
                <FileCard 
                  key={`item-${item.id}`}
                  item={item}
                  isNote={'title' in item}
                  onToggleFavorite={'title' in item ? handleToggleFavoriteNote : handleToggleFavoriteFile}
                  onDelete={'title' in item ? handleMoveToTrashNote : handleMoveToTrashFile}
                  onClick={setViewingItem}
                  t={t}
                />
              ))}
            </div>
          </motion.section>
          </>
        )}

        {currentView === 'lixeira' && (
          <>
            <div className="fixed inset-0 z-[-1] opacity-70 dark:opacity-40">
              <AsciiFire 
                backgroundColor="transparent" 
                palette="custom" 
                shades={["#111111", "#292929", "#4834d4", "#6c5ce7", "#a29bfe", "#ffffff"]} 
                sparkColor="#a29bfe"
                style={{ width: "100%", height: "100%" }}
              />
            </div>
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="flex flex-col gap-[32px]">
            <header>
              <h1 className="text-[clamp(28px,4vw,42px)] font-[800] tracking-[-1.5px] mb-[8px]">🗑️ {t('bin')}</h1>
              <p className="text-[#777] text-[14px] mb-[32px]">{t('recentlyDeleted')}</p>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-[16px]">
              {trashItems.length === 0 ? renderEmptyState('🗑️', t('emptyTrash')) : trashItems.map(item => (
                <FileCard 
                  key={`trash-${item.id}`}
                  item={item}
                  isNote={'title' in item}
                  onToggleFavorite={() => {}}
                  onClick={() => {}}
                  onRestore={'title' in item ? handleRestoreNote : handleRestoreFile}
                  onDelete={'title' in item ? handlePermanentDeleteNote : handlePermanentDeleteFile}
                  t={t}
                />
              ))}
            </div>
          </motion.section>
          </>
        )}

        {currentView === 'configuracoes' && (
          <>
            <div className="fixed inset-0 z-[-1] opacity-60 dark:opacity-30">
              <InfiniteStairs 
                background="transparent" 
                baseColor="#888888" 
                accentColor="#6c5ce7" 
                accentMix={30}
              />
            </div>
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <SettingsScreen 
                language={language}
                onLanguageChange={handleLanguageChange}
                onLogout={handleLogout}
                currentUser={currentUser}
                onUpdateUser={handleUpdateUser}
                t={t}
              />
            </motion.section>
          </>
        )}
      </main>

      <AnimatePresence>
        {milestoneMsg && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-[40px] left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] text-white px-[24px] py-[16px] rounded-[16px] font-bold shadow-[0_10px_40px_rgba(124,58,237,0.5)] z-[9999] flex items-center gap-[12px] whitespace-nowrap text-[16px]"
          >
            <span className="text-[24px]">🏆</span>
            {milestoneMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
        onSave={handleAddFile} 
        t={t}
        currentImageCount={files.filter(f => f.type?.startsWith('image/') && !f.trash).length}
        isGuest={currentUser?.isGuest}
        totalFilesCount={files.filter(f => !f.trash).length}
      />
      
      <NoteModal 
        isOpen={isNoteModalOpen} 
        onClose={() => setIsNoteModalOpen(false)} 
        onSave={handleAddNote} 
        t={t}
      />

      <ViewerModal
        item={viewingItem}
        onClose={() => setViewingItem(null)}
        t={t}
      />
    </div>
  );
}
