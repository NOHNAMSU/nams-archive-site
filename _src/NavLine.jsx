import {useLayoutEffect, useRef} from 'react';
import {useDesktopMotion} from './desktop';

export function NavLine() {
  const line = useRef(null);
  const enabled = useDesktopMotion();
  useLayoutEffect(() => {
    if (!enabled) return;
    const bar = line.current, nav = bar.parentElement;
    const events = new AbortController();
    const options = {signal:events.signal};
    let active;
    function point(link) {
      active = link;
      if (!link) {
        bar.style.opacity = '0';
        return;
      }
      const rect = link.getBoundingClientRect();
      const x = rect.left - nav.getBoundingClientRect().left;
      bar.style.transform = 'translateX('+x+'px) scaleX('+rect.width+')';
      bar.style.opacity = '1';
    }
    const rest = () => point(nav.querySelector('a:focus-visible, a:hover') || nav.querySelector('[aria-current]'));
    for (const link of nav.querySelectorAll('a')) {
      link.addEventListener('pointerenter', () => point(link), options);
      link.addEventListener('focus', () => point(link), options);
    }
    nav.addEventListener('pointerleave', rest, options);
    nav.addEventListener('focusout', () => queueMicrotask(rest), options);
    const observer = new ResizeObserver(() => point(active));
    for (const link of nav.querySelectorAll('a')) observer.observe(link);
    window.addEventListener('resize', () => point(active), options);
    return () => {observer.disconnect(); events.abort();};
  }, [enabled]);
  return enabled ? <span ref={line} aria-hidden="true" className="nav-line"/> : null;
}
