import {links,useLocale} from './settings';
const copy={
  ko:['새로운 프로젝트를\n함께 만들어가요.','디자인부터 구현까지, 함께 고민합니다.','이메일로 문의','2027년 2월부로 계원예술대학 졸업합니다.\n문의 주시면 바로 답장해드리겠습니다.','작업 분야','UI·UX 디자인 / 웹 디자인 · 구현','연락처','소셜'],
  en:['Let’s build a new\nproject together.','From design to implementation, together.','Send an email','I graduate from Kaywon University of Art & Design in February 2027.\nSend me a message and I’ll get back to you.','Practice','UI/UX design / Web design & development','Contact','Social'],
  ja:['新しいプロジェクトを\n一緒につくりましょう。','デザインから実装まで、一緒に考えます。','メールで問い合わせる','2027年2月に桂園芸術大学を卒業予定です。\nお問い合わせには速やかに返信いたします。','専門分野','UI・UXデザイン / Webデザイン・実装','連絡先','ソーシャル'],
};
export function Contact(){
  const {locale}=useLocale();
  const [title,sub,button,note,fields,skills,phone,social]=copy[locale];
  return <main className="contact" id="main-content" tabIndex="-1">
    <section className="contact-intro"><h1>{title}</h1><p>{sub}</p><a className="email-cta" href={links.email}>{button}</a><small>{note}</small></section>
    <img className="metal" src="/assets/edition/metal-n.svg" width="578" height="474" alt=""/>
    <dl><div><dt>{fields}</dt><dd>{skills}</dd></div><div><dt>{phone}</dt><dd><a href={links.phone}>010-5177-8426</a></dd></div>
    <div><dt>{social}</dt><dd><a href={links.behance} target="_blank" rel="noreferrer">Behance</a><a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></dd></div></dl>
  </main>;
}
