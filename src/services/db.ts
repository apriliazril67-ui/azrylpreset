import { Preset, User, SystemStats } from '../types';
import { INITIAL_PRESETS } from '../data/initialPresets';
import { db } from './firebase';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  deleteDoc, 
  increment,
  onSnapshot
} from 'firebase/firestore';

const PRESETS_STORAGE_KEY = 'azryl_am_presets_v2';
const USERS_STORAGE_KEY = 'azryl_am_users_v2';
const CREDENTIALS_STORAGE_KEY = 'azryl_am_creds_v2';
const CURRENT_USER_KEY = 'azryl_am_current_user_v2';

// Initial Users
const INITIAL_USERS: User[] = [
  {
    uid: 'admin-001',
    username: 'azryl',
    role: 'admin',
    createdAt: '2026-08-01T00:00:00Z',
    avatarSeed: 'azryl_lead'
  },
  {
    uid: 'admin-002',
    username: 'admin',
    role: 'admin',
    createdAt: '2026-08-01T00:00:00Z',
    avatarSeed: 'admin_sys'
  },
  {
    uid: 'user-001',
    username: 'editor_kane',
    role: 'user',
    createdAt: '2026-08-20T10:00:00Z',
    avatarSeed: 'editor_kane'
  }
];

export function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return `sha256_mock_${Math.abs(hash).toString(16)}_${password.length}`;
}

const DEFAULT_CREDENTIALS: Record<string, string> = {
  'azryl': hashPassword('azryl123'),
  'admin': hashPassword('admin123'),
  'editor_kane': hashPassword('user123')
};

// -------------------------------------------------------------
// IN-MEMORY MASTER CACHE (GUARANTEES IMMEDIATE SYNCHRONOUS UPDATES)
// -------------------------------------------------------------
let cachedPresets: Preset[] = loadInitialPresets();
let cachedUsers: User[] = loadInitialUsers();

function loadInitialPresets(): Preset[] {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY) || localStorage.getItem('azryl_am_presets_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[Storage] Error loading presets from localStorage:', err);
  }
  return [...INITIAL_PRESETS];
}

function loadInitialUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY) || localStorage.getItem('azryl_am_users_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[Storage] Error loading users from localStorage:', err);
  }
  return [...INITIAL_USERS];
}

function getStoredCredentials(): Record<string, string> {
  try {
    const data = localStorage.getItem(CREDENTIALS_STORAGE_KEY) || localStorage.getItem('azryl_am_creds_v1');
    if (!data) {
      localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(DEFAULT_CREDENTIALS));
      return { ...DEFAULT_CREDENTIALS };
    }
    const parsed = JSON.parse(data);
    return { ...DEFAULT_CREDENTIALS, ...parsed };
  } catch {
    return { ...DEFAULT_CREDENTIALS };
  }
}

function saveStoredCredentials(creds: Record<string, string>): void {
  try {
    localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(creds));
  } catch (err) {
    console.error('Failed to save credentials to localStorage:', err);
  }
}

/**
 * Quota-Safe LocalStorage Persistence
 * Prevents QuotaExceededError when large video Data URLs are included.
 */
function persistPresetsSafely(presets: Preset[]): void {
  try {
    localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(presets));
  } catch (quotaErr) {
    console.warn('[Storage] LocalStorage quota limit reached. Sanitizing oversized video payloads for cache...', quotaErr);
    try {
      const sanitized = presets.map(p => {
        if (p.videoUrl && p.videoUrl.startsWith('data:') && p.videoUrl.length > 100000) {
          return {
            ...p,
            videoUrl: p.videoUrl.slice(0, 500) + '...' // truncate for storage only, memory keeps full
          };
        }
        return p;
      });
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(sanitized));
    } catch (fallbackErr) {
      console.error('[Storage] Critical storage error, memory cache active:', fallbackErr);
    }
  }
}

function persistUsersSafely(users: User[]): void {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (err) {
    console.error('Failed to save users to localStorage:', err);
  }
}

// -------------------------------------------------------------
// REALTIME SUBSCRIBER & BROADCAST ENGINE
// -------------------------------------------------------------
type PresetListener = (presets: Preset[]) => void;
const presetListeners: Set<PresetListener> = new Set();

let broadcastChannel: BroadcastChannel | null = null;
try {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    broadcastChannel = new BroadcastChannel('azryl_presets_broadcast_channel');
    broadcastChannel.onmessage = (event) => {
      if (event.data?.type === 'PRESETS_SYNC' && Array.isArray(event.data?.presets)) {
        cachedPresets = event.data.presets;
        persistPresetsSafely(cachedPresets);
        notifyListeners(cachedPresets);
      }
    };
  }
} catch (e) {
  console.warn('BroadcastChannel not available:', e);
}

