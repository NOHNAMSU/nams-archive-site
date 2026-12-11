import {useEffect, useRef, useState, type CSSProperties} from 'react';
import type {Mockup} from './showcases';

export function ShowcaseMockup({mockup, alt, enabled, reduce, english}: {
  mockup: Mockup; alt: string; enabled: boolean; reduce: boolean; english: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const playhead = useRef(0);
  const [near, setNear] = useState(false);
  const [playingArea, setPlayingArea] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loaded, setLoaded] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [playPreference, setPlayPreference] = useState<boolean | null>(null);
  const frame = mockup.frame === mockup.poster ? undefined : mockup.frame;
  const requiredImages = mockup.panels.length + (frame ? 1 : 0);
  const wantsPlayback = playPreference ?? !reduce;
  const shouldLoad = loaded.length > 0 || (near && !reduce) || playPreference === true;
  const ready = shouldLoad && (!reduce || Boolean(mockup.playbackControls)) && !failed && loaded.length === requiredImages;
  const running = enabled && ready && wantsPlayback && playingArea && visible;
  const {x,y,width,height,clip,insetTop=0} = mockup.screen;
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
  }, []);

  useEffect(() => {
    if (!running || !mockup.playbackControls || !screen.current) return;
    const viewport = screen.current;
    const duration = mockup.duration * 1000;
    let lastTime: number | undefined;
    let request: number;
    function advance(time: number) {
      if (lastTime !== undefined) playhead.current = (playhead.current + Math.min(time-lastTime, 48)) % duration;
      lastTime = time;
      const phase = playhead.current / duration;
      const progress = phase < .54 ? phase / .54 : phase < .61 ? 1 : Math.max(0,(.97-phase)/.36);
      const eased = progress * progress * (3 - 2 * progress);
      // Scroll the clipped viewport so playback doesn't depend on a tall transformed layer.
      viewport.scrollTop = eased * (viewport.scrollHeight - viewport.clientHeight);
      request = requestAnimationFrame(advance);
    }
    request = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(request);
  }, [running, mockup.duration, mockup.playbackControls]);

  function onReady(file: string) {
    setLoaded(previous => previous.includes(file) ? previous : [...previous,file]);
  }

  function togglePlayback() {
    if (failed) {
      setLoaded([]);
      setFailed(false);
      setRetry(count => count+1);
      playhead.current = 0;
      setPlayPreference(true);
      return;
    }
    setPlayPreference(!wantsPlayback);
  }

  // Position and travel use the authored pixel measurements, scaled only by the stage width.
  const screenStyle = {
    left:x/1920*100+'%', top:y/1080*100+'%', width:width/1920*100+'%', height:height/1080*100+'%',
    clipPath:clip,
    '--mockup-travel': -travel+'%',
    '--mockup-duration': mockup.duration+'s',
  } as CSSProperties;

  const controlLabel = failed ? (english ? 'Retry animation' : '모션 다시 불러오기') :
    wantsPlayback ? (english ? 'Pause animation' : '모션 일시정지') : (english ? 'Play animation' : '모션 재생');
  return <div className="showcase-mockup" ref={stage} data-ready={ready} data-running={running}
    data-native-scroll={mockup.playbackControls || undefined}
    data-replace-poster={ready && Boolean(frame)} role="group" aria-label={alt}>
    {mockup.poster && <img className="showcase-mockup__poster" src={mockup.poster} width={1920} height={1080}
      alt="" loading="lazy" decoding="async"/>}
    {shouldLoad && !failed && <>
      {frame && <img className="showcase-mockup__frame" src={frame} width={1920} height={1080} alt="" decoding="async"
        onLoad={()=>onReady(frame)} onError={()=>setFailed(true)}/>}
      <div className="showcase-mockup__screen" ref={screen} style={screenStyle} aria-hidden="true">
        <div className="showcase-mockup__track" style={{paddingTop:insetTop/width*100+'%'}}>
          {mockup.panels.map(({src,width,height,srcSet,sizes})=><img key={src} src={retry ? src+'?retry='+retry : src}
            srcSet={retry ? undefined : srcSet} sizes={sizes}
            width={width} height={height} alt=""
            decoding="async" onLoad={()=>onReady(src)} onError={()=>setFailed(true)}/>)}
        </div>
      </div>
    </>}
    {mockup.playbackControls && <button className="showcase-mockup__control" type="button" disabled={!enabled}
      aria-label={controlLabel} title={controlLabel} onClick={togglePlayback}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
        {wantsPlayback && !failed ? <path d="M5 4h2.5v10H5zm5.5 0H13v10h-2.5z"/> : <path d="m6 3.5 9 5.5-9 5.5z"/>}
      </svg>
    </button>}
  </div>;
}
