import { useEffect, useRef, useState } from 'react';
import { ImageOff, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

type PhotoProps = { src: string; alt: string; retry?: boolean; eager?: boolean };

export function ProductPhoto(props: PhotoProps) {
  return <PhotoState key={props.src} {...props} />;
}

function PhotoState({ src, alt, retry = true, eager = false }: PhotoProps) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>(src ? 'loading' : 'error');
  const [attempt, setAttempt] = useState(0);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (image.current?.complete) setState(image.current.naturalWidth > 0 ? 'ready' : 'error');
  }, [attempt]);
  return <div className="relative aspect-square w-full overflow-hidden bg-muted" aria-busy={state === 'loading'}>
    {state !== 'error' && <img ref={image} key={attempt} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setState('ready')} onError={() => setState('error')} className={`h-full w-full object-contain transition-opacity duration-200 motion-reduce:transition-none ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`} />}
    {state === 'loading' && <div role="status" aria-label={`${alt}照片載入中`} className="absolute inset-0 bg-muted motion-safe:animate-pulse" />}
    {state === 'error' && <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-2 text-center text-muted-foreground">
      <ImageOff aria-hidden="true" className="h-6 w-6 shrink-0" />
      <span className="whitespace-normal text-[11px]">照片暫時無法載入</span>
      {retry && src && <Button type="button" variant="ghost" size="icon" aria-label={`重新載入${alt}照片`} title="重新載入照片" onClick={() => { setState('loading'); setAttempt(value => value + 1); }}><RotateCw className="h-4 w-4" /></Button>}
    </div>}
  </div>;
}