function notifyListeners(presets: Preset[]): void {
  presetListeners.forEach(listener => {
    try {
      listener([...presets]);
    } catch (err) {
      console.error('Error notifying preset listener:', err);
    }
  });
}

function broadcastUpdate(presets: Preset[]): void {
  notifyListeners(presets);
  try {
    broadcastChannel?.postMessage({
      type: 'PRESETS_SYNC',
      presets,
      timestamp: Date.now()
    });
  } catch {
    // Ignore cross-tab broadcast errors
  }
}

/**
 * Prepares a preset document for Cloud Firestore by ensuring it doesn't exceed 1MB limit.
 */
function sanitizeForFirestore(preset: Preset): Record<string, any> {
  const payload: Record<string, any> = { ...preset };
  // If videoUrl is a huge data URL (> 600KB), don't send raw base64 to avoid Firestore document 1MB limit
  if (payload.videoUrl && typeof payload.videoUrl === 'string' && payload.videoUrl.startsWith('data:') && payload.videoUrl.length > 600000) {
    payload.videoUrl = ''; // Leave videoUrl blank in cloud if local video is too large, but thumbnail is stored
    payload.hasLocalVideo = true;
  }
  return payload;
}

// -------------------------------------------------------------
// FIRESTORE LIVE REAL-TIME SYNCHRONIZATION
// -------------------------------------------------------------
let isFirestoreInitialized = false;

function initFirestoreRealtimeSync(): void {
  if (!db || isFirestoreInitialized) return;
  isFirestoreInitialized = true;

  try {
    const presetsCol = collection(db, 'presets');

    // Setup real-time listener (onSnapshot) for Presets
    onSnapshot(presetsCol, (snapshot) => {
      if (!snapshot.empty) {
        const firestoreList: Preset[] = [];
        snapshot.forEach(docSnap => {
          const data = docSnap.data() as Preset;
          firestoreList.push({
            ...data,
            id: data.id || docSnap.id
          });
        });

        // Merge firestore list with local cached list so no local video is lost
        const mergedMap = new Map<string, Preset>();
        
        // 1. Put firestore presets
        firestoreList.forEach(p => mergedMap.set(p.id, p));

        // 2. Overlay local presets (preserve full local video if firestore was sanitized)
        cachedPresets.forEach(localP => {
          if (mergedMap.has(localP.id)) {
            const cloudP = mergedMap.get(localP.id)!;
            mergedMap.set(localP.id, {
              ...cloudP,
              videoUrl: (cloudP.videoUrl && !cloudP.videoUrl.includes('...')) ? cloudP.videoUrl : (localP.videoUrl || cloudP.videoUrl)
            });
          } else {
            // New local preset not yet in Firestore snapshot
            mergedMap.set(localP.id, localP);
          }
        });

        const mergedPresets = Array.from(mergedMap.values());
        mergedPresets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        cachedPresets = mergedPresets;
        persistPresetsSafely(cachedPresets);
        broadcastUpdate(cachedPresets);
      } else {
        // Seed initial presets to Firestore if empty
        console.log('[Firestore] Presets collection is empty. Seeding initial presets to cloud...');
        cachedPresets.forEach(p => {
          setDoc(doc(db!, 'presets', p.id), sanitizeForFirestore(p), { merge: true }).catch(() => {});
        });
      }
    }, (error) => {
      console.warn('[Firestore] Presets listener notice (local storage active):', error);
    });

    // Setup real-time listener for Users
    const usersCol = collection(db, 'users');
    onSnapshot(usersCol, (snapshot) => {
      if (!snapshot.empty) {
        const firestoreUsers: User[] = [];
        snapshot.forEach(docSnap => {
          const data = docSnap.data() as User;
          firestoreUsers.push({
            uid: data.uid || docSnap.id,
            username: data.username || docSnap.id,
            role: data.role || 'user',
            createdAt: data.createdAt || new Date().toISOString(),
            avatarSeed: data.avatarSeed || data.username || docSnap.id
          });
        });
        cachedUsers = firestoreUsers;
        persistUsersSafely(cachedUsers);
      }
    }, (error) => {
      console.warn('[Firestore] Users listener notice:', error);
    });

  } catch (err) {
    console.warn('[Firestore] Init error:', err);
  }
}

