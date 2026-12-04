import {useLocale} from './settings';

const copy={
  ko:{hello:'안녕하세요. 코드로 구현까지 하는 디자이너 겸 개발자인 노남수입니다.',intro:'디자인으로 기초를 잡고, 코드로 구현합니다.',about:['디자인에서 구현까지,','과정을 연결하고 기록합니다.'],aboutDetail:'UI/UX · 시각 디자인 · 인터랙션',school:['계원예술대학교','디지털미디어디자인과'],expert:['UI/UX · 인터랙션 디자인','비주얼 · 브랜딩'],expertDetail:'웹 구현 · 3D 공간 구현',resume:'이력서',letter:'자기소개서',projects:'프로젝트 보기',pending:'준비 중'},
  ja:{hello:'こんにちは。コードで実装するデザイナー兼開発者、ノ・ナムスです。',intro:'デザインで基礎を築き、コードで実装します。',about:['デザインから実装まで、','プロセスをつなぎ、記録します。'],aboutDetail:'UI/UX · ビジュアルデザイン · インタラクション',school:['桂園芸術大学','デジタルメディアデザイン学科'],expert:['UI/UX · インタラクションデザイン','ビジュアル · ブランディング'],expertDetail:'ウェブ実装 · 3D空間の実装',resume:'履歴書',letter:'自己紹介書',projects:'プロジェクトを見る',pending:'準備中'},
  en:{hello:'Hi, I’m Namsu Noh, a designer and developer who builds with code.',intro:'I lay the foundation in design and bring it to life in code.',about:['From design to implementation,','I connect and document the process.'],aboutDetail:'UI/UX · Visual design · Interaction',school:['Kaywon University of Art & Design','Digital Media Design'],expert:['UI/UX · Interaction design','Visual · Branding'],expertDetail:'Web implementation · 3D spaces',resume:'Résumé',letter:'Cover letter',projects:'View projects',pending:'Coming soon'},
};
export function AboutPage(){
  const {locale}=useLocale(); const t=copy[locale];
  return <main id="main-content" tabIndex={-1} className="nams-about-page" data-locale={locale}>
    <div className="nams-about-content">
      <section className="nams-about-hero" aria-labelledby="nams-about-title">
        <span className="nams-about-mark" aria-hidden="true"/>
        <div className="nams-about-intro"><h1 id="nams-about-title"><span>DESIGNER</span><span>&amp; BUILDER.</span></h1><h2>{t.hello}</h2><p>{t.intro}</p></div>
      </section>
      <div className="nams-about-facts">
        <section><h2>ABOUT</h2><p><strong>{t.about[0]}</strong><br/>{t.about[1]}</p><p className="nams-about-muted">{t.aboutDetail}</p></section>
        <section><h2>EDUCATION</h2><p><strong>{t.school[0]}</strong><br/>{t.school[1]}</p><p className="nams-about-muted">2023.03 — 2027.02</p></section>
        <section><h2>EXPERTISE</h2><p>{t.expert[0]}<br/>{t.expert[1]}</p><p className="nams-about-muted">{t.expertDetail}</p></section>
        <section><h2>TOOLS</h2><p>Figma · VS Code<br/>Blender · After Effects</p><p className="nams-about-muted">AI : ChatGPT · Codex · Claude Code</p></section>
      </div>
      <nav className="nams-about-explore" aria-label="Explore"><h2>EXPLORE</h2><span role="link" aria-disabled="true" title={t.pending}>{t.resume}<span className="sr-only"> — {t.pending}</span></span><span role="link" aria-disabled="true" title={t.pending}>{t.letter}<span className="sr-only"> — {t.pending}</span></span><a href='/work/'>{t.projects}</a></nav>
    </div>
  </main>;
}
