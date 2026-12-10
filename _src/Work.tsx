import {useRef, useState} from 'react';
import {useLocale} from './settings';
import {WorkHeading} from './WorkHeading';
import {useWorkMotion} from './useWorkMotion';
import {useWorkSelection} from './work-selection';
import {ProjectShowcase, useShowcaseNavigation} from './ProjectShowcase';
import {pocketShowcase, popShowcase} from './showcases';

const categories = ['all', 'uiux', 'web', 'branding', 'graphic', '3d'] as const;
type Category = typeof categories[number];
const copy = {
  ko: {filters:['전체','UI/UX','웹','브랜딩','그래픽','3D'], sort:'정렬', latest:'최신순', original:'기존순', empty:'이 분류의 작업은 준비 중입니다.', reset:'전체 보기', failed:'이미지를 불러오지 못했습니다.', detail:'프로젝트 보기'},
  en: {filters:['All','UI/UX','Web','Branding','Graphic','3D'], sort:'Sort', latest:'Latest', original:'Original', empty:'Work in this category is being prepared.', reset:'View all', failed:'The image could not be loaded.', detail:'View project'},
};
const entries = [
  {id:'for-me', title:'FOR ME', categories:['uiux'], label:['UI/UX 디자인','UI/UX design'], cover:'for-me', coverWidth:1704},
  {id:'pop-ing', title:'POP-ING', categories:['web'], label:['웹 · 인터랙션','Web · Interaction'], cover:'pop-ing', coverWidth:1599, showcase:popShowcase},
  {id:'gentlemonster-pocket', title:'POCKET × GENTLE MONSTER', categories:['web','branding'], label:['웹 · 캠페인','Web · Campaign'], cover:'pocket', coverWidth:852, showcase:pocketShowcase},
  {id:'no-fixed-form', title:'NO FIEXD FORM', categories:['uiux'], label:['UI/UX 디자인 · 인터랙션','UI/UX design · Interaction'], cover:'no-fixed-form', coverWidth:852},
  {id:'sky-garden', title:'하늘 정원', categories:['3d'], label:['3D · 공간','3D · Space'], cover:'sky-garden', coverWidth:852},
  {id:'uniqlo-uiux-redesign', title:'유니클로 UI/UX 리디자인', categories:['web','uiux'], label:['웹 · 인터랙션','Web · Interaction'], cover:'uniqlo', coverWidth:1599},
];
const showcases = entries.flatMap(entry => entry.showcase ? [entry.showcase] : []);

function ProjectCover({asset, width, title, failedLabel}: {asset:string; width:number; title:string; failedLabel:string}) {
  const [failed, setFailed] = useState(false);
  const path = '/assets/projects/work-20261210/' + asset;
  const src = path + '-852.webp';
  const srcSet = width > 852 ? `${src} 852w, ${path}-${width}.webp ${width}w` : undefined;
  return failed ? <span className="nams-work-card__failure" role="status">{failedLabel}</span> :
    <img src={src} srcSet={srcSet} sizes="(max-width: 700px) 90vw, 45vw" alt={title} loading="lazy" decoding="async" ref={image=>{
      // An SSR image can fail before hydration attaches the error event handler.
      if(image?.complete && image.naturalWidth===0) setFailed(true);
    }} onError={()=>setFailed(true)}/>;
}


export function WorkPage() {
  const {locale}=useLocale();
  const t=copy[locale], gridRef=useRef<HTMLDivElement>(null);
  const allFilter=useRef<HTMLButtonElement>(null);
  useWorkMotion(gridRef);
  const selection=useWorkSelection();
  const showcase=useShowcaseNavigation(showcases);
  const category=categories.includes(selection.category as Category)?selection.category:'all';
  const order=selection.order;
  const choose=(value:Category)=>selection.change('category',value);
  const sort=(value:string)=>selection.change('order',value);
  // Published dates are tied or unspecified. Preserve the authored order for ties.
  const displayed=entries.filter(entry=>category==='all'||entry.categories.includes(category));
  const count=displayed.length;
  const categoryLabel=t.filters[categories.indexOf(category as Category)];
  const announcement=locale==='ko'
    ? `${categoryLabel} 작업 ${count}개`
    : `${count} ${count===1?'project':'projects'} in ${categoryLabel}`;
  const languageIndex=locale==='en'?1:0;
  return <main id="main-content" tabIndex={-1} className="nams-work-page" data-locale={locale} data-work-ready={selection.ready || undefined}>
    <WorkHeading category={category} count={count} ready={selection.ready} announcement={announcement}>
      <div className="nams-work-toolbar">
        <div className="nams-work-filters" role="group" aria-label={locale==='ko'?'작업 분류':'Work categories'}>
          {categories.map((id,index)=><button type="button" key={id} ref={id==='all'?allFilter:undefined} data-category={id} aria-pressed={category===id} onClick={()=>choose(id)}>{t.filters[index]}</button>)}
        </div>
        <label className="nams-work-sort"><span className="sr-only">{t.sort}</span><select aria-label={t.sort} value={order} onChange={event=>sort(event.target.value)}><option value="latest">{t.latest}</option><option value="original">{t.original}</option></select></label>
      </div>
    </WorkHeading>
    <div className="nams-work-grid" ref={gridRef}>
      {displayed.map(entry=>{
        const title=locale==='en' && entry.id==='sky-garden' ? 'Sky Garden'
          : locale==='en' && entry.id==='uniqlo-uiux-redesign' ? 'UNIQLO UI/UX Redesign' : entry.title;
        const number=String(entries.findIndex(item=>item.id===entry.id)+1).padStart(2,'0');
        const header=<><span className="nams-work-card__number">{number}</span><h2>{title}</h2><span className="nams-work-card__category">{entry.label[languageIndex]}</span><span className="nams-work-card__dots" aria-hidden="true"><span/><span/><span/></span></>;
        return <article className="nams-work-card" key={entry.id} data-project-id={entry.id}>
          <div className="nams-work-card__bar">{header}</div>
          <div className="nams-work-card__media">
            <ProjectCover asset={entry.cover} width={entry.coverWidth} title={title} failedLabel={t.failed}/>
          </div>
          {entry.showcase && <a className="showcase-link" href={'#project='+entry.showcase.slug}
            aria-label={title+' — '+t.detail} aria-haspopup="dialog" onClick={event=>{
              if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              showcase.open(entry.showcase!,event.currentTarget);
            }}/>}
        </article>;
      })}
    </div>
    {!count&&<div className="nams-work-empty"><p>{t.empty}</p><button type="button" onClick={()=>{
      choose('all');
      allFilter.current?.focus();
    }}>{t.reset}</button></div>}
    {showcase.visit && <ProjectShowcase key={showcase.visit.project.slug} visit={showcase.visit} locale={locale} trigger={showcase.trigger}
      onClose={showcase.close} onExit={showcase.finish}/>}
  </main>;
}
