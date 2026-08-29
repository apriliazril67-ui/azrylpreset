import { Preset, AdminStats } from '../types';

const PRESETS_STORAGE_KEY = 'azryl_am_presets_v2';

const INITIAL_PRESETS: Preset[] = [
  {
    id: 'preset-001',
    name: 'Velocity Mengkane Full Bass V4',
    description: 'Preset velocity shake super smooth dengan color grading neon dark dan transisi beat bass drop rapat.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/velocity_mengkane_v4',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_001',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80',
    category: 'Velocity',
    published: true,
    createdAt: '2026-08-28T12:00:00Z',
    updatedAt: '2026-08-28T12:00:00Z',
    downloadCount: 8420,
    viewCount: 24100,
    featured: true,
    authorName: 'AZRYL AM',
    fileSize: '4.8 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-002',
    name: 'Jedag Jedug Sound Kane FYP TikTok',
    description: 'Preset JJ tipis khas editor berkelas, zoom in/out snappy, flash putih subtle, dan beat sync presisi.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/jj_sound_kane_fyp',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_002',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    category: 'Jedag Jedug',
    published: true,
    createdAt: '2026-08-27T09:30:00Z',
    updatedAt: '2026-08-27T09:30:00Z',
    downloadCount: 12580,
    viewCount: 38200,
    featured: true,
    authorName: 'AZRYL AM',
    fileSize: '3.9 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-003',
    name: '3D Smooth Camera Cube Rotation',
    description: 'Efek rotasi kubus 3D realistis dengan motion blur natural, null layer camera controller, dan shadow 3D.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/3d_smooth_camera_cube',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_003',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    category: '3D Smooth',
    published: true,
    createdAt: '2026-08-26T15:20:00Z',
    updatedAt: '2026-08-26T15:20:00Z',
    downloadCount: 6310,
    viewCount: 19400,
    featured: true,
    authorName: 'AZRYL AM',
    fileSize: '4.9 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-004',
    name: 'Cyberpunk Neon Color Grading CC',
    description: 'Preset color correction warna biru tosca dan magenta cyberpunk, glow highlight dan contrast cinematic.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/cyberpunk_neon_cc',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_004',
    thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&auto=format&fit=crop&q=80',
    category: 'Color Grading',
    published: true,
    createdAt: '2026-08-25T11:00:00Z',
    updatedAt: '2026-08-25T11:00:00Z',
    downloadCount: 5120,
    viewCount: 14700,
    featured: false,
    authorName: 'AZRYL AM',
    fileSize: '2.1 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-005',
    name: 'Cinematic Typography Lyrics Glow',
    description: 'Animasi teks lirik bergerak halus dengan efek glitch digital, chromatic aberration, dan partikel debu.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/typography_lyrics_glow',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_005',
    thumbnail: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&auto=format&fit=crop&q=80',
    category: 'Typography',
    published: true,
    createdAt: '2026-08-24T08:15:00Z',
    updatedAt: '2026-08-24T08:15:00Z',
    downloadCount: 4290,
    viewCount: 11200,
    featured: false,
    authorName: 'AZRYL AM',
    fileSize: '3.4 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-006',
    name: 'Aesthetic Soft Warm Sunset Glow',
    description: 'Vibes senja estetik dengan tone hangat pastel, blur lens flare halus, dan grain film retro 90s.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/aesthetic_sunset_glow',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_006',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
    category: 'Aesthetic',
    published: true,
    createdAt: '2026-08-23T14:40:00Z',
    updatedAt: '2026-08-23T14:40:00Z',
    downloadCount: 7850,
    viewCount: 22800,
    featured: false,
    authorName: 'AZRYL AM',
    fileSize: '3.7 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-007',
    name: 'Optical Seamless Wipe Transitions',
    description: 'Paket transisi seamless geser cepat kiri/kanan/atas/bawah dengan kurva ease-out natural.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/optical_wipe_trans',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_007',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    category: 'Transitions',
    published: true,
    createdAt: '2026-08-22T10:00:00Z',
    updatedAt: '2026-08-22T10:00:00Z',
    downloadCount: 3910,
    viewCount: 9600,
    featured: false,
    authorName: 'AZRYL AM',
    fileSize: '4.1 MB',
    fps: '60 FPS',
    ratio: '9:16'
  },
  {
    id: 'preset-008',
    name: 'Ultra Slowmo Twixtor Smooth 120FPS',
    description: 'Efek slow motion optical flow super lembut tanpa patah-patah dengan motion blur adaptif.',
    videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    download5mb: 'https://alight.link/ultra_slowmo_twixtor',
    downloadXml: 'https://drive.google.com/uc?export=download&id=preset_xml_008',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    category: 'Slowmo Effect',
    published: true,
    createdAt: '2026-08-21T16:30:00Z',
    updatedAt: '2026-08-21T16:30:00Z',
    downloadCount: 6720,
    viewCount: 18300,
    featured: false,
    authorName: 'AZRYL AM',
    fileSize: '4.5 MB',
    fps: '60 FPS',
    ratio: '9:16'
  }
];

