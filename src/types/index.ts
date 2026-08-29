export type UserRole = 'admin' | 'user';

export interface User {
  uid: string;
  username: string;
  role: UserRole;
  createdAt: string;
  lastLogin?: string;
  avatarUrl?: string;
  avatarSeed?: string;
}

export type UserProfile = User;

export type PresetCategory = 
  | 'Velocity'
  | 'Jedag Jedug'
  | 'Slowmo'
  | 'Color Grading'
  | 'Cinematic'
  | 'Typography'
  | '3D Box'
  | 'Anime/AMV'
  | 'Lainnya'
  | string;

export interface Preset {
  id: string;
  name: string;
  description: string;
  videoUrl: string;
  download5mb: string;
  downloadXml: string;
  thumbnail: string;
  category: PresetCategory;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  downloadCount: number;
  viewCount?: number;
  featured?: boolean;
  fps?: string;
  soundName?: string;
  ratio?: string;
  fileSize?: string;
  authorName?: string;
}

export interface SystemStats {
  totalPresets: number;
  totalUsers: number;
  totalDownloads: number;
  totalVideos: number;
  publishedPresets?: number;
  draftPresets?: number;
}

export type AdminStats = SystemStats;

export interface PromoConfig {
  title: string;
  subtitle: string;
  badge: string;
  price: string;
  orderUrl: string;
  whatsappChannelUrl: string;
}
