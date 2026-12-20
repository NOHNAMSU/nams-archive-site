import {useEffect} from 'react';
import paths from './type.json';
import {TypeWord, useTypeMaskHero} from './TypeMaskHero';
import {useLocale} from './settings';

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
    <p className="main-statement">
      {locale === 'en' ? 'A designer who takes UI from design to code.' : <>
        <span className="sr-only">UI 디자인부터, 구현까지 하는 디자이너.</span>
        <svg aria-hidden="true" viewBox="683 514 694 42"><path fill="currentColor" d={paths.statement}/></svg>
      </>}
    </p>
    <TypeWord name="builder" box="1106 642 724 121"/>
    <p className="main-note">
      {locale === 'en' ? <>
        DIGITAL PRODUCT DESIGN<br/>
        I keep moving, learning, and growing.<br/>
        FROM IDEA TO INTERACTION
      </> : <>
        <span className="sr-only">DIGITAL PRODUCT DESIGN<br/>막혀도 멈추지 않고, 계속 성장합니다.<br/>FROM IDEA TO INTERACTION</span>
        <svg aria-hidden="true" viewBox="90 804 368 87"><path fill="currentColor" d={paths.note}/></svg>
      </>}
    </p>
  </main>;
}
