import {useEffect, useRef, useState} from 'react';
import {TypeHeadline, useTypeMaskHero} from './TypeMaskHero';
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
const notes = {
  ko: [
    '막혀도 멈추지 않고, 계속 성장합니다.',
    '작은 디테일까지, 끝까지 고민합니다.',
    '작은 차이로 더 나은 경험을 만듭니다.',
  ],
  en: [
    'I keep moving, learning, and growing.',
    'I work through every last detail.',
    'Small changes, a better experience.',
  ],
};
const statementInterval = 4800;

function Lines({lines, step}) {
  const current = step % lines.length;
  const previous = (step - 1) % lines.length;
  return lines.map((text, index) => (
    <span key={index} aria-hidden={index !== current}
      className={index === previous ? 'statement-out' : step && index === current ? 'statement-in' : undefined}>
      {text}
    </span>
  ));
}

function Statements({locale, children}) {
  const [tick, setTick] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(false);
  const remaining = useRef(statementInterval);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function sync() {
      setPaused(document.hidden || motion.matches);
      if (motion.matches) {
        setTick(0);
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
      // Keep the first full reading interval, then alternate on one shared clock.
      remaining.current = statementInterval / 2;
      setTick(value => value + 1);
    }, remaining.current);
    return () => {
      clearTimeout(timer);
      if (!fired) {
        remaining.current = matchMedia('(prefers-reduced-motion: reduce)').matches
          ? statementInterval : Math.max(0, remaining.current - (performance.now() - started));
      }
    };
  }, [tick, paused, hover, focus]);

  const reading = {
    tabIndex: 0, role: 'group',
    onPointerEnter: event => setHover(event.pointerType === 'mouse'),
    onPointerLeave: () => setHover(false),
    onPointerCancel: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
  };
  return <>
    <div className="main-statement statement-lines" {...reading}
      aria-label={locale === 'en' ? 'Main slogan' : '메인 슬로건'}>
      <Lines lines={statements[locale]} step={Math.ceil(tick / 2)}/>
    </div>
    {children}
    <p className="main-note">
      DIGITAL PRODUCT DESIGN
      <span className="statement-lines" {...reading}
        aria-label={locale === 'en' ? 'Design approach' : '디자인 자세'}>
        <Lines lines={notes[locale]} step={Math.floor(tick / 2)}/>
      </span>
      FROM IDEA TO INTERACTION
    </p>
  </>;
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
    <h1 className="sr-only">DESIGNER &amp; CODER</h1>
    <Statements locale={locale}><TypeHeadline/></Statements>
  </main>;
}
