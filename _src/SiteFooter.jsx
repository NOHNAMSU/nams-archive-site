import {links} from './settings';

export function Logo() {
  return <a className="brand" href="/" aria-label="NAM — Main">
    <img src="/assets/edition/nam.svg" alt="NAM" width="50" height="16"/>
  </a>;
}

export function SiteFooter({children}) {
  return <footer className="foot">
    <div><Logo/><p>Design × Code · Implementation</p></div>
    {children}
    <div className="foot-links">
      <a href={links.email}>E-mail</a> / <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
    </div>
  </footer>;
}
