import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { catalog } from "../services/catalog";
import {
  FAVORITES_STORAGE_KEY,
  readFavorites,
  saveFavorites,
} from "../services/favorites";

interface FavoritesState {
  ids: string[];
  ready: boolean;
  persistent: boolean;
  toggle: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesState | null>(null);
const validIds = catalog.list().map((design) => design.id);

function localStorageOrNull(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({
    ids: [] as string[],
    ready: false,
    persistent: true,
  });
  const currentIds = useRef<string[]>([]);
  const initialized = useRef(false);

  useEffect(() => {
    const sync = () => {
      const saved = readFavorites(localStorageOrNull(), validIds);
      currentIds.current = saved.ids;
      initialized.current = true;
      setState({ ids: saved.ids, ready: true, persistent: saved.available });
    };
    sync();
    const onStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_STORAGE_KEY || event.key === null) sync();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = useCallback((id: string) => {
    if (!validIds.includes(id)) return;
    if (!initialized.current) {
      currentIds.current = readFavorites(localStorageOrNull(), validIds).ids;
      initialized.current = true;
    }
    const next = currentIds.current.includes(id)
      ? currentIds.current.filter((savedId) => savedId !== id)
      : [...currentIds.current, id];
    currentIds.current = next;
    const persistent = saveFavorites(localStorageOrNull(), next);
    setState({ ids: next, ready: true, persistent });
  }, []);

  const value = useMemo(() => ({ ...state, toggle }), [state, toggle]);
  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error("FavoritesProvider is missing");
  return value;
}

export function FavoritesStorageNotice() {
  const { persistent } = useFavorites();
  if (persistent) return null;
  return (
    <p className="container favorites-storage-notice" role="status">
      Браузер не разрешает сохранить избранное. Ваш выбор доступен, пока открыта
      эта страница.
    </p>
  );
}
