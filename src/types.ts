export interface AppFile {
  id: number;
  name: string;
  size: number;
  type: string;
  data: string;
  category?: string;
  folder?: string;
  password?: string;
  favorite: boolean;
  trash: boolean;
  date: string;
}

export interface AppNote {
  id: number;
  title: string;
  content: string;
  category?: string;
  pinned?: boolean;
  password?: string;
  favorite: boolean;
  trash: boolean;
  date: string;
}

export type CodeLanguage = 
  | 'HTML' 
  | 'CSS' 
  | 'JavaScript' 
  | 'Python' 
  | 'SQL' 
  | 'C++' 
  | 'C#' 
  | 'Java' 
  | 'JSON' 
  | 'XML' 
  | 'Markdown' 
  | 'Outro';

export interface AppCode {
  id: string;
  name: string;
  language: CodeLanguage;
  code: string;
  description?: string;
  tags: string[];
  favorite: boolean;
  date: string;
}

export type ProjectStatus = 'Em andamento' | 'Concluído' | 'Pausado' | 'Ideia';

export interface AppProject {
  id: string;
  name: string;
  description: string;
  image?: string;
  status: ProjectStatus;
  category: string;
  date: string;
  links?: { title: string; url: string }[];
  relatedFiles?: string[];
  relatedCodes?: string[];
  favorite: boolean;
}

export interface AppGame {
  id: string;
  name: string;
  description: string;
  image?: string;
  engine: string;
  genre: string;
  status: string;
  playUrl?: string;
  links?: { title: string; url: string }[];
  favorite: boolean;
  date: string;
}

export interface AppGalleryItem {
  id: string;
  title: string;
  url: string;
  category: string;
  favorite: boolean;
  date: string;
}

export interface AppLink {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  favorite: boolean;
  date: string;
}

export type StudyType = 'Matéria' | 'Resumo' | 'Anotação' | 'Exercício' | 'Conteúdo' | 'Projeto';

export interface AppStudy {
  id: string;
  subject: string;
  topic: string;
  type: StudyType;
  content: string;
  date: string;
  favorite: boolean;
}

export type IdeaCategory = 'Sites' | 'Apps' | 'Jogos' | 'Música' | 'Design' | 'IA' | 'Negócios' | 'Vídeos & Mídia' | 'Geral' | 'Outros';
export type IdeaPriority = 'Baixa' | 'Média' | 'Alta';
export type IdeaStatus = 'Nova' | 'Em análise' | 'Em desenvolvimento' | 'Aprovada' | 'Arquivada' | 'Concluída';

export interface AppIdea {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: IdeaPriority;
  status: IdeaStatus;
  favorite: boolean;
  date: string;
}

export interface AppUser {
  id: string;
  name: string;
  email?: string;
  photo?: string;
  bio?: string;
  role?: string;
  skills?: string[];
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  isGuest?: boolean;
}

export type UserProfile = AppUser;

export interface ToastNotification {
  id: string;
  message: string;
  type?: 'success' | 'warning' | 'error' | 'info';
}

export type ViewState = 
  | 'inicio' 
  | 'codigos' 
  | 'arquivos' 
  | 'notas' 
  | 'projetos' 
  | 'jogos' 
  | 'galeria' 
  | 'links' 
  | 'ferramentas' 
  | 'estudos' 
  | 'ideias' 
  | 'favoritos' 
  | 'lixeira' 
  | 'configuracoes' 
  | 'perfil';
