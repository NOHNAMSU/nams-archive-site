import {useEffect} from 'react';
import paths from './type.json';
import {TypeWord, useTypeMaskHero} from './TypeMaskHero';
import {useLocale} from './settings';
import {popShowcase, pocketShowcase, noFixedFormShowcase} from './showcases';
import {ProjectShowcase, useShowcaseNavigation} from './ProjectShowcase';

const featured = [popShowcase, pocketShowcase, noFixedFormShowcase];

export function Main() {
  const {locale} = useLocale();
  const root = useTypeMaskHero();
  const {visit, open, close, finish, trigger} = useShowcaseNavigation(featured);
  useEffect(() => {
    try {sessionStorage.setItem('nams-featured', '1');} catch { /* Storage is optional. */ }
  }, []);

  return <main id="main-content" ref={root} tabIndex="-1" className="main-page">
    <h1 className="sr-only">DESIGNER BUILDER</h1>
    <TypeWord name="designer" box="90 167 832 124"/>
    <p className="main-statement">
      {locale === 'en' ? 'A designer who designs and builds.' : <>
        <span className="sr-only">직접 디자인하고, 구현까지 하는 디자이너</span>
        <svg aria-hidden="true" viewBox="682 345 552 34"><path fill="currentColor" d={paths.statement}/></svg>
      </>}
    </p>
    <TypeWord name="builder" box="1124 428 700 122"/>
    <section className="main-projects" aria-label={locale === 'en' ? 'Selected work' : '대표 작업'}>
      {featured.map(project => <a key={project.slug} className="main-feature"
        href={'/work/#project=' + project.slug} aria-haspopup="dialog"
        onClick={event => {
          if (event.button || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          open(project, event.currentTarget);
        }}>
        <span>{project.title}</span>
        <div className="main-photo"><img width="1120" height="700" alt={project.title}
          src={'/assets/projects/main/' + project.slug + '.webp'} aria-hidden="true"/></div>
      </a>)}
    </section>
    {visit && <ProjectShowcase key={visit.project.slug} fromMain visit={visit} locale={locale}
      trigger={trigger} onClose={close} onExit={finish}/>}
  </main>;
}
