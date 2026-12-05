import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogDescription, DialogOverlay, DialogPortal, DialogTitle } from '@/components/ui/dialog';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Truck, X, ShoppingBag } from 'lucide-react';
import { trustArt } from './trust-art';
import { TrustInfoDialog, type TrustTopic } from './trust-info';
import shrine from '@/assets/omikuji-shrine.jpg';
import type { Machine } from '@/lib/gacha.functions';
import { FREE_SHIP_AMOUNT, SHIP_FEE, shippingProgress } from '@/lib/shipping';
import boutique from '@/assets/gacha-boutique.jpg';
import { DispatchNotice, FulfillmentBadge } from './fulfillment';
import { ProductPhoto } from './product-photo';

export function BannerCarousel({ images, onSets, onGuide }: { images: string[]; onSets: () => void; onGuide: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = [
    { tag: '日本の小さな楽しみ', title: '奶油貓 扭蛋屋', text: '把日本街角的小驚喜，帶回你的日常。', action: '認識奶油貓', click: onGuide },
    { tag: 'お買いものガイド', title: '7-11 賣貨便寄送', text: '本站挑選・店長整理寄出・到店取貨付款', action: '安心購物指南', click: onGuide },
    { tag: 'コンプリートセット', title: '喜歡，就整套收藏', text: '每款各一顆，不用擔心抽到重複。', action: '逛逛整套賣場', click: onSets },
    { tag: '送料無料', title: '全館滿千免運', text: '商品滿 NT$1,000 免運・未滿運費 NT$38', action: '查看寄送規則', click: onGuide },
  ];
  const count = images.length || slides.length;
  const current = index % count;
  const move = (n: number) => setIndex((i) => (i + n + count) % count);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6500);
    return () => clearInterval(t);
  }, [count, paused]);
  const s = slides[current % slides.length];
  if (!s) return null;
  return <section aria-label="奶油貓精選輪播" aria-roledescription="輪播" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
    <div className="boutique-banner relative overflow-hidden" onTouchStart={(e) => { e.currentTarget.dataset['touch'] = String(e.touches[0]?.clientX || 0); }} onTouchEnd={(e) => { const delta = (e.changedTouches[0]?.clientX || 0) - Number(e.currentTarget.dataset['touch']); if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1); }}>
      <img src={images[current] || boutique} alt={images.length ? `店長精選 ${current + 1}` : '奶油貓與日本扭蛋機插畫'} width={1536} height={1024} className="absolute inset-0 h-full w-full object-cover" />
      {!images.length && <div className="relative z-10 flex h-full w-[57%] flex-col justify-center px-5 py-6 sm:px-7">
        <span className="mb-2 text-[10px] font-bold text-secondary-foreground">{s.tag}</span>
        <h1 className="text-xl font-bold leading-snug text-foreground">{s.title}</h1>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.text}</p>
        <Button variant="link" className="mt-3 h-auto justify-start whitespace-normal p-0 text-xs" onClick={s.click}>{s.action} <ChevronRight /></Button>
      </div>}
    </div>
    <div className="flex items-center justify-center gap-3 py-2"><Button size="icon" variant="secondary" aria-label="上一張輪播" onClick={() => move(-1)} className="h-7 w-7 rounded-full opacity-90"><ChevronLeft /></Button><div className="flex gap-2">{Array.from({ length: count }, (_, i) => <Button key={i} variant="bare" size="bare" aria-label={`輪播第 ${i + 1} 張`} aria-current={current === i ? 'true' : undefined} onClick={() => setIndex(i)} className={`h-2 rounded-full transition-all ${current === i ? 'w-5 bg-primary' : 'w-2 bg-border'}`} />)}</div><Button size="icon" variant="secondary" aria-label="下一張輪播" onClick={() => move(1)} className="h-7 w-7 rounded-full opacity-90"><ChevronRight /></Button></div>
  </section>;
}

export function ShippingProgress({ subtotal, onContinue }: { subtotal: number; onContinue?: () => void }) {
  const progress = shippingProgress(subtotal);
  return <section className="shipping-progress py-3" aria-label="免運進度">
    <div className="mb-2 flex items-center gap-2 text-sm font-bold">
      <Truck className="h-4 w-4 shrink-0 text-secondary-foreground" />
      {subtotal <= 0 ? <span>商品滿 NT${FREE_SHIP_AMOUNT.toLocaleString()} 免運</span> : progress.remaining ? <>還差 <span className="text-primary">NT${progress.remaining.toLocaleString()}</span> 即享免運</> : <span className="text-secondary-foreground">已達滿千免運！</span>}
    </div>
    <progress className="boutique-progress h-2 w-full" max={FREE_SHIP_AMOUNT} value={progress.value} aria-label="商品金額免運進度" />
    <div className="mt-2 flex items-center justify-between gap-3">
      <p className="text-[11px] text-muted-foreground">商品 NT${subtotal.toLocaleString()}・未滿免運門檻運費 NT${SHIP_FEE}</p>
      {onContinue && <Button type="button" variant="outline" size="sm" className="h-8 shrink-0 rounded-full px-3 text-xs" onClick={onContinue}>再挑扭蛋</Button>}
    </div>
  </section>;
}

