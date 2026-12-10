import {useEffect, useRef, useState, type CSSProperties} from 'react';
import type {Mockup} from './showcases';

export function ShowcaseMockup({mockup, alt, enabled, reduce, en}: {
  mockup: Mockup; alt: string; enabled: boolean; reduce: boolean; en: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [playingArea, setPlayingArea] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const ready = near && !reduce && !failed && loaded.length === mockup.panels.length + 1;
  const running = enabled && ready && playingArea && visible && !paused;
  const {x,y,width,height,clip,insetTop=0,background} = mockup.screen;
  const trackLength = mockup.panels.reduce((total, panel) => total + panel.height / panel.width * width, insetTop);
  const travel = Math.max(0, (trackLength-height) / trackLength * 100);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    function syncVisibility() { setVisible(!document.hidden); }
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);

    if (!('IntersectionObserver' in window)) {
      setNear(true);
      return () => document.removeEventListener('visibilitychange', syncVisibility);
    }
    const warmup = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        warmup.disconnect();
      }
    }, {rootMargin:'320px 0px'});
    const playback = new IntersectionObserver(([entry]) => {
      setPlayingArea(entry.isIntersecting && entry.intersectionRatio >= .25);
    }, {threshold:.25});
    warmup.observe(element);
    playback.observe(element);
    return () => {
      warmup.disconnect();
      playback.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  function onReady(file: string, image: HTMLImageElement) {
    image.decode().then(() => {
      if (image.isConnected) setLoaded(previous => previous.includes(file) ? previous : [...previous,file]);
    }).catch(() => {
      if (image.isConnected) setFailed(true);
    });
  }

  // Position and travel use the authored pixel measurements, scaled only by the stage width.
  const screenStyle = {
    left:x/1920*100+'%', top:y/1080*100+'%', width:width/1920*100+'%', height:height/1080*100+'%',
    clipPath:clip, backgroundColor:background,
    '--mockup-travel': -travel+'%',
    '--mockup-duration': mockup.duration+'s',
  } as CSSProperties;

  return <div className="showcase-mockup" ref={stage} data-ready={ready} data-running={running} role="group" aria-label={alt}>
    <img className="showcase-mockup__poster" src={mockup.poster} width={1920} height={1080}
      alt="" loading="lazy" decoding="async"/>
    {near && !reduce && !failed && <>
      <img className="showcase-mockup__frame" src={mockup.frame} width={1920} height={1080} alt="" decoding="async"
        onLoad={event=>onReady(mockup.frame,event.currentTarget)} onError={()=>setFailed(true)}/>
      <div className="showcase-mockup__screen" style={screenStyle} aria-hidden="true">
        <div className="showcase-mockup__track" style={{paddingTop:insetTop/width*100+'%'}}>
          {mockup.panels.map(({src,width,height})=><img key={src} src={src} width={width} height={height} alt=""
            decoding="async" onLoad={event=>onReady(src,event.currentTarget)} onError={()=>setFailed(true)}/>)}
        </div>
      </div>
    </>}
    {enabled && ready && <button type="button" className="showcase-mockup__toggle" onClick={()=>setPaused(value=>!value)}>
      {en ? (paused ? 'Play scroll' : 'Pause scroll') : (paused ? '스크롤 재생' : '스크롤 일시정지')}
    </button>}
  </div>;
}
