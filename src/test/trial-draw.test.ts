import { describe, it, expect } from 'vitest';
import { pickTrialItem } from '@/lib/trial-draw';
const items = [{ id: 'a', name: 'A', image: '', stock: 0 }, { id: 'b', name: 'B', image: '', stock: 1 }, { id: 'c', name: 'C', image: '', stock: 3 }];
describe('pickTrialItem', () => {
  it('never picks sold-out styles', () => { expect(pickTrialItem(items, () => 0)?.id).toBe('b'); });
  it('weights by remaining stock', () => { expect(pickTrialItem(items, () => 0.5)?.id).toBe('c'); });
  it('returns null when everything is sold out', () => { expect(pickTrialItem([items[0]!])).toBeNull(); });
});
