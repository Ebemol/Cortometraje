import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from 'react';
import { initialTexts } from './content';

const STORAGE_KEY = 'album_lo_que_queda_despues_v2';

/** undefined = usar el valor por defecto · null = quitado · string = valor subido */
type MediaMap = Record<string, string | null>;

interface SavedState {
  texts?: Record<string, string>;
  photos?: MediaMap;
  videos?: MediaMap;
}

interface Lightbox {
  src: string;
  label: string;
}

interface EditorContextValue {
  texts: Record<string, string>;
  photos: MediaMap;
  videos: MediaMap;
  editing: boolean;
  authorEnabled: boolean;
  lightbox: Lightbox | null;
  toggleEditing: () => void;
  setText: (key: string, value: string) => void;
  pickPhoto: (slot: string) => void;
  removePhoto: (slot: string) => void;
  askVideo: (slot: string) => void;
  removeVideo: (slot: string) => void;
  openLightbox: (src: string, label: string) => void;
  closeLightbox: () => void;
}

const EditorContext = createContext<EditorContextValue | null>(null);

export function useEditor(): EditorContextValue {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error('useEditor debe usarse dentro de <EditorProvider>');
  return ctx;
}

function loadSaved(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedState) : {};
  } catch {
    return {};
  }
}

/** Convierte enlaces de Google Drive / Vimeo en URLs embebibles. */
function toEmbedUrl(input: string): string {
  const url = input.trim();
  const gdFile = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  const gdId = url.match(/[?&]id=([A-Za-z0-9_-]+)/);
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (gdFile) return `https://drive.google.com/file/d/${gdFile[1]}/preview`;
  if (url.includes('drive.google.com') && gdId) return `https://drive.google.com/file/d/${gdId[1]}/preview`;
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
}

export function resolveMedia(map: MediaMap, slot: string, fallback?: string): string | undefined {
  const value = map[slot];
  if (value === undefined) return fallback;
  return value ?? undefined;
}

export function EditorProvider({ children }: { children: ReactNode }) {
  const saved = useMemo(loadSaved, []);
  const [texts, setTexts] = useState<Record<string, string>>({ ...initialTexts, ...saved.texts });
  const [photos, setPhotos] = useState<MediaMap>(saved.photos ?? {});
  const [videos, setVideos] = useState<MediaMap>(saved.videos ?? {});
  const [editing, setEditing] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);
  const [authorEnabled, setAuthorEnabled] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('editar') === '1' || params.get('admin') === '1';
  });

  const photoInput = useRef<HTMLInputElement>(null);
  const activeSlot = useRef<string | null>(null);

  // Persistencia
// Persistencia
useEffect(() => {
  const textOverrides = Object.fromEntries(
    Object.entries(texts).filter(([k, v]) => v !== initialTexts[k]),
  );
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ texts: textOverrides, photos, videos }));
  } catch {
    /* cuota llena o storage bloqueado */
  }
}, [texts, photos, videos]);

  // Ctrl/Cmd + Shift + E → mostrar/ocultar botón de edición
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        setAuthorEnabled((v) => !v);
      }
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const setText = useCallback((key: string, value: string) => {
    setTexts((prev) => (prev[key] === value ? prev : { ...prev, [key]: value }));
  }, []);

  const pickPhoto = useCallback((slot: string) => {
    activeSlot.current = slot;
    photoInput.current?.click();
  }, []);

  const onPhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const slot = activeSlot.current;
    e.target.value = '';
    if (!file || !slot) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotos((prev) => ({ ...prev, [slot]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = useCallback((slot: string) => {
    setPhotos((prev) => ({ ...prev, [slot]: null }));
  }, []);

  const askVideo = useCallback((slot: string) => {
    const url = window.prompt('Pega un enlace de Google Drive o Vimeo:');
    if (!url) return;
    setVideos((prev) => ({ ...prev, [slot]: toEmbedUrl(url) }));
  }, []);

  const removeVideo = useCallback((slot: string) => {
    setVideos((prev) => ({ ...prev, [slot]: null }));
  }, []);

  const value: EditorContextValue = {
    texts,
    photos,
    videos,
    editing,
    authorEnabled,
    lightbox,
    toggleEditing: () => setEditing((v) => !v),
    setText,
    pickPhoto,
    removePhoto,
    askVideo,
    removeVideo,
    openLightbox: (src, label) => setLightbox({ src, label }),
    closeLightbox: () => setLightbox(null),
  };

  return (
    <EditorContext.Provider value={value}>
      {children}
      <input ref={photoInput} type="file" accept="image/*" style={{ display: 'none' }} onChange={onPhotoChange} />
    </EditorContext.Provider>
  );
}
