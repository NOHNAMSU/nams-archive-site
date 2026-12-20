import {useEffect, type RefObject} from 'react';

export function useWorkPreview(ref: RefObject<HTMLDivElement | null>, category: string, blocked: boolean) {
  useEffect(() => {
    const grid = ref.current;
    if (!grid || blocked) return;
    const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    let active: HTMLElement | null = null;
    let timer = 0, frame = 0, x = 0, y = 0;

    function reset() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      delete active.dataset.preview;
      active.style.removeProperty('--preview-shift');
      active = null;
    }

    function load(card: Element) {
      const image = card.querySelector<HTMLImageElement>('.work-preview img');
      if (!image || image.hasAttribute('src')) return;
      image.src = image.dataset.src!;
      image.decode().then(() => {
        if (image.isConnected) card.setAttribute('data-preview-ready', '');
      }).catch(() => { /* Keep the original cover visible if decoding fails. */ });
    }

    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !motion.matches) continue;
        load(entry.target);
        observer?.unobserve(entry.target);
      }
    }, {rootMargin:'160px 0px'}) : null;

    function sync() {
      reset();
      observer?.disconnect();
      if (motion.matches && !document.hidden) {
        grid?.querySelectorAll('.nams-work-card').forEach(card => observer?.observe(card));
      }
    }

    function position() {
      frame = 0;
      if (!active) return;
      const rect = active.querySelector('.nams-work-card__media')!.getBoundingClientRect();
      // Keep translation within the bleed of the 1.02x preview, even on narrow grids.
      const shift = (point: number, size: number, limit: number) =>
        Math.max(-1, Math.min(1, 2 * point / size - 1)) * Math.min(limit, size * .0095);
      active.style.setProperty('--preview-shift',
        `${shift(x-rect.left, rect.width, 8)}px ${shift(y-rect.top, rect.height, 4)}px`);
    }

    function track(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== 'mouse' || document.hidden) return;
      const card = (event.target as Element).closest<HTMLElement>('.nams-work-card');
      if (!card) return reset();
      x = event.clientX;
      y = event.clientY;
      if (active !== card) {
        reset();
        active = card;
        load(card);
        timer = window.setTimeout(() => {
          card.dataset.preview = '';
          position();
        }, 100);
      } else if (!frame && active.hasAttribute('data-preview')) {
        frame = requestAnimationFrame(position);
      }
    }

    const events = new AbortController();
    const options = {signal:events.signal};
    grid.addEventListener('pointerover', track, options);
    grid.addEventListener('pointermove', track, options);
    grid.addEventListener('pointerleave', reset, options);
    grid.addEventListener('pointercancel', reset, options);
    window.addEventListener('blur', reset, options);
    motion.addEventListener('change', sync, options);
    document.addEventListener('visibilitychange', sync, options);
    sync();
    return () => {
      events.abort();
      observer?.disconnect();
      reset();
    };
  }, [ref, category, blocked]);
}