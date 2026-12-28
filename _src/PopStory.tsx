import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {ShowcaseMockup} from './ShowcaseMockup';
import {popShowcase} from './showcases';

const dir = popShowcase.directory;
const corporate = {
  poster:dir+'corporate-studio.webp', duration:40,
  screen:{x:314,y:193,width:1291,height:733,clip:'inset(0 round .7% / 1.23%)'},
  panels:[2450,3240,3927].map((height,i)=>({src:dir+'corporate-'+(i+1)+'.webp',width:1920,height})),
};
const phone = {
  poster:dir+'queen-studio.webp', phone:true, duration:32,
  screen:{x:328,y:112,width:400,height:672*400/306,insetTop:32*400/306,clip:'inset(0 round 12% / 5.5%)'},
  panels:[3100,3100,3506].map((height,i)=>({src:dir+'chess-'+(i+1)+'.webp',width:780,height})),
};
const scenes = [
  [6,'전시장 전체 전경','Exhibition overview'],
  [2,'선물과 촛불로 꾸민 원형 무대','The circular stage'],
  [5,'중앙 홀의 캐릭터','The character in the central hall'],
  [1,'입구의 캐릭터 일러스트','Entrance illustrations'],
  [3,'체스 말과 캐릭터가 있는 전시 공간','Chess pieces and characters'],
  [4,'전구로 밝힌 전시 벽','The illuminated gallery wall'],
] as const;
const image = (i:number)=>dir+'chess-gallery-'+scenes[i][0]+'.webp';
const destinations = ['https://pop-ing-corporate.pages.dev/','https://chess-gambit.pages.dev/#exhibition','https://kwdmd.github.io/CapStone/'];

function Gallery({en}:{en:boolean}) {
  const [selected,select] = useState<number|null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const open = selected !== null;
  useEffect(()=>{
    const node = viewer.current;
    if (!node || !open) return;
    node.showModal();
    return ()=>{
      node.close();
      opener.current?.focus({preventScroll:true});
    };
  },[open]);
  const alt = (i:number)=>scenes[i][en?2:1];
  const move = (delta:number)=>select(i=>i===null?null:(i+delta+scenes.length)%scenes.length);
  return <>
    <div className="pop-grid pop-gallery">
      {scenes.map(([id],i)=><button key={id} type="button"
        aria-label={(en?'Enlarge ':'확대 보기 · ')+alt(i)} aria-haspopup="dialog" onClick={event=>{opener.current=event.currentTarget;select(i);}}>
        <img src={image(i)} alt={alt(i)} loading="lazy" decoding="async"/>
      </button>)}
    </div>
    {selected!==null && createPortal(<dialog ref={viewer} className="pop-viewer"
      aria-label={en?'Exhibition photos':'전시장 사진'} onCancel={event=>{event.stopPropagation();event.preventDefault();select(null);}}
      onClick={event=>{if(event.target===event.currentTarget)select(null);}}
      onKeyDown={event=>{
        event.stopPropagation();
        if(event.key==='ArrowLeft') move(-1);
        if(event.key==='ArrowRight') move(1);
      }}>
      <button type="button" aria-label={en?'Close photo':'사진 닫기'} onClick={()=>select(null)}>×</button>
      <img src={image(selected)} alt={alt(selected)}/>
      <div>
        <button type="button" aria-label={en?'Previous photo':'이전 사진'} onClick={()=>move(-1)}>←</button>
        <span aria-live="polite">{selected+1} / {scenes.length}　{alt(selected)}</span>
        <button type="button" aria-label={en?'Next photo':'다음 사진'} onClick={()=>move(1)}>→</button>
      </div>
    </dialog>,document.body)}
  </>;
}

export function PopStory({en,enabled,reduce}:{en:boolean; enabled:boolean; reduce:boolean}) {
  const labels = en?['Business site','Visitor site','3D exhibition']:['기업용 웹사이트','관람객용 웹사이트','3D 전시장'];
  return <article className="pop-story" inert={!enabled}>
    <section className="pop-grid pop-overview">
      <div>
        <h2>Project overview</h2>
        <dl>
          <dt>{en?'Role':'담당'}</dt>
          <dd>{en?'Web UI/UX design and development':'웹 UI/UX 디자인·개발'}<br/>{en?'3D spatial design':'3D 공간 디자인'}</dd>
          <dt>{en?'Team':'팀'}</dt><dd>TEAM WAVE</dd>
        </dl>
      </div>
      <div>
        <h3>{en?'From a brand brief to a virtual exhibition':'브랜드의 기획에서 관람객의 체험까지'}</h3>
        <p>{en?'POP-ING brings pop-up exhibitions online. Brands choose a format and request a space on the business site. Visitors explore the Christmas edition, CHESS GAMBIT, on their phones and step inside a chessboard in 3D.':'POP-ING은 브랜드가 온라인 팝업 전시를 여는 서비스입니다. 기업은 웹사이트에서 전시 방식을 비교하고 공간을 문의합니다. 관람객은 모바일에서 크리스마스 전시 CHESS GAMBIT을 미리 보고, 3D 체스판 위를 직접 걸으며 작품을 만납니다.'}</p>
        <nav aria-label={en?'Project links':'프로젝트 링크'}>
          {labels.map((label,i)=><a href={destinations[i]} key={label} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
    </section>
    <div className="pop-pair">
      <ShowcaseMockup mockup={corporate} stageHeight={1080} alt={labels[0]} enabled={enabled} reduce={reduce} startOnOpen/>
      <ShowcaseMockup mockup={phone} stageHeight={1104} alt={labels[1]} enabled={enabled} reduce={reduce} startOnOpen/>
    </div>
    <section className="pop-grid pop-spatial">
      <h2>Spatial experience</h2>
      <div>
        <h3>{en?'Inside CHESS GAMBIT':'체스판 위에 펼쳐지는 CHESS GAMBIT'}</h3>
        <p>{en?'The circular hall is the starting point. A checkerboard floor leads visitors past towering chess pieces to illustrated walls and a stage wrapped in red and green.':'원형 홀을 중심으로 체스판의 흑백 격자를 따라 전시 공간을 배치했습니다. 멀리서 보이던 체스 말 사이를 지나면 캐릭터 일러스트와 선물 상자로 꾸민 무대가 눈앞에 펼쳐집니다.'}</p>
      </div>
    </section>
    <Gallery en={en}/>
    <a className="pop-visit" href={destinations[2]} target="_blank" rel="noreferrer">
      {en?'Explore CHESS GAMBIT in 3D':'CHESS GAMBIT 3D 전시 입장'} <span aria-hidden="true">↗</span>
    </a>
  </article>;
}
