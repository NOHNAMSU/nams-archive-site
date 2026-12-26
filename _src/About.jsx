import {useLayoutEffect,useRef} from 'react';
import {desktopMotion} from './desktop';
import {useLocale} from './settings';

const copy={
  ko:{hello:'안녕하세요. 코드로\u00a0구현까지\u00a0하는 디자이너\u00a0겸\u00a0개발자인 노남수입니다.',intro:'디자인으로 기초를 잡고, 코드로 구현합니다.',about:['디자인에서 구현까지,','과정을 연결하고 기록합니다.'],aboutDetail:'UI/UX · 시각 디자인 · 인터랙션',school:['계원예술대학교','디지털미디어디자인과'],expert:['UI/UX · 인터랙션 디자인','비주얼 · 브랜딩'],expertDetail:'웹 구현 · 3D 공간 구현',resume:'이력서',letter:'자기소개서',projects:'프로젝트 보기'},
  en:{hello:'Hi, I’m Namsu\u00a0Noh, a\u00a0designer and\u00a0developer who\u00a0builds with code.',intro:'I lay the foundation in design and bring it to life in code.',about:['From design to implementation,','I connect and document\u00a0the\u00a0process.'],aboutDetail:'UI/UX · Visual design · Interaction',school:['Kaywon University of Art\u00a0&\u00a0Design','Digital Media Design'],expert:['UI/UX · Interaction design','Visual · Branding'],expertDetail:'Web implementation · 3D spaces',resume:'Résumé',letter:'Cover letter',projects:'View projects'},
};
export function AboutPage(){
  const {locale}=useLocale(); const t=copy[locale];
  const mark=useRef(null);
  useLayoutEffect(()=>{
    if (!matchMedia(desktopMotion).matches) return;
    try {
      if (sessionStorage.getItem('nams-mark-intro')) return;
      sessionStorage.setItem('nams-mark-intro','1');
    } catch { return; }
    const node=mark.current;
    node.classList.add('mark-reveal');
    const end=window.setTimeout(()=>node.classList.remove('mark-reveal'),548);
    return ()=>{clearTimeout(end);node.classList.remove('mark-reveal');};
  },[]);
  const pdfDownload=locale==='en'?'Download PDF':'PDF 다운로드';
  return <main id="main-content" tabIndex={-1} className="nams-about-page" data-locale={locale}>
    <div className="nams-about-content">
      <section className="nams-about-hero" aria-labelledby="nams-about-title">
        <span ref={mark} className="nams-about-mark" aria-hidden="true"><i/><i/><i/></span>
        <div className="nams-about-intro"><h1 id="nams-about-title"><span>DESIGNER</span><span>&amp; BUILDER.</span></h1><h2>{t.hello}</h2><p>{t.intro}</p></div>
      </section>
      <div className="nams-about-facts">
        <section><h2>ABOUT</h2><p><strong>{t.about[0]}</strong><br/>{t.about[1]}</p><p className="nams-about-muted">{t.aboutDetail}</p></section>
        <section><h2>EDUCATION</h2><p><strong>{t.school[0]}</strong><br/>{t.school[1]}</p><p className="nams-about-muted">2023.03 — 2027.02</p></section>
        <section><h2>EXPERTISE</h2><p>{t.expert[0]}<br/>{t.expert[1]}</p><p className="nams-about-muted">{t.expertDetail}</p></section>
        <section><h2>TOOLS</h2><p>Figma · VS Code<br/>Blender · After Effects</p><p className="nams-about-muted nams-about-ai">AI : ChatGPT<span> · </span>Codex · Claude Code</p></section>
      </div>
      <nav className="nams-about-explore" aria-label="Explore">
        <h2>EXPLORE</h2>
        <a href="/assets/namsu-noh-resume.pdf?v=263b7ceeb9ff" download="노남수_이력서.pdf" title={pdfDownload}>
          {t.resume}<span className="sr-only"> — {pdfDownload}</span>
        </a>
        <a href="/assets/namsu-noh-cover-letter.pdf" download="자기소개서.pdf" title={pdfDownload}>
          {t.letter}<span className="sr-only"> — {pdfDownload}</span>
        </a>
        <a href="/work/">{t.projects}</a>
      </nav>
    </div>
  </main>;
}
