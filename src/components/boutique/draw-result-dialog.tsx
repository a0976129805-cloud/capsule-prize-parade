import { Button } from '@/components/ui/button';
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Share2, X, RotateCw } from 'lucide-react';
import type { VaultItem } from '@/lib/gacha.functions';
import { CatCardView } from './cat-card';
import { CARDS } from '@/lib/cat-cards';

export function DrawResultDialog({ items, cards = [], onAlbum, canRepeat, repeatCount = 1, repeatPrice, onClose, onRepeat, onVault, onShare }: {
  items: VaultItem[]; cards?: number[]; onAlbum?: () => void; canRepeat: boolean; repeatCount?: 1 | 5; repeatPrice?: number | undefined; onClose: () => void; onRepeat: () => void; onVault: () => void; onShare: () => void;
}) {
  const lastOne = items.some((item) => item.isLastOne);
  return <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}><DialogPortal>
    <DialogOverlay className="bg-overlay" />
    <DialogPrimitive.Content aria-label="扭蛋開獎結果" className="fixed left-1/2 top-1/2 z-50 max-h-[88dvh] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg bg-card p-5 text-center shadow-lg">
      <div className="mb-3 flex justify-end"><Button variant="secondary" size="icon" aria-label="關閉開獎結果" title="關閉開獎結果" onClick={onClose} className="h-11 w-11 rounded-full"><X /></Button></div>
      <DialogTitle className="text-xl font-bold text-primary">{lastOne ? '🎊 ラストワン賞！' : '🎉 おめでとう！'}</DialogTitle>
      {lastOne && <p className="my-2 rounded-lg bg-accent p-3 text-sm font-bold text-accent-foreground">恭喜抽走最後一顆！最後賞已一併存入倉庫。</p>}
      <DialogDescription className="mb-4 mt-2 text-sm text-muted-foreground">商品已成功存入您的個人倉庫！</DialogDescription>
      <div className="grid grid-cols-3 gap-2">{items.map((item) => <div key={item.vaultId} className="min-w-0 animate-pop"><img src={item.image} alt={item.name} decoding="async" className="aspect-square w-full rounded-lg bg-muted object-cover" /><p className="mt-1 break-words text-xs">{item.isLastOne && '🎊 最後賞・'}{item.name}</p></div>)}</div>
      {cards.length > 0 && <div className="mt-5 rounded-xl bg-secondary p-3"><p className="text-sm font-bold">🐾 附贈貓咪收藏卡 ×{cards.length}{cards.some((n) => CARDS[n - 1]?.rarity === 'SSR') ? '・SSR 出現！' : ''}</p><p className="mt-1 text-xs text-muted-foreground">待結帳解鎖・24 小時未結帳即作廢</p><div className="mt-2 flex justify-center gap-1.5">{cards.map((n, i) => <div key={i} className="card-reveal w-[18%] min-w-12" style={{ animationDelay: `${i * .15}s` }}><CatCardView no={n} className="cat-card-lit" /></div>)}</div>{onAlbum && <Button variant="link" size="sm" onClick={onAlbum}>打開卡冊看看 →</Button>}</div>}
      <div className="mt-5 grid grid-cols-2 gap-2"><Button disabled={!canRepeat} onClick={onRepeat} className="h-14 gap-1 rounded-full px-2"><RotateCw /><span className="text-xs leading-tight">{repeatCount === 5 ? '再來五連抽' : '再來一抽'}{repeatPrice !== undefined && <span className="mt-1 block text-[11px]">NT${repeatPrice.toLocaleString()}</span>}</span></Button><Button variant="outline" onClick={onVault} className="h-14 rounded-full text-xs">查看倉庫・結帳</Button></div>
      {!canRepeat && <p className="mt-2 text-xs text-muted-foreground">目前庫存不足以再抽，先到倉庫完成結帳吧。</p>}
      <Button variant="outline" className="mt-3 h-12 w-full rounded-full border-primary/40" onClick={onShare}><Share2 />製作拍立得分享圖</Button>
      <Button variant="ghost" className="mt-1 w-full text-muted-foreground" onClick={onClose}>關閉・繼續逛逛</Button>
    </DialogPrimitive.Content>
  </DialogPortal></Dialog>;
}