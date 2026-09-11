import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { ToastContainer } from './components/Toast';
import { UploadModal, NoteModal } from './components/Modals';
import { ViewerModal } from './components/ViewerModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { AuthScreen } from './components/AuthScreen';
import { PresentationScreen } from './components/PresentationScreen';
import { SettingsScreen } from './components/SettingsScreen';

// Views
import { DashboardView } from './components/DashboardView';
import { CodesView } from './components/CodesView';
import { FilesView } from './components/FilesView';
import { NotesView } from './components/NotesView';
import { ProjectsView } from './components/ProjectsView';
import { GamesView } from './components/GamesView';
import { GalleryView } from './components/GalleryView';
import { LinksView } from './components/LinksView';
import { ToolsLabView } from './components/ToolsLabView';
import { StudiesView } from './components/StudiesView';
import { IdeasView } from './components/IdeasView';
import { FavoritesView } from './components/FavoritesView';
import { ProfileView } from './components/ProfileView';

// Background ambient graphics
import DiceWaveField from './components/DiceWaveField';
import DottedBackground from './components/DottedBackground';
import InfiniteStairs from './components/InfiniteStairs';
import PixelReveal from './components/PixelReveal';
import AsciiFire from './components/AsciiFire';

// Data and types
import { 
  AppFile, 
  AppNote, 
  AppCode, 
  AppProject, 
  AppGame, 
  AppGalleryItem, 
  AppLink, 
  AppStudy, 
  AppIdea, 
  AppUser, 
  ViewState, 
  ToastNotification 
} from './types';
import { Language, useTranslation } from './i18n';
import { motion, AnimatePresence } from 'motion/react';
import { cryptoStorage } from './utils/cryptoStorage';
import { 
  defaultCodes, 
  defaultProjects, 
  defaultGames, 
  defaultGallery, 
  defaultLinks, 
  defaultStudies, 
  defaultIdeas, 
  defaultNotes 
} from './utils/initialData';
import { Trash2, RotateCcw, AlertTriangle } from 'lucide-react';
import { FileCard } from './components/FileCard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<AppUser | any>(null);
  const [currentView, setCurrentView] = useState<ViewState>('inicio');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);
  const [theme, setTheme] = useState<string>('dark');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('helloUserLanguage') as Language) || 'pt-BR';
  });
  const t = useTranslation(language);

  // Core Data States
  const [files, setFiles] = useState<AppFile[]>([]);
  const [notes, setNotes] = useState<AppNote[]>([]);
  const [codes, setCodes] = useState<AppCode[]>([]);
  const [projects, setProjects] = useState<AppProject[]>([]);
  const [games, setGames] = useState<AppGame[]>([]);
  const [gallery, setGallery] = useState<AppGalleryItem[]>([]);
  const [links, setLinks] = useState<AppLink[]>([]);
  const [studies, setStudies] = useState<AppStudy[]>([]);
  const [ideas, setIdeas] = useState<AppIdea[]>([]);

  // Modals
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [viewingItem, setViewingItem] = useState<AppFile | AppNote | null>(null);

  // Toast Helper
  const showToast = useCallback((message: string, type: 'success' | 'warning' | 'error' | 'info' = 'success') => {
    const id = 'toast_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Milestone check for 10, 50, 100, 150, 300, 500, 800 items
  const checkMilestone = (count: number, type: 'arquivos' | 'notas') => {
    const milestones = [10, 50, 100, 150, 300, 500, 800];
    if (milestones.includes(count)) {
      showToast(`Você chegou a mais de ${count} ${type}! 🎉`, 'info');
    }
  };

  // Keyboard shortcut Ctrl+K / Cmd+K for global search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Initial user & theme load
  useEffect(() => {
    const savedUser = cryptoStorage.getItem('helloUserAuth');
    if (savedUser) setCurrentUser(savedUser);

    const savedTheme = localStorage.getItem('helloUser_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') document.body.classList.add('tema-claro');
    else document.body.classList.add('tema-escuro');

    const savedLang = localStorage.getItem('helloUser_language') as Language;
    if (savedLang) setLanguage(savedLang);
  }, []);

  // Load user data on auth change
  useEffect(() => {
    if (currentUser?.id) {
      const uId = currentUser.id;
      const uFiles = cryptoStorage.getItem(`hub_files_${uId}`, []);
      const uNotes = cryptoStorage.getItem(`hub_notes_${uId}`, defaultNotes);
      const uCodes = cryptoStorage.getItem(`hub_codes_${uId}`, defaultCodes);
      const uProjects = cryptoStorage.getItem(`hub_projects_${uId}`, defaultProjects);
      const uGames = cryptoStorage.getItem(`hub_games_${uId}`, defaultGames);
      const uGallery = cryptoStorage.getItem(`hub_gallery_${uId}`, defaultGallery);
      const uLinks = cryptoStorage.getItem(`hub_links_${uId}`, defaultLinks);
      const uStudies = cryptoStorage.getItem(`hub_studies_${uId}`, defaultStudies);
      const uIdeas = cryptoStorage.getItem(`hub_ideas_${uId}`, defaultIdeas);

      setFiles(uFiles);
      setNotes(uNotes);
      setCodes(uCodes);
      setProjects(uProjects);
      setGames(uGames);
      setGallery(uGallery);
      setLinks(uLinks);
      setStudies(uStudies);
      setIdeas(uIdeas);
    } else {
      setFiles([]);
      setNotes([]);
      setCodes([]);
      setProjects([]);
      setGames([]);
      setGallery([]);
      setLinks([]);
      setStudies([]);
      setIdeas([]);
    }
  }, [currentUser?.id]);

  // Persistence helpers with encryption
  const saveFiles = (data: AppFile[]) => {
    setFiles(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_files_${currentUser.id}`, data);
  };

  const saveNotes = (data: AppNote[]) => {
    setNotes(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_notes_${currentUser.id}`, data);
  };

  const saveCodes = (data: AppCode[]) => {
    setCodes(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_codes_${currentUser.id}`, data);
  };

  const saveProjects = (data: AppProject[]) => {
    setProjects(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_projects_${currentUser.id}`, data);
  };

  const saveGames = (data: AppGame[]) => {
    setGames(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_games_${currentUser.id}`, data);
  };

  const saveGallery = (data: AppGalleryItem[]) => {
    setGallery(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_gallery_${currentUser.id}`, data);
  };

  const saveLinks = (data: AppLink[]) => {
    setLinks(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_links_${currentUser.id}`, data);
  };

  const saveStudies = (data: AppStudy[]) => {
    setStudies(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_studies_${currentUser.id}`, data);
  };

  const saveIdeas = (data: AppIdea[]) => {
    setIdeas(data);
    if (currentUser?.id) cryptoStorage.setItem(`hub_ideas_${currentUser.id}`, data);
  };

  // User Auth Handlers
  const handleLogin = (user: any) => {
    setCurrentUser(user);
    cryptoStorage.setItem('helloUserAuth', user);
    showToast(`Bem-vindo, ${user.name}!`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    cryptoStorage.removeItem('helloUserAuth');
    setCurrentView('inicio');
    showToast('Sessão encerrada com sucesso.', 'info');
  };

  const handleUpdateUser = (updatedUser: any) => {
    setCurrentUser(updatedUser);
    cryptoStorage.setItem('helloUserAuth', updatedUser);
    if (updatedUser.email) {
      const users = cryptoStorage.getItem('helloMockUsers', {});
      users[updatedUser.email] = updatedUser;
      cryptoStorage.setItem('helloMockUsers', users);
    }
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('helloUser_theme', nextTheme);
    document.body.classList.remove('tema-claro', 'tema-escuro');
    if (nextTheme === 'light') document.body.classList.add('tema-claro');
    else document.body.classList.add('tema-escuro');
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('helloUserLanguage', newLang);
    localStorage.setItem('helloUser_language', newLang);
    showToast(`Idioma alterado para ${newLang}`, 'info');
  };

  // Handlers for File & Note additions
  const handleAddFile = (file: AppFile) => {
    const updated = [file, ...files];
    saveFiles(updated);
    showToast(t('fileUploaded'), 'success');
    const activeCount = updated.filter(f => !f.trash).length;
    checkMilestone(activeCount, 'arquivos');
  };

  const handleAddNote = (note: AppNote) => {
    const updated = [note, ...notes];
    saveNotes(updated);
    showToast(t('noteSaved'), 'success');
    const activeCount = updated.filter(n => !n.trash).length;
    checkMilestone(activeCount, 'notas');
  };

  // Trash & favorite actions for Files/Notes
  const handleToggleFavoriteFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.map(f => f.id === id ? { ...f, favorite: !f.favorite } : f));
  };

  const handleToggleFavoriteNote = (id: number) => {
    saveNotes(notes.map(n => n.id === id ? { ...n, favorite: !n.favorite } : n));
  };

  const handleMoveFileToTrash = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.map(f => f.id === id ? { ...f, trash: true, favorite: false } : f));
    showToast('Arquivo movido para a lixeira.', 'info');
  };

  const handleMoveNoteToTrash = (id: number) => {
    saveNotes(notes.map(n => n.id === id ? { ...n, trash: true, favorite: false } : n));
    showToast('Nota movida para a lixeira.', 'info');
  };

  const handleRestoreFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.map(f => f.id === id ? { ...f, trash: false } : f));
    showToast('Arquivo restaurado.', 'success');
  };

  const handleRestoreNote = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveNotes(notes.map(n => n.id === id ? { ...n, trash: false } : n));
    showToast('Nota restaurada.', 'success');
  };

  const handlePermanentDeleteFile = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveFiles(files.filter(f => f.id !== id));
    showToast('Arquivo excluído permanentemente.', 'error');
  };

  const handlePermanentDeleteNote = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    saveNotes(notes.filter(n => n.id !== id));
    showToast('Nota excluída permanentemente.', 'error');
  };

  const handleEmptyTrash = () => {
    if (confirm('Deseja realmente esvaziar a lixeira? Todos os itens serão apagados definitivamente.')) {
      saveFiles(files.filter(f => !f.trash));
      saveNotes(notes.filter(n => !n.trash));
      showToast('Lixeira esvaziada com sucesso.', 'info');
    }
  };

  // Handlers for Codes
  const handleSaveCode = (code: AppCode) => {
    const existingIndex = codes.findIndex(c => c.id === code.id);
    if (existingIndex >= 0) {
      const updated = [...codes];
      updated[existingIndex] = code;
      saveCodes(updated);
    } else {
      saveCodes([code, ...codes]);
    }
  };

  const handleDeleteCode = (id: string) => {
    saveCodes(codes.filter(c => c.id !== id));
    showToast('Código excluído.', 'info');
  };

  const handleToggleCodeFavorite = (id: string) => {
    saveCodes(codes.map(c => c.id === id ? { ...c, favorite: !c.favorite } : c));
  };

  const handleDuplicateCode = (code: AppCode) => {
    const dup: AppCode = {
      ...code,
      id: 'code_' + Date.now(),
      name: 'Cópia de ' + code.name,
      favorite: false,
      date: new Date().toISOString().split('T')[0]
    };
    saveCodes([dup, ...codes]);
    showToast('Código duplicado com sucesso!', 'success');
  };

  const handleToggleFavoriteFileDirect = (id: number) => {
    saveFiles(files.map(f => f.id === id ? { ...f, favorite: !f.favorite } : f));
  };

  // Handlers for Projects
  const handleSaveProject = (project: AppProject) => {
    const existingIndex = projects.findIndex(p => p.id === project.id);
    if (existingIndex >= 0) {
      const updated = [...projects];
      updated[existingIndex] = project;
      saveProjects(updated);
    } else {
      saveProjects([project, ...projects]);
    }
  };

  const handleDeleteProject = (id: string) => {
    saveProjects(projects.filter(p => p.id !== id));
    showToast('Projeto excluído.', 'info');
  };

  const handleToggleProjectFavorite = (id: string) => {
    saveProjects(projects.map(p => p.id === id ? { ...p, favorite: !p.favorite } : p));
  };

  // Handlers for Games
  const handleSaveGame = (game: AppGame) => {
    const existingIndex = games.findIndex(g => g.id === game.id);
    if (existingIndex >= 0) {
      const updated = [...games];
      updated[existingIndex] = game;
      saveGames(updated);
    } else {
      saveGames([game, ...games]);
    }
  };

  const handleDeleteGame = (id: string) => {
    saveGames(games.filter(g => g.id !== id));
    showToast('Jogo excluído.', 'info');
  };

  const handleToggleGameFavorite = (id: string) => {
    saveGames(games.map(g => g.id === id ? { ...g, favorite: !g.favorite } : g));
  };

  // Handlers for Gallery
  const handleSaveGalleryItem = (item: AppGalleryItem) => {
    saveGallery([item, ...gallery]);
  };

  const handleDeleteGalleryItem = (id: string) => {
    saveGallery(gallery.filter(g => g.id !== id));
    showToast('Imagem removida.', 'info');
  };

  const handleToggleGalleryFavorite = (id: string) => {
    saveGallery(gallery.map(g => g.id === id ? { ...g, favorite: !g.favorite } : g));
  };

  // Handlers for Links
  const handleSaveLink = (link: AppLink) => {
    const existingIndex = links.findIndex(l => l.id === link.id);
    if (existingIndex >= 0) {
      const updated = [...links];
      updated[existingIndex] = link;
      saveLinks(updated);
    } else {
      saveLinks([link, ...links]);
    }
  };

  const handleDeleteLink = (id: string) => {
    saveLinks(links.filter(l => l.id !== id));
    showToast('Link removido.', 'info');
  };

  const handleToggleLinkFavorite = (id: string) => {
    saveLinks(links.map(l => l.id === id ? { ...l, favorite: !l.favorite } : l));
  };

  // Handlers for Studies
  const handleSaveStudy = (study: AppStudy) => {
    const existingIndex = studies.findIndex(s => s.id === study.id);
    if (existingIndex >= 0) {
      const updated = [...studies];
      updated[existingIndex] = study;
      saveStudies(updated);
    } else {
      saveStudies([study, ...studies]);
    }
  };

  const handleDeleteStudy = (id: string) => {
    saveStudies(studies.filter(s => s.id !== id));
    showToast('Item de estudo excluído.', 'info');
  };

  const handleToggleStudyFavorite = (id: string) => {
    saveStudies(studies.map(s => s.id === id ? { ...s, favorite: !s.favorite } : s));
  };

  // Handlers for Ideas
  const handleSaveIdea = (idea: AppIdea) => {
    const existingIndex = ideas.findIndex(i => i.id === idea.id);
    if (existingIndex >= 0) {
      const updated = [...ideas];
      updated[existingIndex] = idea;
      saveIdeas(updated);
    } else {
      saveIdeas([idea, ...ideas]);
    }
  };

  const handleDeleteIdea = (id: string) => {
    saveIdeas(ideas.filter(i => i.id !== id));
    showToast('Ideia removida.', 'info');
  };

  const handleToggleIdeaFavorite = (id: string) => {
    saveIdeas(ideas.map(i => i.id === id ? { ...i, favorite: !i.favorite } : i));
  };

  // Derived counts for sidebar and badges
  const counts = useMemo(() => {
    const activeFiles = files.filter(f => !f.trash);
    const activeNotes = notes.filter(n => !n.trash);
    const favCount = 
      codes.filter(c => c.favorite).length +
      activeFiles.filter(f => f.favorite).length +
      activeNotes.filter(n => n.favorite).length +
      projects.filter(p => p.favorite).length +
      games.filter(g => g.favorite).length +
      gallery.filter(g => g.favorite).length +
      links.filter(l => l.favorite).length +
      studies.filter(s => s.favorite).length +
      ideas.filter(i => i.favorite).length;

    const trashCount = files.filter(f => f.trash).length + notes.filter(n => n.trash).length;

    return {
      codes: codes.length,
      files: activeFiles.length,
      notes: activeNotes.length,
      projects: projects.length,
      games: games.length,
      gallery: gallery.length,
      links: links.length,
      studies: studies.length,
      ideas: ideas.length,
      favorites: favCount,
      trash: trashCount
    };
  }, [codes, files, notes, projects, games, gallery, links, studies, ideas]);

  const [showPresentation, setShowPresentation] = useState(!localStorage.getItem('helloHasSeenPresentation'));

  // Auth gate
  if (!currentUser) {
    return (
      <AnimatePresence mode="wait">
        {showPresentation ? (
          <PresentationScreen 
            key="presentation" 
            onStart={() => {
              setShowPresentation(false);
              localStorage.setItem('helloHasSeenPresentation', 'true');
            }} 
          />
        ) : (
          <motion.div 
            key="auth" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.4 }} 
            className="w-full h-full min-h-screen"
          >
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

  const trashItems = [...files.filter(f => f.trash), ...notes.filter(n => n.trash)].sort((a, b) => Number(b.id) - Number(a.id));

  return (
    <div className="flex min-h-screen bg-[#070709] text-zinc-100 selection:bg-indigo-500 selection:text-white font-sans antialiased">
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Global Search Modal (Ctrl+K) */}
      <GlobalSearchModal
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
        onNavigate={(view) => {
          setCurrentView(view);
          setIsGlobalSearchOpen(false);
        }}
        data={{
          codes,
          notes: notes.filter(n => !n.trash),
          files: files.filter(f => !f.trash),
          projects,
          ideas,
          links,
          studies,
          games
        }}
        t={t}
      />

      {/* Sidebar Navigation */}
      <Sidebar
        currentView={currentView}
        onChangeView={setCurrentView}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        t={t}
        currentUser={currentUser}
        counts={counts}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[260px] transition-all">
        {/* Top Header */}
        <Topbar
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenSearch={() => setIsGlobalSearchOpen(true)}
          language={language}
          onLanguageChange={handleLanguageChange}
          currentTheme={theme}
          onToggleTheme={handleToggleTheme}
          currentUser={currentUser}
          onLogout={handleLogout}
          onChangeView={setCurrentView}
          onOpenNewCode={() => setCurrentView('codigos')}
          onOpenNewNote={() => setIsNoteModalOpen(true)}
          onOpenNewProject={() => setCurrentView('projetos')}
          onOpenNewLink={() => setCurrentView('links')}
          onOpenNewIdea={() => setCurrentView('ideias')}
          onOpenUploadFile={() => setIsUploadModalOpen(true)}
          t={t}
        />

        {/* View Switcher Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {/* 1. Início / Dashboard */}
              {currentView === 'inicio' && (
                <DashboardView
                  currentUser={currentUser}
                  onChangeView={setCurrentView}
                  codes={codes}
                  files={files.filter(f => !f.trash)}
                  notes={notes.filter(n => !n.trash)}
                  projects={projects}
                  ideas={ideas}
                  onOpenNewCode={() => setCurrentView('codigos')}
                  onOpenNewNote={() => setIsNoteModalOpen(true)}
                  onOpenNewProject={() => setCurrentView('projetos')}
                  onOpenUploadFile={() => setIsUploadModalOpen(true)}
                  t={t}
                />
              )}

              {/* 2. Códigos */}
              {currentView === 'codigos' && (
                <CodesView
                  codes={codes}
                  onSaveCode={handleSaveCode}
                  onDeleteCode={handleDeleteCode}
                  onToggleFavorite={handleToggleCodeFavorite}
                  onDuplicateCode={handleDuplicateCode}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 3. Arquivos */}
              {currentView === 'arquivos' && (
                <FilesView
                  files={files}
                  onOpenFileModal={() => setIsUploadModalOpen(true)}
                  onToggleFavorite={handleToggleFavoriteFile}
                  onMoveToTrash={handleMoveFileToTrash}
                  onClickFile={(file) => setViewingItem(file)}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 4. Notas */}
              {currentView === 'notas' && (
                <NotesView
                  notes={notes}
                  onSaveNote={handleAddNote}
                  onMoveToTrash={handleMoveNoteToTrash}
                  onToggleFavorite={handleToggleFavoriteNote}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 5. Projetos */}
              {currentView === 'projetos' && (
                <ProjectsView
                  projects={projects}
                  onSaveProject={handleSaveProject}
                  onDeleteProject={handleDeleteProject}
                  onToggleFavorite={handleToggleProjectFavorite}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 6. Jogos */}
              {currentView === 'jogos' && (
                <GamesView
                  games={games}
                  onSaveGame={handleSaveGame}
                  onDeleteGame={handleDeleteGame}
                  onToggleFavorite={handleToggleGameFavorite}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 7. Galeria */}
              {currentView === 'galeria' && (
                <GalleryView
                  gallery={gallery}
                  onSaveItem={handleSaveGalleryItem}
                  onDeleteItem={handleDeleteGalleryItem}
                  onToggleFavorite={handleToggleGalleryFavorite}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 8. Links */}
              {currentView === 'links' && (
                <LinksView
                  links={links}
                  onSaveLink={handleSaveLink}
                  onDeleteLink={handleDeleteLink}
                  onToggleFavorite={handleToggleLinkFavorite}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 9. Ferramentas / Laboratório */}
              {currentView === 'ferramentas' && (
                <ToolsLabView
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 10. Estudos */}
              {currentView === 'estudos' && (
                <StudiesView
                  studies={studies}
                  onSaveStudy={handleSaveStudy}
                  onDeleteStudy={handleDeleteStudy}
                  onToggleFavorite={handleToggleStudyFavorite}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 11. Ideias */}
              {currentView === 'ideias' && (
                <IdeasView
                  ideas={ideas}
                  onSaveIdea={handleSaveIdea}
                  onDeleteIdea={handleDeleteIdea}
                  onToggleFavorite={handleToggleIdeaFavorite}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 12. Favoritos */}
              {currentView === 'favoritos' && (
                <FavoritesView
                  codes={codes}
                  files={files}
                  notes={notes}
                  projects={projects}
                  games={games}
                  gallery={gallery}
                  links={links}
                  studies={studies}
                  ideas={ideas}
                  onChangeView={setCurrentView}
                  onToggleCodeFavorite={handleToggleCodeFavorite}
                  onToggleFileFavorite={handleToggleFavoriteFileDirect}
                  onToggleNoteFavorite={handleToggleFavoriteNote}
                  onToggleProjectFavorite={handleToggleProjectFavorite}
                  onToggleLinkFavorite={handleToggleLinkFavorite}
                  onToggleIdeaFavorite={handleToggleIdeaFavorite}
                  t={t}
                />
              )}

              {/* 13. Lixeira */}
              {currentView === 'lixeira' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
                        <Trash2 className="text-red-400" size={28} />
                        <span>{t('bin')}</span>
                      </h1>
                      <p className="text-zinc-400 text-sm mt-1">
                        Itens excluídos recentemente
                      </p>
                    </div>

                    {trashItems.length > 0 && (
                      <button
                        onClick={handleEmptyTrash}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 text-xs sm:text-sm font-semibold transition-all cursor-pointer self-start sm:self-auto"
                      >
                        <AlertTriangle size={16} />
                        <span>Esvaziar Lixeira</span>
                      </button>
                    )}
                  </div>

                  {trashItems.length === 0 ? (
                    <div className="rounded-2xl border border-white/[0.08] p-16 text-center bg-zinc-900/30">
                      <Trash2 size={44} className="mx-auto text-zinc-600 mb-3" />
                      <h3 className="text-base font-bold text-zinc-200 mb-1">{t('emptyTrash')}</h3>
                      <p className="text-xs text-zinc-400">Nenhum arquivo ou nota excluída recentemente.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {trashItems.map(item => (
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
                  )}
                </div>
              )}

              {/* 14. Perfil */}
              {currentView === 'perfil' && (
                <ProfileView
                  currentUser={currentUser}
                  onUpdateProfile={handleUpdateUser}
                  stats={{
                    codes: counts.codes,
                    files: counts.files,
                    notes: counts.notes,
                    projects: counts.projects,
                    ideas: counts.ideas,
                  }}
                  showToast={showToast}
                  t={t}
                />
              )}

              {/* 15. Configurações */}
              {currentView === 'configuracoes' && (
                <div className="max-w-4xl mx-auto space-y-6">
                  <SettingsScreen
                    language={language}
                    onLanguageChange={handleLanguageChange}
                    onLogout={handleLogout}
                    currentUser={currentUser}
                    onUpdateUser={handleUpdateUser}
                    t={t}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Action Modals */}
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
