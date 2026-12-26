import {coverUrl,covers} from './covers';
import {desktopMotion,useDesktopMotion} from './desktop';
import {useEffect, useRef, useState, type CSSProperties} from 'react';

export function WorkPreview() {
  const enabled = useDesktopMotion();
  const [requested,request] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!enabled) return;
    const menu = document.querySelector<HTMLAnchorElement>('.mast a[href="/work/"]')!;
    const row = strip.current!;
    const main = row.parentElement!;
    const title = main.querySelector('[data-word]')!;
    const events = new AbortController();
    const options = {signal:events.signal};
    function hide() {
      delete main.dataset.preview;
    }
    function show() {
      const box = row.getBoundingClientRect();
      const text = main.querySelector('.main-statement')!.getBoundingClientRect();
      if (box.top < main.getBoundingClientRect().top || box.bottom + 16 > title.getBoundingClientRect().top ||
          box.left < text.right + 16 || title.matches(':hover')) return;
      main.dataset.preview = 'true';
      request(true);
    }
    menu.addEventListener('pointerenter', show, options);
    menu.addEventListener('focus', show, options);
    menu.addEventListener('blur', hide, options);
    menu.addEventListener('pointerleave', hide, options);
    title.addEventListener('pointerenter', hide, options);
    window.addEventListener('blur', hide, options);
    window.addEventListener('resize', hide, options);
    document.addEventListener('visibilitychange', hide, options);
    if (menu.matches(':hover,:focus-visible')) show();
    return () => {events.abort();hide();};
  }, [enabled]);
  return enabled ? <div ref={strip} className="work-preview" aria-hidden="true">
    {covers.slice(0,3).map((name,i)=><span key={name}>
      {requested && <img src={coverUrl(name)} alt="" width="852" height="524"
        style={{'--order':i} as CSSProperties}
        onLoad={e=>{e.currentTarget.dataset.ready='';}}/>}
    </span>)}
  </div> : null;
}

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
      <clipPath id="headline-letters"><use href="#main-designer"/><use href="#main-coder"/></clipPath>
      <linearGradient id="amp-mix" gradientUnits="userSpaceOnUse" x1="1038" x2="1156">
        <stop stopColor="black"/><stop offset="1" stopColor="white"/>
      </linearGradient>
      <mask id="coder-mix" maskUnits="userSpaceOnUse" {...bounds}>
        <rect {...bounds} fill="url(#amp-mix)"/>
      </mask>
    </defs>
    <g clipPath="url(#headline-letters)">
      <g clipPath="url(#headline-edge)"><g className="headline-art">
        <image data-cover={coverUrl('pocket')} x="-184" y="346" width="1360" height="838" preserveAspectRatio="xMidYMid slice"/>
        <image data-cover={coverUrl('pop-ing')} x="1024" y="296" width="832" height="512" preserveAspectRatio="xMidYMid slice" mask="url(#coder-mix)"/>
      </g></g>
    </g>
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
    const desktop = matchMedia(desktopMotion);
    const events = new AbortController();
    const options = {signal:events.signal};
    const words = Array.from(root.current!.querySelectorAll<SVGSVGElement>('[data-word]'), svg => ({
      svg, art:svg.querySelector<SVGGElement>('.headline-art')!, windows:svg.querySelectorAll('rect[data-window]'), x:0, target:0, width:0, exit:0
    }));
    let frame = 0, last = 0;

    function draw(word:typeof words[number], width:number) {
      if (desktop.matches && width) {
        const offset = (word.x - 960) / 870 * 8;
        word.art.setAttribute('transform', 'translate('+offset+' 0)');
      }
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
        word.art.classList.remove("active");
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
        const amount = word.exit ? Math.max(0, Math.min(1, 1-(now-word.exit)/(desktop.matches ? 280 : 320))) : 1;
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
      const images = Array.from(word.art.querySelectorAll('image'));
      for (const img of images) {
        img.addEventListener('load', () => {
          img.dataset.ready = '';
          if (images.every(el => el.hasAttribute('data-ready'))) word.art.classList.add('ready');
        }, options);
      }
      const move = (e:PointerEvent) => {
        if (!enabled.matches || e.pointerType !== 'mouse') return;
        if (desktop.matches && (!word.width || word.exit)) {
          word.art.classList.add('active');
          for (const img of images) {
            if (!img.hasAttribute('href')) img.setAttribute('href', img.dataset.cover!);
          }
        }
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
        word.art.classList.remove('active');
        word.exit = performance.now();
        schedule();
      }, options);
      word.svg.addEventListener('pointercancel', reset, options);
    }
    desktop.addEventListener('change', reset, options);
    enabled.addEventListener('change', reset, options);
    document.addEventListener('visibilitychange', reset, options);
    window.addEventListener('blur', reset, options);
    window.addEventListener('scroll', reset, options);
    window.addEventListener('resize', reset, options);
    return () => {events.abort(); reset();};
  }, []);
  return root;
}
