import {Main} from './Main';
import {AboutPage} from './About';
import {WorkPage} from './Work';
import {Contact} from './Contact';
import {Settings,useLocale,links} from './settings';

function Logo({footer = false}){return <a className="brand" href="/" aria-label="NAMS ARCHIVE — Main"><img src={footer ? "/assets/edition/footer-logo.svg" : "/assets/edition/logo.svg"} alt="NAMS" width={footer ? 76 : 80} height="20"/></a>}
export function App({page}){
  const {locale}=useLocale();
  const Page={main:Main,work:WorkPage,about:AboutPage,contact:Contact}[page];
  return <>
    <a className="skip" href="#main-content">{{ko:'본문으로 건너뛰기',en:'Skip to content'}[locale]}</a>
    <header className="mast"><Logo/><nav aria-label={{ko:'주요 메뉴',en:'Main navigation'}[locale]}>
    {['Work','About','Contact'].map(name=><a key={name} aria-current={page===name.toLowerCase()?'page':undefined} href={'/'+name.toLowerCase()+'/'}>{name}</a>)}
    </nav><Settings locale={locale}/></header>
    {Page?<Page/>:<main id="main-content" className="missing"><h1>404</h1><a href="/">NAMS ARCHIVE →</a></main>}
    <footer className="foot"><div><Logo footer/><p>Design × Code · Implementation</p></div><div className="foot-links"><a href={links.email}>E-mail</a> / <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a></div></footer>
  </>;
}
