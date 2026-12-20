import {useEffect, useRef, useState} from 'react';

type ForMeScene = keyof typeof scenes;
export function isForMeScene(asset:string): asset is ForMeScene {
  return Object.prototype.hasOwnProperty.call(scenes,asset);
}

// Screen apertures are measured in the original 1920-wide artwork. Keep source
// aspect ratios and extend the dark UI background into any unused glass.
const panels = {
  mirror: {view:[1087.5,0,630,1120], height:1159},
  wardrobe: {view:[680,0,1150,863], height:901},
  care: {view:[273.25,0,636,1060], height:1241},
};
type Panel = keyof typeof panels;

function Display({name,x,y,width,height,radius,order}: {
  name:Panel; x:number; y:number; width:number; height:number; radius:number; order?:number;
}) {
  const id = (order ? 'closing' : name)+'-'+name;
  const [,,w,h] = panels[name].view;
  const k = Math.min(width/w, height/h);
  return <g className="fm-display" style={{animationDelay:((order ?? 1)*160)+'ms'}}>
    <clipPath id={'fm-glass-'+id}><rect x={x} y={y} width={width} height={height} rx={radius}/></clipPath>
    <g clipPath={'url(#fm-glass-'+id+')'}>
      <rect x={x} y={y} width={width} height={height} fill="#181614"/>
      <svg x={x+(width-w*k)/2} y={y+(height-h*k)/2} width={w*k} height={h*k}
        viewBox={panels[name].view.join(' ')} overflow="hidden">
        <use href={'#fm-'+id}/>
        {name==='mirror' && !order && <Greeting name="mirror"/>}
      </svg>
    </g>
  </g>;
}

// Mask only the bubble, retaining the original typography and tail.
function Greeting({name}: {name:'mirror'|'care'}) {
  const area = name==='mirror' ? {x:1216,y:96,width:376,height:136} : {x:320,y:160,width:328,height:184};
  return <g className="fm-greeting">
    <rect {...area} fill="#181614"/>
    <svg {...area} viewBox={Object.values(area).join(' ')} overflow="hidden">
      <g className="fm-message">
        <use href={'#fm-'+name+'-'+name}/>
      </g>
    </svg>
  </g>;
}

function Hardware() {
  return <>
    <clipPath id="fm-metal">
      <path clipRule="evenodd" d="M90 197L901 364Q1000 383 1000 485V1252H910V502Q910 441 856 429L90 266Z
        M370 303a14 17 0 1 0 28 0a14 17 0 1 0 -28 0Z M1607 0H1669V578H1607Z"/>
    </clipPath>
    <g clipPath="url(#fm-metal)">
      <g transform="skewX(-12)">
        <rect className="fm-glint" x="-360" y="192" width="352" height="1060" fill="url(#fm-shine)"/>
      </g>
      <rect className="fm-handle" x="1600" y="-320" width="80" height="320" fill="url(#fm-soft-hardware)"/>
    </g>
    <path className="fm-illuminate" fill="url(#fm-soft-hardware)" d="M1259 622H1523V1156H1259Z"/>
    <path className="fm-shelves" d="M1259 716l184 34M1259 826l238 35" stroke="#fff2dc" strokeWidth="4"/>
  </>;
}

function Mirror() {
  return <>
    <rect className="fm-wake" x="245" y="87" width="544" height="936" rx="14" fill="url(#fm-soft-mirror)"/>
    <Display name="mirror" x={245} y={87} width={544} height={936} radius={14}/>
    <rect className="fm-pair fm-glass" x="245" y="87" width="544" height="936" rx="14" fill="url(#fm-reflect-mirror)"/>
    <rect className="fm-pair" x="975" width="855" height="1120" fill="url(#fm-soft-mirror)"/>
  </>;
}

function Wardrobe() {
  return <>
    <rect className="fm-closet" x="139" y="56" width="221" height="552" fill="url(#fm-soft-wardrobe)"/>
    <rect className="fm-power" x="388" y="262" width="220" height="162" rx="3"/>
    <rect className="fm-pair" x="388" y="262" width="220" height="162" rx="3" fill="url(#fm-reflect-wardrobe)"/>
    <rect className="fm-pair" x="680" width="1150" height="863" fill="url(#fm-soft-wardrobe)"/>
    {/* Both panels share one timeline. Preserve the original scores and reveal the existing gold tracks. */}
    {[0,1,2].map(i=><g key={i}>
      <g className="fm-choice" style={{animationDelay:(320+i*120)+'ms'}} fill="#ffdfb7">
        <rect x="723" y={329+i*104} width="345" height="90" rx="16"/>
        <rect x="395" y={332+i*22} width="79" height="19" rx="4"/>
      </g>
      <rect className="fm-meter" style={{animationDelay:(720+i*80)+'ms'}} fill="#3c3533"
        x="1406" y={456+i*46.8} width={[324,252,306][i]} height="6" rx="3"/>
      <rect className="fm-meter" style={{animationDelay:(720+i*80)+'ms'}} fill="#292420"
        x="527" y={357+i*10} width={[65,49,61][i]} height="2"/>
    </g>)}
  </>;
}

