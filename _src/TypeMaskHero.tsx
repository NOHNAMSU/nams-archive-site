import { useEffect, useRef } from 'react';

const INTRO_MS = 600;
const FOLLOW_MS = 32; // Exponential response reaches 99% in about 160ms.
const EXIT_MS = 320;
const AMPERSAND_EXIT_MS = 280;
const AMPERSAND_BAND_PX = 48;
const LINE_FLASH_ANIMATION = 'main-ampersand-line-flash';
const SVG_NS = 'http://www.w3.org/2000/svg';
const TARGETS = {
  design: '.redesigned-main__design > svg',
  builder: '.redesigned-main__builder > svg:not(.redesigned-main__ampersand)',
  ampersand: '.redesigned-main__ampersand',
} as const;
let introComplete = false;
let controllerSequence = 0;

type Phase = 'idle' | 'intro' | 'active' | 'leaving' | 'static';
type Word = {
  name: keyof typeof TARGETS;
  svg: SVGSVGElement;
  fill: SVGGElement;
  defs: SVGDefsElement;
  outline: SVGGElement;
  cutout: SVGRectElement;
  clip: SVGRectElement;
  bounds: DOMRect;
  inverse: DOMMatrix | null;
  x: number;
  width: number;
  targetX: number;
  targetWidth: number;
  leaveWidth: number;
  leaveAt: number;
  phase: Phase;
  originalMask: string | null;
};

function svgNode<K extends keyof SVGElementTagNameMap>(
  document: Document,
  tag: K,
  attributes: Record<string, string | number> = {},
): SVGElementTagNameMap[K] {
  const element = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  return element;
}

