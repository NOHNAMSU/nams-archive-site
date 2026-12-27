import {createLens} from './heroLens';
import {prepareAssembly} from './heroAssembly';
import {desktopMotion} from './desktop';
import {useLayoutEffect, useRef} from 'react';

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
  useLayoutEffect(() => {
    const main = root.current!;
    const title = main.querySelector<SVGSVGElement>('[data-word]')!;
    const windows = title.querySelectorAll('rect[data-window]');
    const desktop = matchMedia(desktopMotion);
    const enabled = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    const events = new AbortController();
    const options = {signal:events.signal};
    const dark = () => document.documentElement.dataset.theme==='dark';
    const canvas = document.createElement('canvas');
    canvas.className='main-optics';
    canvas.setAttribute('aria-hidden','true');
    canvas.hidden=true;
    let lens:ReturnType<typeof createLens> = null;
    let layer:HTMLCanvasElement|null=null;
    let intro:ReturnType<typeof prepareAssembly> = null;
    let started=0, attempted=false;
    let rect=title.getBoundingClientRect(), area=main.getBoundingClientRect();
    let frame=0, last=0, exit=0, timer=0;
    let x=0, y=0, tx=0, ty=0, tiltX=0, tiltY=0;
    let width=0, opacity=0, goal=0;
    const radius = () => Math.min(196,152*innerWidth/1920);
    function geometry() {
      const names=['designer','coder'];
      return new Path2D(names.map(name=>document.getElementById('main-'+name)!.getAttribute('d')).join(' '));
    }
    function mask(size:number) {
      const center = 90+(x-rect.left)*1740/rect.width;
      for (const node of windows) {
        node.setAttribute('x',String(center-size/2));
        node.setAttribute('width',String(size));
      }
    }
    function endIntro() {
      if (!layer) return;
      intro=null;
      main.removeAttribute('data-assembling');
      layer.remove();
      layer=null;
    }
    function reset() {
      endIntro();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame=exit=width=opacity=goal=tiltX=tiltY=0;
      canvas.hidden=true;
      mask(0);
    }
    function measure() {
      rect=title.getBoundingClientRect();
      area=main.getBoundingClientRect();
    }
    function schedule() {
      if (frame || document.hidden) return;
      last=performance.now();
      frame=requestAnimationFrame(step);
    }
    function step(now:number) {
      frame=0;
      const dt=Math.max(0,now-last)/1000;
      last=now;
      if (intro) {
        if (now-started<800) {
          try { intro(now-started,dark()); } catch { endIntro(); }
          frame=requestAnimationFrame(step);
          return;
        }
        endIntro();
      }
      const k=1-Math.exp(-dt*(lens?24:31.25));
      const dx=tx-x, dy=ty-y;
      x+=dx*k; y+=dy*k;
      tiltX+=(Math.max(-1,Math.min(1,dx/65))-tiltX)*k;
      tiltY+=(Math.max(-1,Math.min(1,dy/65))-tiltY)*k;
      const remaining=exit?Math.max(0,1-(now-exit)/(desktop.matches?280:320)):1;
      if (!remaining) width=exit=0;
      const size=width*remaining**3;
      mask(size);
      if (lens) {
        opacity+=(goal-opacity)*(1-Math.exp(-dt*(goal>opacity?23:17)));
        if (Math.abs(goal-opacity)<.006) opacity=goal;
        canvas.hidden=!opacity;
        if (opacity) lens.draw(x,y,radius(),rect,opacity,tiltX,tiltY,size,dark());
      }
      const moving=Math.abs(dx)+Math.abs(dy)>.08 || Math.abs(tiltX)+Math.abs(tiltY)>.005;
      if (exit || opacity!==goal || ((width||opacity)&&moving)) frame=requestAnimationFrame(step);
    }
    function leave() {
      clearTimeout(timer);
      if (width&&!exit) exit=performance.now();
      goal=0;
      schedule();
    }
    function move(event:PointerEvent) {
      if (!enabled.matches || event.pointerType!=='mouse') return;
      if (!width&&!opacity) measure();
      const onTitle=event.target===title;
      if (desktop.matches && !attempted) {
        attempted=true;
        try { lens=createLens(canvas,geometry()); } catch { lens=null; }
        if (lens) document.body.append(canvas);
      }
      if (!lens&&!onTitle) {if (width&&!exit) leave();return;}
      clearTimeout(timer);
      tx=event.clientX; ty=event.clientY;
      if (!width&&!opacity) {x=tx;y=ty;}
      if (onTitle) {
        width=innerWidth>1100 ? 1740*216/1592 : Math.min(696,innerWidth/8*1740/rect.width);
        exit=0;
      } else if (width&&!exit) exit=performance.now();
      if (lens) {
        const near=Math.max(0,Math.min(1,Math.min(ty-area.top,area.bottom-ty)/radius()));
        const distance=Math.max(0,rect.top-ty,ty-rect.bottom);
        goal=(event.target as Element).closest('.main-statement,.main-note')?0:near*(1-.22*Math.min(1,distance/radius()));
        if (distance>radius()) timer=window.setTimeout(leave,980);
      }
      schedule();
    }
    function dispose() {
      reset();
      lens?.dispose();
      lens=null;
      canvas.remove();
      attempted=false;
    }
    if (desktop.matches && !document.documentElement.dataset.mainEntered) {
      layer=document.createElement('canvas');
      layer.className='main-optics main-assembly';
      layer.setAttribute('aria-hidden','true');
      try {
        intro=prepareAssembly(layer,geometry(),rect);
        if (intro) {
          document.body.append(layer);
          main.dataset.assembling='';
          started=performance.now();
          schedule();
        }
      } catch {endIntro();}
    }
    main.addEventListener('pointermove',move,options);
    main.addEventListener('pointerenter',move,options);
    main.addEventListener('pointerleave',leave,options);
    main.addEventListener('pointercancel',reset,options);
    canvas.addEventListener('webglcontextlost',()=>{dispose();attempted=true;},options);
    desktop.addEventListener('change',dispose,options);
    enabled.addEventListener('change',reset,options);
    document.addEventListener('visibilitychange',reset,options);
    for (const name of ['blur','scroll','resize','nams:themechange','nams:localechange']) {
      window.addEventListener(name,reset,options);
    }
    return () => {events.abort();dispose();};
  }, []);
  return root;
}