const STAMP: Record<string, string> = {
  cod: 'M5 9h14v10H5zM5 9l2-4h10l2 4M12 5v4M9 13h6',
  genuine: 'M6 12a6 6 0 0 1 12 0zM6 12a6 6 0 0 0 12 0M9.5 8.5l1 1',
  daily: 'M8 7h8l-1 13H9zM10 3l1 4M14 3l-1 4M10 12h4',
  shipping: 'M2 7h11v9H2zM13 10h4l3 3v3h-7M6 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M16.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',
};
function TrustStamp({ kind, hot }: { kind: string; hot?: boolean | undefined }) {
  return <span className={`trust-stamp ${hot ? 'omikuji-ring' : ''}`}><svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d={STAMP[kind]} /></svg></span>;
}

export function TrustStrip({ onDaily }: { onDaily?: () => void }) {
  const [topic, setTopic] = useState<TrustTopic | null>(null);
  const tiles: { key: string; label: string; img: string; click: () => void; hot?: boolean }[] = [
    { key: 'cod', label: '7-11 貨到付款', img: trustArt.cod, click: () => setTopic('cod') },
    { key: 'genuine', label: '日本正版扭蛋', img: trustArt.genuine, click: () => setTopic('genuine') },
    ...(onDaily ? [{ key: 'daily', label: '每日御神籤', img: shrine, click: onDaily, hot: true }] : []),
    { key: 'shipping', label: '全館滿千免運', img: trustArt.shipping, click: () => setTopic('shipping') },
  ];
  return <><div className={`grid ${onDaily ? 'grid-cols-4' : 'grid-cols-3'} gap-1.5 border-y border-border py-2`}>
    {tiles.map((t) => <Button key={t.key} variant="bare" size="bare" onClick={t.click} className={`flex min-w-0 flex-col items-center gap-0.5 rounded-lg px-0.5 py-1 text-[10px] font-bold active:scale-95 transition-transform text-foreground`}>
      <span className="relative"><TrustStamp kind={t.key} hot={t.hot} />{t.hot && <span className="absolute -right-2 -top-1.5 rounded-full bg-primary px-1.5 py-px text-[9px] leading-tight text-primary-foreground shadow-sm">無料</span>}</span>
      <span className="truncate text-center leading-tight">{t.label}</span>
    </Button>)}
  </div><TrustInfoDialog topic={topic} onClose={() => setTopic(null)} /></>;
}

export function SetPopup({ machine, busy, onClose, onBuy }: { machine: Machine; busy: boolean; onClose: () => void; onBuy: () => void }) {
  const available = machine.items.length > 0 && machine.items.every((i) => i.stock > 0);
  const regular = machine.price * machine.items.length;
  const returnFocus = useRef<HTMLElement | null>(document.activeElement instanceof HTMLElement ? document.activeElement : null);
  const blockWhileBusy = (event: Event) => { if (busy) event.preventDefault(); };
  return <Dialog open onOpenChange={(open) => { if (!open && !busy) onClose(); }}><DialogPortal>
    <DialogOverlay className="bg-overlay" />
    <DialogPrimitive.Content onCloseAutoFocus={(event) => { event.preventDefault(); returnFocus.current?.focus(); }} onEscapeKeyDown={blockWhileBusy} onPointerDownOutside={blockWhileBusy} className="fixed bottom-3 left-1/2 z-50 max-h-[88dvh] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-5 shadow-lg sm:bottom-auto sm:top-1/2 sm:w-[calc(100%-2rem)] sm:-translate-y-1/2">
      <div className="flex items-start justify-between"><div><p className="text-xs font-bold text-secondary-foreground">コンプリートセット</p><DialogTitle className="mt-1 text-xl font-bold">全套直購</DialogTitle></div><Button variant="ghost" size="icon" aria-label="關閉全套直購" disabled={busy} onClick={onClose}><X /></Button></div>
      <DialogDescription asChild><div><p className="mt-3 font-bold text-foreground">{machine.title}</p><p className="mt-1 text-xs">全 {machine.items.length} 款・每款各一顆・附日本原廠蛋紙</p></div></DialogDescription>
      <FulfillmentBadge item={machine} />
      <div className="my-5 flex gap-3 overflow-x-auto pb-2">{machine.items.map((i) => <div key={i.id} className="w-28 shrink-0"><ProductPhoto src={i.image} alt={i.name} eager /><p className="mt-2 text-xs">{i.name}</p><p className={`mt-1 text-[10px] ${i.stock > 0 ? 'text-secondary-foreground' : 'text-destructive'}`}>{i.stock > 0 ? '✓ 每款一顆' : '已售完'}</p></div>)}</div>
      <div className="flex items-baseline justify-between border-t border-border pt-3"><span className="text-sm">全套收藏價</span><span className="text-2xl font-bold text-primary">NT${machine.setPrice}</span></div>
      {regular > machine.setPrice && <p className="mt-1 text-right text-xs text-muted-foreground">單抽合計 NT${regular}・整套省 NT${regular - machine.setPrice}</p>}
      <ShippingProgress subtotal={machine.setPrice} />
      <DispatchNotice items={[machine]} />
      <p className="mb-3 mt-3 text-xs leading-relaxed text-muted-foreground">確認後直接前往收件資料；若已有倉庫商品，會一併結帳寄出。請於 24 小時內完成出貨申請。</p>
      <Button className="h-12 w-full rounded-full" disabled={busy || !available} onClick={onBuy}><ShoppingBag />{busy ? '正在確認庫存…' : available ? '確認整套・填寫寄送資料' : '部分款式已售完'}</Button>
    </DialogPrimitive.Content>
  </DialogPortal></Dialog>;
}
