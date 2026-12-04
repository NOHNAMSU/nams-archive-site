import {useEffect, useRef, useState} from 'react';
import paths from './type.json';
import {useTypeMaskHero} from './TypeMaskHero';
import {useLocale} from './settings';

const phrases = {
  ko:['직접 디자인하고, 구현까지 하는 디자이너','픽셀에서 코드까지, 직접 완성하는 디자이너','디자인과 코드를 연결해, 하나의 경험을 만드는 디자이너','디자인에서 멈추지 않고, 구현까지 이어가는 디자이너'],
  ja:['デザインから実装まで手がけるデザイナー','ピクセルからコードまで、自ら完成させるデザイナー','デザインとコードをつなぎ、ひとつの体験をつくるデザイナー','デザインで止まらず、実装までつなげるデザイナー'],
  en:['A designer who designs and builds.','From pixels to code, I bring ideas to life.','Connecting design and code to create one experience.','Taking design further, all the way to implementation.'],
};
function Slogan({locale}) {
  const [index,setIndex]=useState(0), [hover,setHover]=useState(false), [focus,setFocus]=useState(false);
  const [visible,setVisible]=useState(true), [reduced,setReduced]=useState(false);
  const remaining=useRef(4800);
  useEffect(()=>{
    const pref=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>{setVisible(!document.hidden);setReduced(pref.matches);if(pref.matches)setIndex(0)};
    sync(); document.addEventListener('visibilitychange',sync);pref.addEventListener('change',sync);
    return ()=>{document.removeEventListener('visibilitychange',sync);pref.removeEventListener('change',sync)};
  },[]);
  useEffect(()=>{
    if(hover||focus||!visible||reduced)return;
    const start=performance.now();
    let fired=false;
    const timer=setTimeout(()=>{fired=true;remaining.current=4800;setIndex(i=>(i+1)%phrases[locale].length)},remaining.current);
    return ()=>{clearTimeout(timer);if(!fired)remaining.current=Math.max(0,remaining.current-performance.now()+start)};
  },[hover,focus,visible,reduced,index,locale]);
  return <div className="slogan" role="group" aria-label={{ko:'메인 슬로건',en:'Main slogan',ja:'メインスローガン'}[locale]} tabIndex="0"
    onPointerEnter={e=>setHover(e.pointerType==='mouse')} onPointerLeave={()=>setHover(false)} onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}>
    <span key={index} className={index?'line enter-line':'line'}>{phrases[locale][index]}</span>
  </div>;
}
function Word({name,box,className}) {
  return <svg viewBox={box} className={className} aria-hidden="true"><g fill="currentColor"><path d={paths[name]}/></g></svg>;
}
export function Main() {
  const {locale}=useLocale(), root=useTypeMaskHero();
  const note={ko:'막혀도 멈추지 않고, 계속 성장합니다',ja:'壁にぶつかっても、歩みと成長を止めません。',en:'I keep moving, learning, and growing.'};
  return <main id="main-content" ref={root} tabIndex="-1" className="redesigned-main" data-locale={locale}>
    <h1 className="sr-only">DESIGNER &amp; BUILDER</h1>
    <div className="redesigned-main__design"><Word name="designer" box="382 315 824 126"/></div>
    <Slogan locale={locale}/>
    <div className="redesigned-main__builder"><Word name="amp" box="679 615 108 127" className="redesigned-main__ampersand"/><Word name="builder" box="844 615 695 127"/></div>
    <div className="redesigned-main__note"><p>DIGITAL PRODUCT DESIGN</p><p>{note[locale]}</p><p>FROM IDEA TO INTERACTION</p></div>
  </main>;
}
