import {expandCover,selectedCover} from './coverTransition';
import {ForMeMotion, isForMeScene} from './ForMeMotion';
import {useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties} from 'react';
import {createPortal} from 'react-dom';
import type {Showcase} from './showcases';
import {ShowcaseMockup} from './ShowcaseMockup';
import {ShowcaseClip} from './ShowcaseClip';
import {SkyGardenCompare} from './SkyGardenCompare';
import {SiteFooter} from './SiteFooter';

const prefix = '#project=';
const retryUrl = (url: string, retry?: number) => retry ? url + '?retry=' + retry : url;
type Visit = {project: Showcase; scroll: number; closing: boolean};

export function useShowcaseNavigation(projects: Showcase[]) {
  const [visit, setVisit] = useState<Visit | null>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const leaving = useRef(false);
  useEffect(() => {
    function sync() {
      leaving.current = false;
      const project = projects.find(p => location.hash === prefix + p.slug);
      if (!project) {
        setVisit(current => current && {...current, closing:true});
        return;
      }
      // Give bookmarks and new tabs a real Work entry for Back and Forward.
      if (history.state?.showcase !== project.slug) {
        const detail = location.href;
        history.replaceState(history.state, '', location.pathname + location.search);
        history.pushState({showcase:project.slug, workScroll:window.scrollY}, '', detail);
      }
      setVisit({project, scroll:history.state.workScroll ?? 0, closing:false});
    }
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, [projects]);

  function open(project: Showcase, anchor: HTMLAnchorElement) {
    if (visit || location.hash === prefix + project.slug) return;
    trigger.current = anchor;
    const scroll = window.scrollY;
    history.pushState({showcase:project.slug, workScroll:scroll}, '', prefix + project.slug);
    setVisit({project, scroll, closing:false});
  }
  const close = useCallback(() => {
    if (!leaving.current && location.hash.startsWith(prefix)) {
      leaving.current = true;
      history.back();
    }
  }, []);
  const finish = useCallback(() => setVisit(current => current?.closing ? null : current), []);
  return {visit, open, close, finish, trigger};
}

type Props = {
  visit: Visit; locale: string; onClose: () => void; onExit: () => void;
  trigger: {current: HTMLAnchorElement | null};
};

export function ProjectShowcase({visit, locale, onClose, onExit, trigger}: Props) {
  const {project, closing, scroll} = visit;
  const dialog = useRef<HTMLDialogElement>(null);
  const hero = useRef<HTMLImageElement>(null);
  const [prepared, setPrepared] = useState(false);
  const [settled, setSettled] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const [retries, setRetries] = useState<Record<string, number>>({});
  const heroRetry = retries[project.sections[0].asset];
  const [reduce, setReduce] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [fromCard] = useState(()=>Boolean(selectedCover(trigger.current,project.slug)));
  const canOpen = prepared || (!fromCard && Boolean(project.opening));
  const sections = project.opening && !prepared ? project.sections.slice(0, 1) : project.sections;
  const en = locale === 'en';

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduce(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);

  useLayoutEffect(() => {
    const panel = dialog.current!;
    const doc = document.documentElement;
    const archive = document.getElementById('archive')!;
    const overflow = doc.style.overflow, gutter = doc.style.scrollbarGutter;
    const returnTo = trigger.current?.isConnected && trigger.current.hash === prefix + project.slug ? trigger.current :
      Array.from(archive.querySelectorAll<HTMLAnchorElement>('.showcase-link')).find(a => a.hash === prefix + project.slug);
    if (window.innerWidth > doc.clientWidth) doc.style.scrollbarGutter = 'stable';
    doc.style.overflow = 'hidden';
    // Set native dialog focus before opening so it cannot scroll to a footer link.
    panel.autofocus = true;
    panel.showModal();
    panel.focus({preventScroll:true});
    panel.scrollTop = 0;
    archive.style.setProperty('--showcase-origin', (scroll + window.innerHeight / 2) + 'px');
    return () => {
      panel.close();
      archive.removeAttribute('data-showcase');
      archive.style.removeProperty('--showcase-origin');
      doc.style.overflow = overflow;
      doc.style.scrollbarGutter = gutter;
      if (returnTo?.isConnected) returnTo.focus({preventScroll:true});
      window.scrollTo({top:scroll, behavior:'instant'});
    };
  }, [project, scroll, trigger]);

  useEffect(() => {
    let active = true;
    const img = hero.current;
    if (img) img.decode().then(() => {if (active) setPrepared(true);}).catch(() => {
      if (active) {
        setFailed(prev => Array.from(new Set([...prev, project.sections[0].asset])));
        setPrepared(true);
      }
    });
    return () => {active = false;};
  }, [project, heroRetry]);

  // Preserve the on-screen transform when Back/Forward reverses a transition.
  useLayoutEffect(() => {
    const panel = dialog.current!;
    const archive = document.getElementById('archive')!;
    if (closing && !canOpen) {onExit(); return;}
    if (!canOpen) return;
    const finish = () => {if (closing) onExit(); else setSettled(true);};
    const image = fromCard && selectedCover(trigger.current,project.slug);
    if (image && !reduce && panel.animate && hero.current?.naturalWidth && CSS.supports('clip-path','inset(0 round 0)')) {
      setSettled(false);
      return expandCover(panel,image,closing,finish);
    }
    panel.style.clipPath = '';
    delete panel.dataset.coverFrame;
    archive.dataset.showcase = closing ? 'return' : 'open';
    setSettled(false);
    const from = getComputedStyle(panel).transform;
    const to = closing ? 'translateX(100%)' : 'translateX(0%)';
    panel.style.transform = to;
    if (reduce || !panel.animate) {finish(); return;}
    const motion = panel.animate([{transform:from}, {transform:to}], {
      duration:closing ? 700 : project.opening?.duration ?? 900,
      easing:closing ? 'cubic-bezier(.76,0,.24,1)' : 'cubic-bezier(.22,1,.36,1)',
    });
    motion.onfinish = finish;
    return () => {
      panel.style.transform = getComputedStyle(panel).transform;
      motion.onfinish = null;
      motion.cancel();
    };
  }, [canOpen, closing, reduce, onExit, project, fromCard, trigger]);

  const topButton = <button className="showcase-top" type="button" disabled={!settled || closing}
    aria-label={en?'Back to top of project':'상세 페이지 맨 위로'} onClick={()=>{
      const panel = dialog.current;
      if (!panel) return;
      panel.focus({preventScroll:true});
      panel.scrollTo({top:0, behavior:reduce?'instant':'smooth'});
    }}><span aria-hidden="true">↑</span></button>;

  return createPortal(<dialog ref={dialog} tabIndex={-1} className="project-showcase" data-project={project.slug} data-site-footer={project.siteFooter}
    aria-label={project.title} aria-busy={!prepared} data-settled={settled && !closing}
    style={{backgroundColor:!prepared ? project.opening?.background : undefined}}
    onKeyDown={event => {
      if (event.key !== 'Tab') return;
      if (!settled || closing) {event.preventDefault(); return;}
      const selectors = 'button:not(:disabled), a[href], input:not(:disabled)';
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selectors))
        .filter(control=>!control.closest('[inert]'));
      const first = controls[0], last = controls[controls.length - 1];
      if (!first) {event.preventDefault(); return;}
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }}
    onCancel={event => {event.preventDefault(); onClose();}}>
    {sections.map((section, index) => {
      const responsiveCopy = project.siteFooter && section.paragraphs;
      const isFooter = section.asset === 'footer';
      const retry = retries[section.asset];
      const src = retryUrl(section.image?.src ?? project.directory + section.asset + '.svg', retry);
      return <div key={section.asset} data-copy={responsiveCopy ? true : undefined} style={section.cards ? {aspectRatio:"1920 / "+section.height} : undefined}
        className={isFooter ? 'showcase-section showcase-footer' : 'showcase-section'}>
      {section.cards ? null :
      section.comparison ? <SkyGardenCompare comparison={section.comparison} locale={locale} enabled={settled && !closing}/> :
      section.mockup ? <ShowcaseMockup mockup={section.mockup} stageHeight={section.height} alt={section.alt}
        startOnOpen={project.slug === 'pop-ing'} enabled={settled && !closing} reduce={reduce}/> :
      <img ref={index === 0 ? hero : undefined} src={src} srcSet={retry ? undefined : section.image?.srcSet}
        sizes={section.image?.srcSet ? '100vw' : undefined}
        width={1920} height={section.height} loading={index === 0 ? 'eager' : 'lazy'}
        fetchPriority={index === 0 ? 'high' : undefined} decoding="async"
        alt={responsiveCopy ? '' : section.alt} lang="ko" onError={() => setFailed(prev => prev.includes(section.asset) ? prev : [...prev, section.asset])}/>}
      {project.slug==='for-me' && isForMeScene(section.asset) && !failed.includes(section.asset) && <ForMeMotion key={retry} scene={section.asset}
        height={section.height} directory={project.directory} enabled={settled && !closing} reduce={reduce}/>}
      {section.clips?.map(({asset,smallAsset,x,y,width,height})=><ShowcaseClip key={asset}
        src={project.directory+asset} smallSrc={smallAsset ? project.directory+smallAsset : undefined}
        enabled={settled && !closing} reduce={reduce}
        style={{left:x/1920*100+'%',top:y/section.height*100+'%',width:width/1920*100+'%',height:height/section.height*100+'%'}}/>)}
      {section.paragraphs && <div className="sr-only" lang="ko">{responsiveCopy && <h2>{section.alt}</h2>}{section.paragraphs.map(p => <p key={p}>{p}</p>)}</div>}
      {section.cards?.map(({asset,alt,x,y,width,height})=><div className="showcase-gallery-card" key={asset}
        style={{left:x/1920*100+'%',top:y/section.height*100+'%',width:width/1920*100+'%',height:height/section.height*100+'%'}}>
        <img src={project.directory+asset} alt={alt} lang="ko" loading="lazy" decoding="async"/>
      </div>)}
      {failed.includes(section.asset) && <button type="button" className="showcase-retry" onClick={() => {
        setFailed(prev => prev.filter(asset => asset !== section.asset));
        setRetries(prev => ({...prev, [section.asset]:(prev[section.asset] || 0)+1}));
      }}>
        {en ? 'Retry image' : '이미지 다시 불러오기'}</button>}
      {index === 0 && project.controls.map(({x,y,width}, i) => <button type="button" key={i}
        className="showcase-control" style={{'--control-x':x/1920*100+'%', '--control-y':y/section.height*100+'%', width:width/1920*100+'%'} as CSSProperties}
        disabled={!settled || closing} onClick={onClose} aria-label={i === 0 ? (en ? 'Return to Work' : 'Work 목록으로 돌아가기') : (en ? 'Close showcase' : '쇼케이스 닫기')}/>)}
      {section.links && <nav className="showcase-external-links" data-compact={section.compactLinks || undefined}
        inert={!settled || closing} aria-label={en?'Project links':'프로젝트 링크'}>
        {section.links.map(({href,label,x,y,width,height})=><a href={href} key={href}
          target="_blank" rel="noreferrer"
          style={{'--link-right':(1920-x-width)/1920*100+'%', '--link-top':(y+height/2)/section.height*100+'%', '--link-width':width/1920*100+'%'} as CSSProperties}>
          <span>{label}</span>
        </a>)}
      </nav>}
      {isFooter && topButton}
      </div>;
    })}
    {project.siteFooter && <div className="showcase-end" inert={!settled || closing}>
      <SiteFooter>{topButton}</SiteFooter>
    </div>}
  </dialog>, document.body);
}
