import {useEffect, useRef, useState} from 'react';
import {TypeHeadline, useTypeMaskHero} from './TypeMaskHero';
import {useLocale} from './settings';

const statements = {
  ko: [
    'UI 디자인과 개발을 함께하는 노남수입니다.',
    '웹과 앱을 넘어, 3D 공간까지 만듭니다.',
    '간결한 디자인과 섬세한 움직임을 추구합니다.',
  ],
  en: [
    'I’m Namsu\u00a0Noh, a UI designer and developer.',
    'I create websites, apps, and 3D spaces.',
    'I aim for clean design and subtle motion.',
  ],
};
const notes = {
  ko: [
    '막혀도 멈추지 않고, 계속 성장합니다.',
    '복잡한 문제를 단순하게 풀어냅니다.',
    '설계한 경험을 코드로 완성합니다.',
  ],
  en: [
    'I keep moving, learning, and growing.',
    'I simplify complex problems.',
    'I bring my designs to life with code.',
  ],
};
const firstStatementDelay = 2800;
const statementInterval = 4000;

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
  const remaining = useRef(firstStatementDelay);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function sync() {
      setPaused(document.hidden || motion.matches);
      if (motion.matches) {
        setTick(0);
        remaining.current = firstStatementDelay;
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
      // Alternate both sides on one shared clock after the initial delay.
      remaining.current = statementInterval / 2;
      setTick(value => value + 1);
    }, remaining.current);
    return () => {
      clearTimeout(timer);
      if (!fired) {
        remaining.current = matchMedia('(prefers-reduced-motion: reduce)').matches
          ? firstStatementDelay : Math.max(0, remaining.current - (performance.now() - started));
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
