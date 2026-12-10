export type Mockup = {
  poster: string;
  frame: string;
  duration: number;
  screen: {x:number; y:number; width:number; height:number; clip?:string; insetTop?:number};
  panels: {src:string; width:number; height:number}[];
};

export type ShowcaseLink = {href:string; label:string; x:number; y:number; width:number; height:number};

type ShowcaseCard = {asset:string; alt:string; x:number; y:number; width:number; height:number};

export type Showcase = {
  slug: string;
  title: string;
  directory: string;
  sections: {asset: string; height: number; alt: string; paragraphs?: string[]; mockup?:Mockup; links?:ShowcaseLink[]; cards?:ShowcaseCard[]}[];
  // Centers and widths of the controls drawn in the original 1920-wide hero.
  controls: {x: number; y: number; width: number}[];
};

const pocketDirectory = '/assets/projects/pocket-showcase-20261210/';
const pocketScreen = '/assets/projects/pocket-screen/';
const laptop = {
  frame:pocketScreen+'silver-laptop.webp',
  screen:{
    x:212,y:72,width:1496,height:863,insetTop:28,
    // The notch and two curved corners belong to the unchanging photographed frame.
    clip:'polygon(0 2.6%, .25% 1.25%, .75% .35%, 1.4% 0, 44.5% 0, 44.7% .25%, 44.7% 2.4%, 45% 2.96%, 55% 2.96%, 55.3% 2.4%, 55.3% .25%, 55.5% 0, 98.6% 0, 99.25% .35%, 99.75% 1.25%, 100% 2.6%, 100% 100%, 0 100%)',
  },
};

export const pocketShowcase: Showcase = {
  slug: 'pocket-gentle-monster',
  title: 'POCKET × GENTLE MONSTER',
  directory: pocketDirectory,
  controls: [{x: 136, y: 56, width: 112}, {x: 1819, y: 56, width: 48}],
  sections: [
    {asset:'hero', height:1080, alt:'POCKET × GENTLE MONSTER 캠페인 대표 비주얼'},
    {asset:'overview', height:695, alt:'2026 / WEB DESIGN — POCKET × GENTLE MONSTER', paragraphs:[
      'POCKET × GENTLE MONSTER는 젠틀몬스터의 실험적인 브랜드 정체성과 POCKET의 조형적 아이덴티티를 결합한 가상의 브랜드 협업 프로젝트입니다. 별을 모티프로 한 아이웨어와 절제된 실버 컬러, 미니멀한 공간을 통해 감각적이면서도 미래적인 브랜드 세계관을 구축했습니다.',
      '브랜드의 독창적인 미학을 디지털 환경에서도 경험할 수 있도록 캠페인 비주얼부터 컬렉션, 제품 상세 페이지까지 일관된 시각적 언어로 설계했습니다. 불필요한 장식을 덜어내고 제품과 이미지에 집중하는 인터페이스를 통해 브랜드의 실험성과 세련된 감각을 전달하고자 했습니다.',
    ]},
    {asset:'main', height:1080, alt:'캠페인 메인 웹사이트 디자인', mockup:{
      ...laptop, poster:pocketDirectory+'main.svg', duration:24,
      panels:[{src:pocketScreen+'homepage.svg',width:1920,height:3800}],
    }},
    {asset:'collection-notes', height:460, alt:'조형적 미학을 담은 컬렉션', paragraphs:[
      '별을 모티프로 한 아이웨어의 독창적인 조형미에서 시각적 경험이 시작됩니다. 절제된 실버 공간과 인물 중심의 캠페인 비주얼을 통해 컬렉션의 미래적 정체성을 전달하고, 넓은 여백과 정제된 제품 그리드를 활용하여 아이웨어의 형태와 컬러, 소재에 집중할 수 있도록 설계했습니다. 브랜드의 미학을 감상하는 경험이 자연스럽게 제품 탐색으로 이어지도록 구성했습니다.',
    ]},
    {asset:'collection', height:2244, alt:'아이웨어 컬렉션 웹사이트와 제품 그리드'},
    {asset:'detail-notes', height:460, alt:'디테일에서 완성되는 조형적 경험', paragraphs:[
      '별을 모티프로 한 메탈 프레임과 라일락 틴트 렌즈의 조형적 특성이 돋보일 수 있도록 제품 중심의 인터페이스를 설계했습니다. 다양한 각도의 제품 이미지와 과감한 여백을 통해 소재와 구조, 섬세한 디테일을 효과적으로 전달합니다. 제품 정보와 구매 요소는 간결하게 정리하여 시각적 감상에서 구매로 이어지는 자연스러운 사용자 경험을 구현했습니다.',
    ]},
    {asset:'detail', height:1080, alt:'노트북에 표시된 제품 상세 화면. 라일락 렌즈와 별 장식이 있는 스타팁 T01, 가격, 네 가지 색상과 제품 정보.', mockup:{
      ...laptop, poster:pocketDirectory+'detail.svg', duration:22,
      panels:[{src:pocketScreen+'product.svg',width:1920,height:3229}],
    }},
    {asset:'closing', height:581, alt:'마무리', paragraphs:[
      'POCKET × GENTLE MONSTER는 가상의 브랜드 협업을 통해 새로운 미적 가능성을 탐구하는 디자인 프로젝트입니다. 제품과 이미지, 공간과 디지털 경험을 하나의 세계관으로 연결하며, 기존 브랜드의 정체성을 존중하는 동시에 새로운 방향성을 제안합니다.',
    ]},
    {asset:'footer', height:120, alt:'NAMS. Design × Code · Implementation. E-mail / Instagram.'},
  ],
};

