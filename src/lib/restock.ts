type MemoMachine = { title: string; totalStock: number; items: { name: string; stock: number }[] };

/** Polite restock enquiry the customer can paste into the owner's DM. */
export function restockMessage(title: string) {
  return `店長你好，我想詢問「${title}」還有機會補貨嗎？`;
}

/** Plain-text purchasing memo built only from actual stored stock. */
export function inventoryMemo(machines: MemoMachine[], lowAt = 3) {
  const sold = machines.filter(m => m.totalStock <= 0);
  const low = machines.filter(m => m.totalStock > 0 && m.totalStock <= lowAt);
  const lines = ['【需補貨・已完售】', ...(sold.length ? sold.map(m => `・${m.title}`) : ['（無）']), '', '【庫存緊張】', ...(low.length ? low.map(m => `・${m.title}：剩 ${m.totalStock} 顆`) : ['（無）'])];
  const partial = machines.filter(m => m.totalStock > 0 && m.items.some(i => i.stock <= 0));
  if (partial.length) lines.push('', '【部分款式完售】', ...partial.map(m => `・${m.title}：${m.items.filter(i => i.stock <= 0).map(i => i.name).join('、')}`));
  return lines.join('\n');
}

export const SAVED_STORE_KEY = 'buttercat-last-store';