initFirestoreRealtimeSync();

// -------------------------------------------------------------
// PRESET SERVICE OPERATIONS
// -------------------------------------------------------------
export const presetService = {
  /**
   * Subscribe to real-time preset updates across components and tabs
   */
  subscribe: (callback: PresetListener): (() => void) => {
    presetListeners.add(callback);
    callback([...cachedPresets]);
    return () => {
      presetListeners.delete(callback);
    };
  },

  getAllPresets: (includeUnpublished = false): Preset[] => {
    if (includeUnpublished) return [...cachedPresets];
    return cachedPresets.filter(p => p.published !== false);
  },

  getPresetById: (id: string): Preset | undefined => {
    return cachedPresets.find(p => p.id === id);
  },

  addPreset: (newPreset: Omit<Preset, 'id' | 'createdAt' | 'updatedAt' | 'downloadCount'>): Preset => {
    const id = `preset-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const now = new Date().toISOString();
    
    const preset: Preset = {
      ...newPreset,
      id,
      downloadCount: 0,
      published: newPreset.published !== undefined ? newPreset.published : true,
      createdAt: now,
      updatedAt: now
    };

    // 1. Immediately update in-memory cache
    cachedPresets = [preset, ...cachedPresets.filter(p => p.id !== id)];
    
    // 2. Persist locally
    persistPresetsSafely(cachedPresets);
    
    // 3. Broadcast to all active listeners and components
    broadcastUpdate(cachedPresets);

    // 4. Save to Cloud Firestore
    if (db) {
      setDoc(doc(db, 'presets', id), sanitizeForFirestore(preset), { merge: true }).catch(err => {
        console.warn('[Firestore] Preset cloud save error (local saved):', err);
      });
    }

    return preset;
  },

  updatePreset: (id: string, updates: Partial<Preset>): Preset => {
    const index = cachedPresets.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error(`Preset with ID ${id} tidak ditemukan`);
    }

    const updated: Preset = {
      ...cachedPresets[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    // 1. Immediately update in-memory cache
    cachedPresets[index] = updated;
    
    // 2. Persist locally
    persistPresetsSafely(cachedPresets);
    
    // 3. Broadcast to all active listeners and components
    broadcastUpdate(cachedPresets);

    // 4. Update in Cloud Firestore
    if (db) {
      setDoc(doc(db, 'presets', id), sanitizeForFirestore(updated), { merge: true }).catch(err => {
        console.warn('[Firestore] Preset cloud update error (local updated):', err);
      });
    }

    return updated;
  },

  deletePreset: (id: string): boolean => {
    const prevLength = cachedPresets.length;
    cachedPresets = cachedPresets.filter(p => p.id !== id);
    
    if (cachedPresets.length === prevLength) return false;

    // 1. Persist locally
    persistPresetsSafely(cachedPresets);
    
    // 2. Broadcast to all active listeners and components
    broadcastUpdate(cachedPresets);

    // 3. Delete in Cloud Firestore
    if (db) {
      deleteDoc(doc(db, 'presets', id)).catch(err => {
        console.warn('[Firestore] Preset delete cloud error:', err);
      });
    }

    return true;
  },

  incrementDownload: (id: string): number => {
    const preset = cachedPresets.find(p => p.id === id);
    if (preset) {
      preset.downloadCount = (preset.downloadCount || 0) + 1;
      persistPresetsSafely(cachedPresets);
      broadcastUpdate(cachedPresets);

      if (db) {
        setDoc(doc(db, 'presets', id), {
          downloadCount: increment(1)
        }, { merge: true }).catch(() => {});
      }

      return preset.downloadCount;
    }
    return 0;
  },

  getStats: (): SystemStats => {
    const totalDownloads = cachedPresets.reduce((sum, p) => sum + (p.downloadCount || 0), 0);
    const totalVideos = cachedPresets.filter(p => !!p.videoUrl && p.videoUrl.trim() !== '').length;

    return {
      totalPresets: cachedPresets.length,
      totalUsers: cachedUsers.length,
      totalDownloads,
      totalVideos
    };
  },

  resetToDefault: (): void => {
    cachedPresets = [...INITIAL_PRESETS];
    persistPresetsSafely(cachedPresets);
    broadcastUpdate(cachedPresets);
    if (db) {
      INITIAL_PRESETS.forEach(p => {
        setDoc(doc(db!, 'presets', p.id), sanitizeForFirestore(p), { merge: true }).catch(() => {});
      });
    }
  }
};

// -------------------------------------------------------------
// AUTH OPERATIONS
// -------------------------------------------------------------
export const authService = {
  getCurrentUser: (): User | null => {
    try {
      const data = localStorage.getItem(CURRENT_USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  login: async (username: string, passwordPlain: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    await new Promise(r => setTimeout(r, 200));

    const cleanUsername = username.trim().toLowerCase();
    if (!cleanUsername) {
      return { success: false, error: 'Username tidak boleh kosong' };
    }
    if (!passwordPlain) {
      return { success: false, error: 'Password tidak boleh kosong' };
    }

    // 1. Check Firestore database first
    if (db) {
      try {
        const userDocRef = doc(db, 'users', cleanUsername);
        const userSnap = await getDoc(userDocRef);
        if (userSnap.exists()) {
          const userData = userSnap.data() as User & { passwordHash?: string };
          const incomingHash = hashPassword(passwordPlain);
          if (userData.passwordHash && userData.passwordHash !== incomingHash) {
            return { success: false, error: 'Password salah! Periksa kembali huruf besar/kecil' };
          }
          const loggedUser: User = {
            uid: userData.uid || `usr-${cleanUsername}`,
            username: userData.username || cleanUsername,
            role: userData.role || (cleanUsername === 'azryl' || cleanUsername === 'admin' ? 'admin' : 'user'),
            createdAt: userData.createdAt || new Date().toISOString(),
            avatarSeed: userData.avatarSeed || cleanUsername
          };
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(loggedUser));
          return { success: true, user: loggedUser };
        }
      } catch (err) {
        console.warn('Firestore login fallback to local cache:', err);
      }
    }

    // 2. Fallback to local storage credentials
    const user = cachedUsers.find(u => u.username.toLowerCase() === cleanUsername);

    if (!user) {
      return { success: false, error: 'Username tidak terdaftar di sistem AZRYL' };
    }

    const creds = getStoredCredentials();
    const expectedHash = creds[cleanUsername];
    const incomingHash = hashPassword(passwordPlain);

    if (expectedHash && expectedHash !== incomingHash) {
      return { success: false, error: 'Password salah! Periksa kembali huruf besar/kecil' };
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true, user };
  },

  register: async (username: string, passwordPlain: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    await new Promise(r => setTimeout(r, 200));

    const cleanUsername = username.trim().toLowerCase();
    if (cleanUsername.length < 3) {
      return { success: false, error: 'Username minimal 3 karakter' };
    }
    if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
      return { success: false, error: 'Username hanya boleh huruf, angka, dan underscore (_)' };
    }
    if (passwordPlain.length < 4) {
      return { success: false, error: 'Password minimal 4 karakter' };
    }

    // 1. Check Cloud Firestore for existing user
    if (db) {
      try {
        const userDocRef = doc(db, 'users', cleanUsername);
        const userSnap = await getDoc(userDocRef);
        if (userSnap.exists()) {
          return { success: false, error: 'Username sudah digunakan di database Firebase, pilih username lain' };
        }
      } catch (err) {
        console.warn('Firestore duplicate check notice:', err);
      }
    }

    if (cachedUsers.some(u => u.username.toLowerCase() === cleanUsername)) {
      return { success: false, error: 'Username sudah digunakan, pilih username lain' };
    }

    const isFirstAdmin = cleanUsername === 'azryl' || cleanUsername === 'admin';
    const pwdHash = hashPassword(passwordPlain);
    const newUser: User = {
      uid: `usr-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      username: cleanUsername,
      role: isFirstAdmin ? 'admin' : 'user',
      createdAt: new Date().toISOString(),
      avatarSeed: cleanUsername
    };

    // 2. Save directly to Cloud Firestore collection 'users'
    if (db) {
      try {
        const firestoreData = {
          uid: newUser.uid,
          username: cleanUsername,
          role: newUser.role,
          passwordHash: pwdHash,
          createdAt: newUser.createdAt,
          registeredAt: new Date().toISOString()
        };
        await setDoc(doc(db, 'users', cleanUsername), firestoreData, { merge: true });
        console.log(`[Firebase] User '${cleanUsername}' berhasil disimpan ke Firestore!`);
      } catch (err) {
        console.error('Firebase Firestore save user error:', err);
      }
    }

    // 3. Save to local cache
    const creds = getStoredCredentials();
    creds[cleanUsername] = pwdHash;
    saveStoredCredentials(creds);

    cachedUsers = [...cachedUsers, newUser];
    persistUsersSafely(cachedUsers);

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return { success: true, user: newUser };
  },

  logout: (): void => {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};
