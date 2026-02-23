export interface User {
  cpf: string; // Used as ID and Username
  name: string;
  active: boolean;
  plan?: 'basic' | 'diamond';
}

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  duration?: string; // e.g., "15:30"
  videoEmbedId?: string; // Google Drive File ID
  videoUrl?: string; // Link direto MP4
  youtubeId?: string; // ID do vídeo do YouTube (Novo)
  materialLink?: string; // External link for PDF/Resource
  locked?: boolean;
}

export interface Module {
  id: string;
  title: string;
  label?: string; // Optional custom label (e.g. "Bônus", "Exclusivo") instead of "Módulo X"
  description?: string;
  lessons: Lesson[];
}

export interface AppConfig {
  platformName: string;
  supportEmail: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  suggestedPrice?: number;
  unit?: string; // Optional unit (e.g., "/peça", "/kit")
  image: string;
  category: string;
  features: string[];
}