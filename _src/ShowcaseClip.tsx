import {useEffect, useRef, useState, type CSSProperties} from 'react';

export function ShowcaseClip({src, smallSrc, style, enabled, reduce}: {
  src: string; smallSrc?: string; style: CSSProperties; enabled: boolean; reduce: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !enabled || reduce) return;
    let inView = typeof IntersectionObserver === 'undefined';
    function sync() {
      if (!video) return;
      if (!inView || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) {
        video.src = smallSrc && matchMedia('(max-width: 600px)').matches ? smallSrc : src;
      }
      video.muted = true;
      // Keep the SVG still visible if the browser disallows autoplay or the clip cannot load.
      void video.play().catch(() => {});
    }
    const observer = typeof IntersectionObserver === 'undefined' ? undefined :
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= .05;
        sync();
      }, {root:video.closest('dialog'), threshold:.05});
    observer?.observe(video);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [enabled, reduce, smallSrc, src]);

  return <video ref={ref} className="showcase-clip" style={style} preload="none" muted loop playsInline
    aria-hidden="true" data-ready={hasPlayed && !reduce}
    onPlaying={()=>setHasPlayed(true)} onError={()=>setHasPlayed(false)}/>;
}
