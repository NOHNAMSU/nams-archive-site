import {useLayoutEffect, useRef, type ReactNode} from 'react';
import glyphs from './work-title-paths.json';

const title = 'WORK.';
const easing = 'cubic-bezier(.22, 1, .36, 1)';

type WorkHeadingProps = {
  category: string;
  count: number;
  ready: boolean;
  announcement: string;
  children: ReactNode;
};

export function WorkHeading({category, count, ready, announcement, children}: WorkHeadingProps) {
  const heading = useRef<HTMLDivElement>(null);
  const outgoing = useRef<HTMLSpanElement>(null);
  const incoming = useRef<HTMLSpanElement>(null);
  const sweep = useRef<HTMLSpanElement>(null);
  const period = useRef<HTMLSpanElement>(null);
  const last = useRef<{category: string; count: number}>(null);

  useLayoutEffect(() => {
    if (!ready) return;
    const previous = last.current;
    last.current = {category, count};
    if (!previous) return;

    const categoryChanged = previous.category !== category;
    const countChanged = previous.count !== count;
    if (!categoryChanged && !countChanged) return;
    if (heading.current) heading.current.dataset.workInteracted = '';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || document.hidden || !incoming.current?.animate) return;

    const animations: Animation[] = [];
    const play = (element: HTMLElement | null, frames: Keyframe[], duration: number, delay = 0) => {
      if (element) animations.push(element.animate(frames, {duration, delay, easing}));
    };

    if (countChanged && outgoing.current) {
      const direction = count < previous.count ? 1 : -1;
      outgoing.current.textContent = String(previous.count);
      play(outgoing.current, [
        {transform: 'translateY(0)', opacity: 1},
        {transform: `translateY(${direction * -100}%)`, opacity: 0},
      ], 240);
      play(incoming.current, [
        {transform: `translateY(${direction * 100}%)`, opacity: 0},
        {transform: 'translateY(0)', opacity: 1},
      ], 240);
    }
    if (categoryChanged) {
      play(sweep.current, [
        {clipPath: 'inset(-8px 100% -8px 0)', opacity: 0, offset: 0},
        {clipPath: 'inset(-8px 38% -8px 26%)', opacity: 1, offset: .5},
        {clipPath: 'inset(-8px 0 -8px 100%)', opacity: 0, offset: 1},
      ], 240);
      play(period.current, [
        {transform: 'translateY(0)'},
        {transform: 'translateY(-8px)'},
        {transform: 'translateY(0)'},
      ], 160, 80);
    }

    const cancel = () => animations.forEach(animation => animation.cancel());
    const onVisibility = () => { if (document.hidden) cancel(); };
    const onPreference = () => { if (reduced.matches) cancel(); };
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onPreference);
    return () => {
      cancel();
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onPreference);
    };
  }, [category, count, ready]);

  const titles = glyphs.map(({x, width, d}) => (
    <svg key={x} width={width} height={90} viewBox={`${x} 244 ${width} 90`}>
      <path d={d} fill="currentColor"/>
    </svg>
  ));

  return <div className="nams-work-heading" ref={heading}>
    <span className="work-count" aria-hidden="true">
      <span className="work-count__current" ref={incoming}>{count}</span>
      <span className="work-count__previous" ref={outgoing}/>
    </span>
    <h1 className="work-title" aria-label={title}>
      <span className="work-title__letters" aria-hidden="true">
        {titles.map((glyph, index) => <span className="work-title__glyph" key={glyph.key}>
          {index === titles.length - 1 ? <span ref={period} className="work-title__period">{glyph}</span> : glyph}
        </span>)}
      </span>
      <span ref={sweep} className="work-title__sweep" aria-hidden="true">
        {titles}
      </span>
    </h1>
    <span className="sr-only work-result-status" role="status" aria-atomic="true">{announcement}</span>
    {children}
  </div>;
}
