import {useEffect, useRef, useState, type CSSProperties} from 'react';
import type {Mockup} from './showcases';

export function ShowcaseMockup({mockup, stageHeight, alt, enabled, reduce, startOnOpen}: {
  mockup: Mockup; stageHeight: number; alt: string; enabled: boolean; reduce: boolean; startOnOpen: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [playingArea, setPlayingArea] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loaded, setLoaded] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const requiredImages = mockup.panels.length + 1;
  const shouldLoad = (startOnOpen || near) && !reduce;
  const ready = shouldLoad && !failed && loaded.length === requiredImages;
  const running = enabled && ready && (startOnOpen || playingArea) && visible;
  const {x,y,width,height,clip,insetTop=0} = mockup.screen;
  const trackLength = mockup.panels.reduce((total, panel) => total + panel.height / panel.width * width, insetTop);
  const travel = Math.max(0, (trackLength-height) / trackLength * 100);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    function syncVisibility() { setVisible(!document.hidden); }
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    if (startOnOpen) return () => document.removeEventListener('visibilitychange', syncVisibility);

    if (!('IntersectionObserver' in window)) {
      setNear(true);
      setPlayingArea(true);
      return () => document.removeEventListener('visibilitychange', syncVisibility);
    }
    const root = element.closest('dialog');
    const warmup = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        warmup.disconnect();
      }
    }, {root, rootMargin:'320px 0px'});
    const playback = new IntersectionObserver(([entry]) => {
      setPlayingArea(entry.isIntersecting && entry.intersectionRatio >= .05);
    }, {root, threshold:.05});
    warmup.observe(element);
    playback.observe(element);
    return () => {
      warmup.disconnect();
      playback.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, [startOnOpen]);

  function onReady(file: string) {
    setLoaded(previous => previous.includes(file) ? previous : [...previous,file]);
  }

  // Position and travel use the authored pixel measurements, scaled only by the stage width.
  const screenStyle = {
    left:x/1920*100+'%', top:y/stageHeight*100+'%', width:width/1920*100+'%', height:height/stageHeight*100+'%',
    clipPath:clip,
    '--mockup-travel': -travel+'%',
    '--mockup-duration': mockup.duration+'s',
  } as CSSProperties;

  return <div className="showcase-mockup" ref={stage} data-ready={ready} data-running={running}
    style={{aspectRatio:'1920 / '+stageHeight}} data-phone={mockup.phone} role="group" aria-label={alt}>
    <img className="showcase-mockup__poster" src={mockup.poster} width={1920} height={stageHeight}
      alt="" loading={startOnOpen && !reduce ? 'eager' : 'lazy'} decoding="async" onLoad={()=>onReady(mockup.poster)}/>
    {shouldLoad && !failed &&
      <div className="showcase-mockup__screen" style={screenStyle} aria-hidden="true">
        <div className="showcase-mockup__track" style={{paddingTop:insetTop/width*100+'%'}}>
          {mockup.panels.map(({src,width,height})=><img key={src} src={src}
            width={width} height={height} alt=""
            decoding="async" onLoad={()=>onReady(src)} onError={()=>setFailed(true)}/>)}
        </div>
      </div>}
  </div>;
}
