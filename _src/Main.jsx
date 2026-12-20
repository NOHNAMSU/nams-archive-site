import {useEffect, useRef, useState} from 'react';
import {TypeWord, useTypeMaskHero} from './TypeMaskHero';
import {useLocale} from './settings';

const statements = {
  ko: [
    'UI 디자인부터, 구현까지 하는 디자이너.',
    '픽셀에서 코드까지, 직접 완성하는 디자이너',
    '디자인과 코드를 연결해, 하나의 경험을 만드는 디자이너',
  ],
  en: [
    'A designer who takes UI from design to code.',
    'From pixels to code, I bring ideas to life.',
    'Connecting design and code to create one experience.',
  ],
};
const statementInterval = 4800;

function Statement({locale}) {
  const [step, setStep] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(false);
  const remaining = useRef(statementInterval);
  const lines = statements[locale];

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function sync() {
      setPaused(document.hidden || motion.matches);
      if (motion.matches) {
        setStep(0);
        remaining.current = statementInterval;
      }
    }
    sync();
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (paused || hover || focus) return;
    const started = performance.now();
    let fired = false;
    const timer = setTimeout(() => {
      fired = true;
      remaining.current = statementInterval;
      setStep(value => value + 1);
    }, remaining.current);
    return () => {
      clearTimeout(timer);
      if (!fired) {
        remaining.current = matchMedia('(prefers-reduced-motion: reduce)').matches
          ? statementInterval : Math.max(0, remaining.current - (performance.now() - started));
      }
    };
  }, [step, paused, hover, focus]);

  return <div className="main-statement" tabIndex={0} role="group"
    aria-label={locale === 'en' ? 'Main slogan' : '메인 슬로건'}
    onPointerEnter={event => setHover(event.pointerType === 'mouse')}
    onPointerLeave={() => setHover(false)} onPointerCancel={() => setHover(false)}
    onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
    {lines.map((text, index) => (
      <span key={index} aria-hidden={index !== step % lines.length} className={step ? 'cycle' : undefined}>
        {locale === 'ko' && index === 0 ? <>
          <span className="sr-only">{text}</span>
          <svg aria-hidden="true" viewBox="683 514 694 42"><use fill="currentColor" href="#main-statement"/></svg>
        </> : text}
      </span>
    ))}
  </div>;
}

export function Main() {
  const {locale} = useLocale();
  const root = useTypeMaskHero();
  useEffect(() => {
    // Bookmarks from the previous Main still lead to the same showcase.
    if (location.hash.startsWith('#project=')) {
      location.replace('/work/' + location.hash);
      return;
    }
    try {sessionStorage.setItem('nams-type-intro', '1');} catch { /* Storage is optional. */ }
  }, []);

  return <main id="main-content" ref={root} tabIndex="-1" className="main-page">
    <h1 className="sr-only">DESIGNER BUILDER.</h1>
    <TypeWord name="designer" box="90 302 820 123"/>
    <Statement locale={locale}/>
    <TypeWord name="builder" box="1106 642 724 121"/>
    <p className="main-note">
      {locale === 'en' ? <>
        DIGITAL PRODUCT DESIGN<br/>
        I keep moving, learning, and growing.<br/>
        FROM IDEA TO INTERACTION
      </> : <>
        <span className="sr-only">DIGITAL PRODUCT DESIGN<br/>막혀도 멈추지 않고, 계속 성장합니다.<br/>FROM IDEA TO INTERACTION</span>
        <svg aria-hidden="true" viewBox="90 804 368 87"><use fill="currentColor" href="#main-note"/></svg>
      </>}
    </p>
  </main>;
}
