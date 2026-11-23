import { describe, expect, it } from 'vitest';
import { inventoryMemo, restockMessage } from '@/lib/restock';

describe('restock helpers', () => {
  it('names the machine in the enquiry', () => {
    expect(restockMessage('吉伊卡哇')).toBe('店長你好，我想詢問「吉伊卡哇」還有機會補貨嗎？');
  });
  it('splits sold-out and low stock (3 or fewer)', () => {
    const memo = inventoryMemo([
      { title: 'A', totalStock: 0, items: [] },
      { title: 'B', totalStock: 3, items: [{ name: 'x', stock: 3 }] },
      { title: 'C', totalStock: 4, items: [{ name: 'y', stock: 0 }, { name: 'z', stock: 4 }] },
    ]);
    expect(memo).toContain('・A');
    expect(memo).toContain('・B：剩 3 顆');
    expect(memo).not.toContain('C：剩');
    expect(memo).toContain('・C：y');
  });
});
