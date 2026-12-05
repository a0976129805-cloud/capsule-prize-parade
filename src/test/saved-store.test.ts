import { describe, expect, it } from 'vitest';
import { parseSavedStore, prefillStore, readSavedStore, writeSavedStore } from '@/lib/saved-store';
import { SAVED_STORE_KEY } from '@/lib/restock';

describe('saved pickup store', () => {
  it('accepts a named store with a six-digit string code, preserving leading zeros', () => {
    expect(parseSavedStore('{"name":" 測試門市 ","code":"001234"}')).toEqual({ name: '測試門市', code: '001234' });
  });
  it('rejects damaged or incomplete saved data', () => {
    for (const raw of [null, '{', '{}', '{"code":"123456"}', '{"name":" ","code":"123456"}', '{"name":"A","code":123456}', '{"name":"A","code":"12345"}']) {
      expect(parseSavedStore(raw)).toBeNull();
    }
  });
  it('prefills only empty store fields and keeps other contact fields', () => {
    expect(prefillStore({ name: '客人', storeName: '', storeCode: '' }, { name: 'A', code: '001234' })).toEqual({ name: '客人', storeName: 'A', storeCode: '001234' });
  });
  it('never overwrites a store the customer is editing', () => {
    const current = { storeName: '手動選擇', storeCode: '' };
    expect(prefillStore(current, { name: 'A', code: '001234' })).toBe(current);
  });
  it('saves and removes only the pickup store', () => {
    const values = new Map<string, string>();
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); }, removeItem: (key: string) => { values.delete(key); } };
    expect(writeSavedStore(storage, { name: 'A', code: '001234' })).toBe(true);
    expect(readSavedStore(storage)).toEqual({ name: 'A', code: '001234' });
    expect(writeSavedStore(storage, null)).toBe(true);
    expect(values.has(SAVED_STORE_KEY)).toBe(false);
  });
  it('does not crash when browser storage is unavailable', () => {
    const blocked = () => { throw new Error('blocked'); };
    const storage = { getItem: blocked, setItem: blocked, removeItem: blocked };
    expect(readSavedStore(storage)).toBeNull();
    expect(writeSavedStore(storage, { name: 'A', code: '001234' })).toBe(false);
  });
});