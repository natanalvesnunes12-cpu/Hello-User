export interface AppFile {
  id: number;
  name: string;
  size: number;
  type: string;
  data: string;
  password?: string;
  favorite: boolean;
  trash: boolean;
  date: string;
}

export interface AppNote {
  id: number;
  title: string;
  content: string;
  password?: string;
  favorite: boolean;
  trash: boolean;
  date: string;
}

export type ViewState = 'inicio' | 'arquivos' | 'favoritos' | 'lixeira' | 'configuracoes';
