import {useEffect, useRef, useState} from 'react';

const imageUrl = '/assets/edition/metal-n.svg';

export function ContactMetal() {
  const holder = useRef(null);
  const controller = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let sequence = 0;
    function stop() {
      ++sequence;
      controller.current?.dispose();
      controller.current = null;
      setReady(false);
    }
    async function start() {
      stop();
      if (!media.matches || navigator.maxTouchPoints > 0) return;
      const ticket = sequence;
      try {
        const {createMetal} = await import(__CONTACT_METAL_URL__);
        if (sequence !== ticket) return;
        const renderer = await createMetal(holder.current, imageUrl, stop);
        if (sequence !== ticket) { renderer.dispose(); return; }
        controller.current = renderer;
        setReady(true);
      } catch {
        // The original SVG remains visible until a complete first frame exists.
        if (sequence === ticket) stop();
      }
    }
    start();
    media.addEventListener('change', start);
    return () => { media.removeEventListener('change', start); stop(); };
  }, []);

  return <div className="metal" ref={holder} data-active={ready || undefined}>
    <img width="578" height="474" src={imageUrl} alt=""/>
  </div>;
}
