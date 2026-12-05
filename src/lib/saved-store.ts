import { SAVED_STORE_KEY } from '@/lib/restock';

export type SavedStore = { name: string; code: string };
type StoreStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export function parseSavedStore(raw: string | null): SavedStore | null {
  try {
    const value: unknown = JSON.parse(raw ?? 'null');
    if (!value || typeof value !== 'object' || !('name' in value) || !('code' in value)) return null;
    if (typeof value.name !== 'string' || !value.name.trim() || typeof value.code !== 'string' || !/^\d{6}$/.test(value.code)) return null;
    return { name: value.name.trim(), code: value.code };
  } catch { return null; }
}

export function readSavedStore(storage: StoreStorage): SavedStore | null {
  try { return parseSavedStore(storage.getItem(SAVED_STORE_KEY)); } catch { return null; }
}

export function writeSavedStore(storage: StoreStorage, store: SavedStore | null): boolean {
  try {
    if (store) {
      const valid = parseSavedStore(JSON.stringify(store));
      if (!valid) return false;
      storage.setItem(SAVED_STORE_KEY, JSON.stringify(valid));
    } else storage.removeItem(SAVED_STORE_KEY);
    return true;
  } catch { return false; }
}

export function prefillStore<T extends { storeName: string; storeCode: string }>(current: T, saved: SavedStore): T {
  if (current.storeName || current.storeCode) return current;
  return { ...current, storeName: saved.name, storeCode: saved.code };
}