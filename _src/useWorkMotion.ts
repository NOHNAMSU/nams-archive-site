import {useEffect, type RefObject} from 'react';

type Position = {x: number; y: number; width: number; height: number};
type Motion = 'enter' | 'layout';

const CARD_SELECTOR = '.nams-work-card[data-project-id]';
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** Enhance the existing grid; the unenhanced HTML always stays fully visible. */
export function useWorkMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const supported = typeof IntersectionObserver !== 'undefined'
      && typeof MutationObserver !== 'undefined'
      && typeof grid.animate === 'function';
    if (!supported) {
      grid.dataset.workMotion = 'static';
      return () => { delete grid.dataset.workMotion; };
    }

    let disposed = false;
    let usable = true;
    let resizeFrame = 0;
    let positions = new Map<string, Position>();
    const seen = new Set<string>();
    const observed = new Set<HTMLElement>();
    const animations = new Map<HTMLElement, Animation>();
    const cards = () => Array.from(grid.querySelectorAll<HTMLElement>(`:scope > ${CARD_SELECTOR}`));
    const allowed = () => usable && !preference.matches && !document.hidden;
    const position = (card: HTMLElement): Position => {
      const rect = card.getBoundingClientRect();
      return {x: rect.left + window.scrollX, y: rect.top + window.scrollY, width: rect.width, height: rect.height};
    };
    const visible = (card: HTMLElement) => {
      const rect = card.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    };
    const cancel = (card: HTMLElement) => {
      const animation = animations.get(card);
      if (!animation) return;
      animations.delete(card);
      animation.onfinish = null;
      animation.oncancel = null;
      animation.cancel();
      delete card.dataset.workMotion;
    };
    const cancelAll = () => { for (const card of animations.keys()) cancel(card); };
    const animate = (card: HTMLElement, kind: Motion, frames: Keyframe[], duration: number, delay = 0) => {
      if (!allowed() || card.contains(document.activeElement)) return;
      cancel(card);
      try {
        const animation = card.animate(frames, {duration, delay, easing: EASING, fill: 'backwards'});
        animations.set(card, animation);
        card.dataset.workMotion = kind;
        const done = () => {
          if (animations.get(card) !== animation) return;
          animations.delete(card);
          delete card.dataset.workMotion;
          animation.onfinish = null;
          animation.oncancel = null;
          animation.cancel();
          if (!disposed && card.isConnected) positions.set(card.dataset.projectId!, position(card));
        };
        animation.onfinish = done;
        animation.oncancel = done;
      } catch {
        // Unsupported animation engines get the complete, still-usable static grid.
        usable = false;
        cancelAll();
        grid.dataset.workMotion = 'static';
      }
    };

    const entrance = new IntersectionObserver(entries => {
      if (disposed) return;
      const currentCards = cards();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target as HTMLElement;
        if (!grid.contains(card)) continue;
        const id = card.dataset.projectId!;
        entrance.unobserve(card);
        observed.delete(card);
        card.dataset.workRevealed = 'true';
        if (seen.has(id)) continue;
        seen.add(id);
        if (!animations.has(card)) {
          const index = currentCards.indexOf(card);
          const twoColumns = currentCards.length > 1
            && Math.abs(currentCards[0].offsetTop - currentCards[1].offsetTop) < 2;
          animate(card, 'enter', [
            {opacity: 0, transform: 'translateY(16px)', clipPath: 'inset(0 0 6% 0 round 12px)'},
            {opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0 round 0px)'},
          ], 360, twoColumns && index % 2 === 1 ? 48 : 0);
        }
      }
    }, {threshold: 0.08});

    const collect = (reflow: boolean) => {
      if (disposed) return;
      cancelAll();
      const currentCards = cards();
      const currentSet = new Set(currentCards);
      for (const card of observed) {
        if (!currentSet.has(card)) {
          entrance.unobserve(card);
          observed.delete(card);
        }
      }
      const next = new Map<string, Position>();
      const measured = currentCards.map(card => ({card, rect: position(card)}));
      // Read every destination before starting animations, so one card cannot affect another's measurements.
      for (const {card, rect} of measured) {
        const id = card.dataset.projectId!;
        next.set(id, rect);
        const previous = positions.get(id);
        if (reflow && previous && allowed() && visible(card)) {
          const x = previous.x - rect.x;
          const y = previous.y - rect.y;
          const unchangedSize = Math.abs(previous.width - rect.width) < 1 && Math.abs(previous.height - rect.height) < 1;
          if (unchangedSize && Math.abs(x) + Math.abs(y) > 1) {
            animate(card, 'layout', [{transform: `translate(${x}px, ${y}px)`}, {transform: 'translate(0, 0)'}], 320);
          }
        }
        if (seen.has(id) || !allowed()) {
          card.dataset.workRevealed = 'true';
          if (!allowed()) seen.add(id);
        } else if (!observed.has(card)) {
          observed.add(card);
          entrance.observe(card);
        }
      }
      positions = next;
      grid.dataset.workMotion = allowed() ? 'ready' : 'static';
    };

    const mutation = new MutationObserver(() => collect(true));
    const onResize = () => {
      cancelAll();
      positions.clear();
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        collect(false);
      });
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAll();
        entrance.disconnect();
        observed.clear();
        grid.dataset.workMotion = 'static';
        if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
        resizeFrame = 0;
      } else {
        positions.clear();
        collect(false);
      }
    };
    const onPreference = () => {
      cancelAll();
      positions.clear();
      collect(false);
    };
    const onFocus = (event: FocusEvent) => {
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>(CARD_SELECTOR) : null;
      if (!card || !grid.contains(card)) return;
      cancel(card);
      const id = card.dataset.projectId!;
      seen.add(id);
      card.dataset.workRevealed = 'true';
      entrance.unobserve(card);
      observed.delete(card);
      positions.set(id, position(card));
    };

    collect(false);
    mutation.observe(grid, {childList: true});
    window.addEventListener('resize', onResize, {passive: true});
    document.addEventListener('visibilitychange', onVisibility);
    grid.addEventListener('focusin', onFocus);
    preference.addEventListener('change', onPreference);

    return () => {
      disposed = true;
      mutation.disconnect();
      entrance.disconnect();
      cancelAll();
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      grid.removeEventListener('focusin', onFocus);
      preference.removeEventListener('change', onPreference);
      delete grid.dataset.workMotion;
    };
  }, [ref]);
}