function getStoredPresets(): Preset[] {
  try {
    const data = localStorage.getItem(PRESETS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(INITIAL_PRESETS));
      return INITIAL_PRESETS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_PRESETS;
  }
}

function saveStoredPresets(presets: Preset[]): void {
  try {
    localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(presets));
  } catch (err) {
    console.error('Failed to save presets:', err);
  }
}

export const presetService = {
  getAllPresets: (includeUnpublished = false): Preset[] => {
    const presets = getStoredPresets();
    if (includeUnpublished) return presets;
    return presets.filter(p => p.published);
  },

  getPresetById: (id: string): Preset | undefined => {
    const presets = getStoredPresets();
    return presets.find(p => p.id === id);
  },

  createPreset: (newPreset: Omit<Preset, 'id' | 'createdAt' | 'updatedAt' | 'downloadCount' | 'viewCount'>): Preset => {
    const presets = getStoredPresets();
    const id = `preset-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const now = new Date().toISOString();

    const preset: Preset = {
      ...newPreset,
      id,
      downloadCount: 0,
      viewCount: 0,
      createdAt: now,
      updatedAt: now
    };

    presets.unshift(preset);
    saveStoredPresets(presets);
    return preset;
  },

  addPreset: (newPreset: Omit<Preset, 'id' | 'createdAt' | 'updatedAt' | 'downloadCount' | 'viewCount'>): Preset => {
    return presetService.createPreset(newPreset);
  },

  updatePreset: (id: string, updates: Partial<Preset>): Preset => {
    const presets = getStoredPresets();
    const index = presets.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Preset tidak ditemukan');

    const updated: Preset = {
      ...presets[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    presets[index] = updated;
    saveStoredPresets(presets);
    return updated;
  },

  deletePreset: (id: string): boolean => {
    const presets = getStoredPresets();
    const filtered = presets.filter(p => p.id !== id);
    if (filtered.length === presets.length) return false;
    saveStoredPresets(filtered);
    return true;
  },

  togglePublish: (id: string): Preset => {
    const presets = getStoredPresets();
    const index = presets.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Preset tidak ditemukan');

    const updated = {
      ...presets[index],
      published: !presets[index].published,
      updatedAt: new Date().toISOString()
    };
    presets[index] = updated;
    saveStoredPresets(presets);
    return updated;
  },

  incrementDownload: (id: string): number => {
    const presets = getStoredPresets();
    const preset = presets.find(p => p.id === id);
    if (preset) {
      preset.downloadCount = (preset.downloadCount || 0) + 1;
      saveStoredPresets(presets);
      return preset.downloadCount;
    }
    return 0;
  },

  incrementView: (id: string): number => {
    const presets = getStoredPresets();
    const preset = presets.find(p => p.id === id);
    if (preset) {
      preset.viewCount = (preset.viewCount || 0) + 1;
      saveStoredPresets(presets);
      return preset.viewCount;
    }
    return 0;
  },

  getStats: (): AdminStats => {
    const presets = getStoredPresets();
    const totalDownloads = presets.reduce((sum, p) => sum + (p.downloadCount || 0), 0);
    const totalVideos = presets.filter(p => !!p.videoUrl).length;
    const publishedPresets = presets.filter(p => p.published).length;
    const draftPresets = presets.filter(p => !p.published).length;

    // Read users count
    let totalUsers = 3;
    try {
      const usersData = localStorage.getItem('azryl_am_users_v2');
      if (usersData) {
        totalUsers = JSON.parse(usersData).length;
      }
    } catch {}

    return {
      totalPresets: presets.length,
      totalUsers,
      totalDownloads,
      totalVideos,
      publishedPresets,
      draftPresets
    };
  }
};