/** Enhances existing SVG artwork after hydration; the original fill is the fallback. */
function attachTypeMasks(root: HTMLElement): () => void {
  const document = root.ownerDocument;
  const window = document.defaultView;
  if (!window) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const words: Word[] = [];
  const cleanups: Array<() => void> = [];
  const divider = root.querySelector('.redesigned-main__statement > span');
  let frame: number | null = null;
  let previousTime = 0;
  let introAt: number | null = null;
  let visible = true;
  let geometryDirty = true;
  let pointer: { x: number; y: number } | null = null;
  let destroyed = false;
  const sequence = ++controllerSequence;

  const setPhase = (word: Word, phase: Phase) => {
    if (word.phase === phase) return;
    word.phase = phase;
    word.svg.dataset.maskState = phase;
  };
  const paint = (word: Word) => {
    for (const rect of [word.cutout, word.clip]) {
      rect.setAttribute('x', String(word.x));
      rect.setAttribute('width', String(Math.max(0, word.width)));
    }
  };
  const stop = () => {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    previousTime = 0;
    root.dataset.typeMaskRaf = 'idle';
  };
  const stopLineFlash = () => { delete root.dataset.ampersandFlash; };
  const reset = () => {
    stop();
    stopLineFlash();
    introAt = null;
    pointer = null;
    for (const word of words) {
      word.width = 0;
      word.targetWidth = 0;
      setPhase(word, reduced.matches || !fine.matches ? 'static' : 'idle');
      paint(word);
    }
  };
  const cleanup = () => {
    if (destroyed) return;
    destroyed = true;
    stop();
    stopLineFlash();
    for (const dispose of cleanups) dispose();
    for (const word of words) {
      if (word.originalMask === null) word.fill.removeAttribute('mask');
      else word.fill.setAttribute('mask', word.originalMask);
      word.fill.removeAttribute('data-type-mask-fill');
      word.defs.remove();
      word.outline.remove();
      delete word.svg.dataset.typeWord;
      delete word.svg.dataset.maskState;
    }
    delete root.dataset.typeMaskReady;
    delete root.dataset.typeMaskRaf;
  };

  try {
    if (!('SVGMaskElement' in window) || !('IntersectionObserver' in window)) return cleanup;
    for (const name of Object.keys(TARGETS) as Array<keyof typeof TARGETS>) {
      const selector = TARGETS[name];
      const svg = root.querySelector<SVGSVGElement>(selector);
      const fill = svg?.querySelector<SVGGElement>(':scope > g');
      if (!svg || !fill || !svg.getScreenCTM || !svg.createSVGPoint) throw new Error('SVG enhancement unavailable');
      const box = svg.viewBox.baseVal;
      const id = `nams-type-${sequence}-${name}`;
      const defs = svgNode(document, 'defs');
      const mask = svgNode(document, 'mask', {
        id: `${id}-fill`, maskUnits: 'userSpaceOnUse', maskContentUnits: 'userSpaceOnUse',
        x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16,
      });
      mask.style.maskType = 'luminance';
      mask.append(svgNode(document, 'rect', {
        x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16, fill: 'white',
      }));
      const cutout = svgNode(document, 'rect', {
        'data-mask-cutout': '', x: box.x, y: box.y - 8, width: 0, height: box.height + 16, fill: 'black',
      });
      mask.append(cutout);
      const clipping = svgNode(document, 'clipPath', { id: `${id}-outline`, clipPathUnits: 'userSpaceOnUse' });
      const clip = svgNode(document, 'rect', { x: box.x, y: box.y - 8, width: 0, height: box.height + 16 });
      clipping.append(clip);
      defs.append(mask, clipping);
      const outline = fill.cloneNode(true) as SVGGElement;
      outline.setAttribute('class', 'type-mask-outline');
      outline.setAttribute('fill', 'none');
      outline.setAttribute('stroke', 'currentColor');
      outline.setAttribute('stroke-width', '1.5'); // Reuses the existing theme icon hairline.
      outline.setAttribute('clip-path', `url(#${id}-outline)`);
      outline.setAttribute('pointer-events', 'none');
      outline.setAttribute('aria-hidden', 'true');
      for (const path of Array.from(outline.querySelectorAll('path'))) path.setAttribute('vector-effect', 'non-scaling-stroke');
      const phase = name === 'ampersand' && (!fine.matches || reduced.matches) ? 'static' : 'idle';
      const word: Word = {
        name, svg, fill, defs, outline, cutout, clip, bounds: svg.getBoundingClientRect(), inverse: null,
        x: box.x, width: 0, targetX: box.x, targetWidth: 0,
        leaveWidth: 0, leaveAt: 0, phase, originalMask: fill.getAttribute('mask'),
      };
      words.push(word);
      svg.prepend(defs);
      svg.append(outline);
      fill.setAttribute('mask', `url(#${id}-fill)`);
      fill.setAttribute('data-type-mask-fill', '');
      svg.dataset.typeWord = name;
      svg.dataset.maskState = phase;
    }

    const refreshGeometry = () => {
      for (const word of words) {
        word.bounds = word.svg.getBoundingClientRect();
        word.inverse = word.svg.getScreenCTM()?.inverse() ?? null;
      }
      geometryDirty = false;
    };
    const bandWidth = (word: Word) => {
      const screenWidth = word.name === 'ampersand'
        ? Math.min(AMPERSAND_BAND_PX, word.bounds.width * 0.4)
        : Math.max(80, Math.round(window.innerWidth / 8 / 8) * 8);
      // Return the width in SVG user units; CTM accounts for viewBox and optical offsets.
      return screenWidth * (word.inverse?.a ?? word.svg.viewBox.baseVal.width / Math.max(1, word.bounds.width));
    };
    const leave = (word: Word, now: number) => {
      if (word.phase !== 'active') return;
      word.leaveAt = now;
      word.leaveWidth = word.width;
      word.targetWidth = 0;
      setPhase(word, 'leaving');
    };
    const tick = (now: number) => {
      frame = null;
      if (destroyed || document.hidden || !visible || reduced.matches) { reset(); return; }
      if (geometryDirty) refreshGeometry();
      const dt = previousTime ? Math.min(64, now - previousTime) : 16;
      previousTime = now;
      let running = false;
      const active = fine.matches && pointer
        ? words.find(word => pointer && pointer.x >= word.bounds.left && pointer.x <= word.bounds.right
          && pointer.y >= word.bounds.top && pointer.y <= word.bounds.bottom)
        : undefined;

      if (active && pointer) {
        if (introAt !== null) {
          introAt = null;
          for (const word of words) { word.width = 0; setPhase(word, 'idle'); }
        }
        const point = active.svg.createSVGPoint();
        point.x = pointer.x;
        point.y = pointer.y;
        const localX = active.inverse ? point.matrixTransform(active.inverse).x : active.svg.viewBox.baseVal.x;
        active.targetWidth = bandWidth(active);
        active.targetX = localX - active.targetWidth / 2;
        if (active.phase !== 'active') {
          active.x = active.targetX;
          if (active.name === 'ampersand' && divider?.getBoundingClientRect().width) {
            root.dataset.ampersandFlash = 'true';
          }
        }
        setPhase(active, 'active');
      }

      for (let index = 0; index < words.length; index++) {
        const word = words[index];
        if (introAt !== null && word.name !== 'ampersand') {
          const elapsed = now - introAt - index * 40;
          const progress = Math.min(1, Math.max(0, elapsed / 560));
          const box = word.svg.viewBox.baseVal;
          word.width = bandWidth(word);
          word.x = box.x - word.width + (box.width + word.width) * progress;
          setPhase(word, 'intro');
          if (elapsed >= 560) { word.width = 0; setPhase(word, fine.matches ? 'idle' : 'static'); }
          running = now - introAt < INTRO_MS;
        } else if (word === active) {
          const alpha = 1 - Math.exp(-dt / FOLLOW_MS);
          word.x += (word.targetX - word.x) * alpha;
          word.width += (word.targetWidth - word.width) * alpha;
          if (Math.abs(word.targetX - word.x) < 0.05 && Math.abs(word.targetWidth - word.width) < 0.05) {
            word.x = word.targetX;
            word.width = word.targetWidth;
          } else running = true;
        } else {
          leave(word, now);
          if (word.phase === 'leaving') {
            const duration = word.name === 'ampersand' ? AMPERSAND_EXIT_MS : EXIT_MS;
            const progress = Math.min(1, (now - word.leaveAt) / duration);
            word.width = word.leaveWidth * (1 - progress) ** 3;
            if (progress === 1) { word.width = 0; setPhase(word, fine.matches ? 'idle' : 'static'); }
            else running = true;
          }
        }
        paint(word);
      }
      if (introAt !== null && now - introAt >= INTRO_MS) introAt = null;
      if (running) schedule();
      else { previousTime = 0; root.dataset.typeMaskRaf = 'idle'; }
    };
    const schedule = () => {
      if (frame !== null || destroyed || document.hidden || !visible || reduced.matches) return;
      root.dataset.typeMaskRaf = 'running';
      frame = window.requestAnimationFrame(now => {
        try {
          tick(now);
        } catch {
          cleanup(); // A runtime SVG failure also restores the original fill.
        }
      });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !fine.matches || reduced.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const exit = () => { pointer = null; if (words.some(word => word.phase === 'active')) schedule(); };
    const invalidate = () => { geometryDirty = true; reset(); };
    const visibility = () => { if (document.hidden) reset(); };
    const preference = () => { reset(); };
    const flashFinished = (event: Event) => {
      if ((event as AnimationEvent).animationName === LINE_FLASH_ANIMATION) stopLineFlash();
    };
    const listen = <K extends keyof WindowEventMap>(target: Window, name: K, listener: (event: WindowEventMap[K]) => void) => {
      target.addEventListener(name, listener, { passive: true });
      cleanups.push(() => target.removeEventListener(name, listener));
    };
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerleave', exit, { passive: true });
    cleanups.push(() => { root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', exit); });
    divider?.addEventListener('animationend', flashFinished);
    divider?.addEventListener('animationcancel', flashFinished);
    cleanups.push(() => {
      divider?.removeEventListener('animationend', flashFinished);
      divider?.removeEventListener('animationcancel', flashFinished);
    });
    listen(window, 'resize', invalidate);
    listen(window, 'scroll', invalidate);
    listen(window, 'blur', reset);
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', preference);
    fine.addEventListener('change', preference);
    cleanups.push(() => {
      document.removeEventListener('visibilitychange', visibility);
      reduced.removeEventListener('change', preference);
      fine.removeEventListener('change', preference);
    });
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false;
      if (!visible) reset();
    });
    observer.observe(root);
    cleanups.push(() => observer.disconnect());
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(() => { geometryDirty = true; });
      for (const word of words) resize.observe(word.svg);
      cleanups.push(() => resize.disconnect());
    }
    root.dataset.typeMaskReady = 'true';
    root.dataset.typeMaskRaf = 'idle';
    if (!introComplete && !document.documentElement.dataset.namsMainNoteEntered) {
      introComplete = true;
      if (!reduced.matches && !document.hidden) { introAt = window.performance.now(); schedule(); }
      else reset();
    } else reset();
    return cleanup;
  } catch {
    cleanup(); // Failed enhancement leaves the original filled artwork and navigation intact.
    return () => {};
  }
}

export function useTypeMaskHero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => root.current ? attachTypeMasks(root.current) : undefined, []);
  return root;
}