function Care() {
  return <>
    <Greeting name="care"/>
    <rect className="fm-power" x="1440" y="235" width="73" height="133" rx="4"/>
    <rect className="fm-pair" x="1440" y="235" width="73" height="133" rx="4" fill="url(#fm-reflect-care)"/>
    <rect className="fm-pair" x="273" width="636" height="1060" fill="url(#fm-soft-care)"/>
    <clipPath id="fm-grip"><path d="M1611 441Q1600 441 1599 454V590Q1599 605 1611 605Z"/></clipPath>
    <g clipPath="url(#fm-grip)">
      <rect className="fm-grip" x="1598" y="337" width="16" height="104" fill="url(#fm-soft-care)"/>
    </g>
  </>;
}

function Closing() {
  return <>
    <Display name="mirror" x={316} y={308} width={328} height={628} radius={10} order={1}/>
    <Display name="wardrobe" x={1045} y={419} width={237} height={160} radius={4} order={2}/>
    <Display name="care" x={1473} y={379} width={52} height={93} radius={2} order={3}/>
    {[[480,320],[880,272],[1496,400]].map(([x,y],i)=>
      <g key={x} className="fm-finale" style={{animationDelay:(160+i*160)+'ms'}}>
        <ellipse cx={x} cy={y} rx={i===2?112:160} ry={i===2?160:240} fill="url(#fm-soft-closing)"/>
        <ellipse cx={i===1?1032:x} cy="984" rx={i===1?320:192} ry="72" fill="url(#fm-soft-closing)"/>
      </g>)}
  </>;
}

const scenes = {hardware:Hardware, mirror:Mirror, wardrobe:Wardrobe, care:Care, closing:Closing};
const sources:Record<ForMeScene,Panel[]> = {
  hardware:[], mirror:['mirror'], wardrobe:[], care:['care'], closing:['mirror','wardrobe','care'],
};

export function ForMeMotion({scene, height, directory, enabled, reduce}: {
  scene:ForMeScene; height:number; directory:string; enabled:boolean; reduce:boolean;
}) {
  const root = useRef<SVGSVGElement>(null);
  const [loaded,setLoaded] = useState(false);
  const [screens,setScreens] = useState(0);
  const [entered,setEntered] = useState(false);
  const [visible,setVisible] = useState(false);
  const Scene = scenes[scene];

  useEffect(()=>{
    const el = root.current;
    if (!el || !enabled || !window.IntersectionObserver) return;
    const base = el.previousElementSibling;
    if (!(base instanceof HTMLImageElement)) return;
    const prepare = () => setLoaded(base.naturalWidth>0);
    if (base.complete) prepare();
    base.addEventListener('load',prepare);
    const panel = el.closest('dialog')!;
    let ratio = 0;
    function update() {
      const inView = !document.hidden && ratio>0;
      setVisible(inView);
      if (inView && ratio>=.4) setEntered(true);
    }
    // Measure against the smaller of the slide and the scrollport for landscape phones.
    const observer = new IntersectionObserver(([entry])=>{
      ratio = entry.intersectionRect.height / Math.min(panel.clientHeight, entry.boundingClientRect.height);
      update();
    },{root:panel,threshold:[0,.08,.16,.24,.32,.4]});
    observer.observe(el);
    document.addEventListener('visibilitychange',update);
    return ()=>{
      observer.disconnect();
      base.removeEventListener('load',prepare);
      document.removeEventListener('visibilitychange',update);
    };
  },[enabled]);

  return <svg ref={root} aria-hidden="true" focusable="false" className={'fm-motion fm-'+scene}
    viewBox={'0 0 1920 '+height} data-running={visible && enabled} data-entered={entered || reduce}>
    {loaded && <>
      <defs>
        {sources[scene].map(name=><image key={name} id={'fm-'+scene+'-'+name}
          href={directory+name+'.svg'} width="1920" height={panels[name].height} onLoad={()=>setScreens(n=>Math.min(n+1,sources[scene].length))}/>)}
        <radialGradient id={'fm-soft-'+scene}>
          <stop stopColor="#ffe4bd"/><stop offset="1" stopColor="#ffce8a" stopOpacity="0"/>
        </radialGradient>
        {scene==='hardware' && <linearGradient id="fm-shine">
          <stop stopColor="white" stopOpacity="0"/><stop offset=".54" stopColor="#fff4da" stopOpacity=".88"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>}
        {(scene==='mirror'||scene==='wardrobe'||scene==='care') && <linearGradient id={'fm-reflect-'+scene} x2="1" y2=".4">
          <stop stopColor="#fff"/><stop offset=".49" stopColor="#ffe9d2" stopOpacity=".21"/>
          <stop offset=".5" stopColor="#fff" stopOpacity="0"/>
        </linearGradient>}
      </defs>
      {screens===sources[scene].length && <Scene/>}
    </>}
  </svg>;
}
