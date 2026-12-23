import {useEffect, useRef} from 'react';

export function TypeHeadline() {
  // Both halves share one pointer window across the original SVG coordinates.
  const bounds = {x:86, y:455, width:1748, height:142};
  return <svg viewBox="90 459 1740 134" data-word="headline" aria-hidden="true">
    <defs>
      <mask id="headline-fill" maskUnits="userSpaceOnUse" {...bounds}>
        <rect {...bounds} fill="white"/>
        <rect {...bounds} width="0" data-window="" fill="black"/>
      </mask>
      <clipPath id="headline-edge"><rect {...bounds} width="0" data-window=""/></clipPath>
    </defs>
    {['designer','coder'].map(name => <g key={name} className={'headline-'+name}>
      <g stroke="currentColor" strokeWidth="1.5" fill="none">
        <use href={'#main-'+name} className="main-intro-edge"/>
        <use href={'#main-'+name} clipPath="url(#headline-edge)"/>
      </g>
      <g mask="url(#headline-fill)"><use className="main-fill" href={'#main-'+name} fill="currentColor"/></g>
    </g>)}
  </svg>;
}

export function useTypeMaskHero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const enabled = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    const events = new AbortController();
    const options = {signal:events.signal};
    const words = Array.from(root.current!.querySelectorAll<SVGSVGElement>('[data-word]'), svg => ({
      svg, windows:svg.querySelectorAll('rect[data-window]'), x:0, target:0, width:0, exit:0
    }));
    let frame = 0, last = 0;

    function draw(word:typeof words[number], width:number) {
      for (const rect of word.windows) {
        rect.setAttribute('x', String(word.x - width / 2));
        rect.setAttribute('width', String(width));
      }
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const word of words) {
        word.width = word.exit = 0;
        draw(word, 0);
      }
    }
    function step(now:number) {
      frame = 0;
      const blend = 1 - Math.exp(-Math.max(0,now-last) / 32);
      last = now;
      let moving = false;
      for (const word of words) {
        if (!word.width) continue;
        word.x += (word.target - word.x) * blend;
        if (Math.abs(word.target - word.x) < .1) word.x = word.target;
        const amount = word.exit ? Math.max(0, Math.min(1, 1-(now-word.exit)/320)) : 1;
        if (!amount) word.width = 0;
        draw(word, word.width * amount ** 3);
        if (word.width && (word.exit || word.x !== word.target)) moving = true;
      }
      if (moving) frame = requestAnimationFrame(step);
    }
    function schedule() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
    for (const word of words) {
      const move = (e:PointerEvent) => {
        if (!enabled.matches || e.pointerType !== 'mouse') return;
        const rect = word.svg.getBoundingClientRect(), box = word.svg.viewBox.baseVal;
        const k = box.width / rect.width;
        word.target = box.x + (e.clientX - rect.left) * k;
        if (!word.width) word.x = word.target;
        // Preserve the original reveal ratio as the headline scales with its grid.
        word.width = innerWidth > 1100
          ? box.width * (216 / 1592)
          : Math.min(box.width * .4, innerWidth / 8 * k);
        word.exit = 0;
        schedule();
      };
      word.svg.addEventListener('pointerenter', move, options);
      word.svg.addEventListener('pointermove', move, options);
      word.svg.addEventListener('pointerleave', () => {
        if (!word.width) return;
        word.exit = performance.now();
        schedule();
      }, options);
      word.svg.addEventListener('pointercancel', reset, options);
    }
    enabled.addEventListener('change', reset, options);
    document.addEventListener('visibilitychange', reset, options);
    window.addEventListener('blur', reset, options);
    window.addEventListener('scroll', reset, options);
    window.addEventListener('resize', reset, options);
    return () => {events.abort(); reset();};
  }, []);
  return root;
}