const popDirectory = '/assets/projects/pop-ing-showcase/';
// Positions within the 1920 × 1463 gallery section of the supplied artwork.
const chessGallery = [
  {x:131,y:434,alt:'입구에 세운 크리스마스 캐릭터 일러스트'},
  {x:694,y:434,alt:'선물 상자로 장식한 중앙 원형 무대'},
  {x:1257,y:434,alt:'검은 체스 말과 캐릭터가 놓인 전시 공간'},
  {x:131,y:904,alt:'흰 체스 말과 조명으로 둘러싸인 전시 벽'},
  {x:694,y:904,alt:'원형 홀 중앙의 크리스마스 캐릭터'},
  {x:1262,y:904,alt:'체스판 전시장 전체를 내려다본 모습'},
].map((card,index)=>({...card,asset:'chess-gallery-'+(index+1)+'.webp',width:533,height:450}));

export const popShowcase: Showcase = {
  slug:'pop-ing',
  title:'POP-ING',
  directory:popDirectory,
  controls:[{x:136,y:56,width:112},{x:1819,y:56,width:48}],
  sections:[
    {asset:'hero', height:1080, alt:'POP-ING과 CHESS GAMBIT의 체스판 테마 크리스마스 팝업 전시'},
    {asset:'overview', height:534, alt:'2026 / WEB DESIGN & INTERACTION — POP-ING, 디자인 및 개발 팀 프로젝트', paragraphs:[
      'POP-ING은 물리적 공간의 한계를 넘어 브랜드의 세계관을 디지털 공간으로 확장하는 기업 맞춤형 온라인 팝업 전시 서비스입니다. 기업의 서비스 이용을 위한 공식 홈페이지와 관람객이 직접 탐색하고 체험할 수 있는 온라인 전시 웹사이트를 구축했습니다.',
      '브랜드의 목적과 관람객의 경험을 하나의 서비스로 연결하고, 공간 디자인과 웹 인터페이스, 인터랙션을 결합하여 새로운 형태의 브랜드 경험을 제안합니다.',
    ]},
    {asset:'corporate', height:1080, alt:'모니터 안에서 POP-ING 기업용 사이트의 메인 화면부터 서비스, 프로젝트, 문의, FAQ와 푸터까지 스크롤되는 모습', mockup:{
      poster:popDirectory+'corporate.webp', frame:popDirectory+'corporate.webp', duration:40,
      screen:{x:344,y:96,width:1238,height:650,
        clip:'polygon(.35% 0,99.7% 0,100% .6%,100% 99.4%,99.7% 100%,.65% 100%,.32% 99.4%,0 .6%)'},
      panels:[
        {src:popDirectory+'corporate-screen-1.svg',width:1920,height:2576},
        {src:popDirectory+'corporate-screen-2.svg',width:1920,height:3134},
        {src:popDirectory+'corporate-screen-3.svg',width:1920,height:3960},
      ],
    }},
    {asset:'corporate-notes', height:1946, alt:'브랜드와 경험을 연결하는 인터페이스. 기업용 서비스 및 솔루션, 제작 과정과 프로젝트 아카이브.', paragraphs:[
      '온라인 팝업 전시의 가치와 제작 서비스를 체계적으로 소개하고, 기업이 목적에 맞는 전시 형태를 선택하도록 정보 구조를 설계했습니다. 제작 과정과 프로젝트 아카이브를 연결해 서비스의 이해를 돕습니다.',
    ]},
    {asset:'chess-notes', height:367, alt:'서비스의 소개에서 실제 경험으로', paragraphs:[
      '기업 홈페이지에서 제안한 온라인 팝업의 가치를 소비자용 웹사이트인 CHESS GAMBIT으로 구체화했습니다. 체스판을 모티프로 한 크리스마스 전시의 세계관을 웹에서 만나고, 전시와 컬렉션을 탐색할 수 있도록 구성했습니다.',
    ]},
    {asset:'chess-spread', height:1780, alt:'CHESS GAMBIT의 메인 화면, 굿즈 및 앞으로 나올 3D 맵, 전시 안내'},
    {asset:'gallery-intro', height:1463, alt:'공간을 탐색하며 완성하는 전시 경험', cards:chessGallery, paragraphs:[
      '체스판을 모티프로 구성한 3D 전시 공간에 캐릭터, 일러스트, 전시 오브젝트를 배치하여 하나의 브랜드 세계관을 구현했습니다. 관람객은 정해진 관람 순서에서 벗어나 공간을 자유롭게 이동하며 다양한 콘텐츠를 직접 탐색하고 경험할 수 있습니다.',
    ]},
    {asset:'closing', height:425, alt:'마무리', paragraphs:[
      'POP-ING은 브랜드를 소개하는 웹에서 나아가, 관람객이 직접 경험하는 온라인 팝업 전시로 브랜드의 세계관을 확장합니다. 웹 디자인과 공간, 콘텐츠를 연결하며 디지털 환경에서 새로운 관람 방식을 제안합니다.',
    ], links:[
      {href:'https://pop-ing-corporate.pages.dev/',label:'POP-ING 기업용 웹사이트',x:1566,y:181,width:224,height:24},
      {href:'https://chess-gambit.pages.dev/#exhibition',label:'CHESS GAMBIT 소비자용 웹사이트',x:1482,y:236,width:308,height:24},
      {href:'https://kwdmd.github.io/CapStone/',label:'CHESS GAMBIT 월드 맵 구현',x:1532,y:291,width:258,height:24},
    ]},
    {asset:'footer', height:125, alt:'NAMS ARCHIVE / WORK'},
  ],
};
