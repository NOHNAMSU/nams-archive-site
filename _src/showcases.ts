export type Mockup = {
  poster?: string;
  frame?: string;
  duration: number;
  screen: {x:number; y:number; width:number; height:number; clip?:string; insetTop?:number};
  panels: {src:string; width:number; height:number}[];
};

export type ShowcaseLink = {href:string; label:string; x:number; y:number; width:number; height:number};

type ShowcaseCard = {asset:string; alt:string; x:number; y:number; width:number; height:number};

type ShowcaseClip = {asset:string; smallAsset?:string; x:number; y:number; width:number; height:number};
export type ImageComparison = {day:string; night:string};
export type Showcase = {
  slug: string;
  title: string;
  directory: string;
  opening?: {duration:number; background:string};
  sections: {asset: string; height: number; alt: string; paragraphs?: string[]; mockup?:Mockup;
    image?:{src:string; srcSet?:string};
    clips?:ShowcaseClip[]; comparison?:ImageComparison; links?:ShowcaseLink[];
    compactLinks?:boolean; footerContacts?:boolean; cards?:ShowcaseCard[]}[];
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
    {asset:'footer-contacts', height:120, alt:'NAMS. Design × Code · Implementation.', footerContacts:true},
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
      poster:popDirectory+'corporate.webp', frame:popDirectory+'corporate-frame.webp', duration:40,
      screen:{x:344,y:96,width:1238,height:650,
        clip:'polygon(.35% 0,99.7% 0,100% .6%,100% 99.4%,99.7% 100%,.65% 100%,.32% 99.4%,0 .6%)'},
      panels:[
        {src:popDirectory+'corporate-screen-1.webp',width:1920,height:2576},
        {src:popDirectory+'corporate-screen-2.webp',width:1920,height:3134},
        {src:popDirectory+'corporate-screen-3.webp',width:1920,height:3960},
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

const controls = popShowcase.controls;
const footer = {asset:'footer', height:125, alt:'NAMS ARCHIVE / WORK'};
const noFixedDirectory = '/assets/projects/no-fixed-form-showcase-20261211/';

export const noFixedFormShowcase: Showcase = {
  slug:'no-fixed-form', title:'NO FIXED FORM', directory:noFixedDirectory, controls,
  opening:{duration:480,background:'#151515'},
  sections:[
    {asset:'hero',height:1180,alt:'NO FIXED FORM — 검은 패브릭과 손글씨 캠페인 로고',
      image:{src:noFixedDirectory+'hero-1920.webp',srcSet:noFixedDirectory+'hero-960.webp 960w, '+noFixedDirectory+'hero-1920.webp 1920w'}},
    {asset:'overview',height:760,alt:'Yohji Yamamoto 콘셉트 리브랜딩과 디지털 경험',links:[
      {href:'https://www.behance.net/gallery/259763437/NO-FIXED-FORM-Yohji-Yamamoto-Rebranding',label:'Behance 보기',x:975,y:604,width:142,height:30},
      {href:'https://www.figma.com/proto/yAghzQFSKQgbgeLxTQYbE3/%EA%B2%BD%ED%97%98%EB%94%94%EC%9E%90%EC%9D%B8?node-id=670-2&viewport=321%2C130%2C0.05&t=knuE949sxRGOEEQp-1&scaling=min-zoom&content-scaling=fixed&page-id=297%3A55',label:'웹 쇼잉 전체 보기',x:1227,y:604,width:164,height:30},
    ]},
    {asset:'tailoring',height:1364,alt:'해체와 재구성 — 소재, 해체, 재구성의 세 장면',clips:[
      {asset:'material.mp4',x:130,y:409,width:533,height:793},
      {asset:'deconstruct.mp4',x:693,y:409,width:533,height:793},
      {asset:'reconstruct.mp4',x:1257,y:409,width:533,height:793},
    ]},
    {asset:'identity',height:1264,alt:'손글씨 워드마크, 컬러, 그래픽 응용과 시그니처 아이콘'},
    {asset:'campaign',height:1832,alt:'캠페인 포스터, 인스타그램 피드와 영상 스토리',clips:[
      {asset:'story-1.mp4',x:996,y:1192,width:251,height:446},
      {asset:'story-2.mp4',x:1257,y:1192,width:251,height:446},
      {asset:'story-3.mp4',x:1518,y:1192,width:251,height:446},
    ]},
    {asset:'objects',height:1648,alt:'모듈러 행어, 트레이, 패키지, 티셔츠, 토트백과 메탈 키링'},
    {asset:'digital',height:1056,alt:'캠페인 사이트를 위에서 아래로 탐색하는 데스크톱과 모바일 목업',clips:[
      {asset:'monitor.mp4',smallAsset:'monitor-small.mp4',x:131,y:285,width:1097,height:617},
      {asset:'phone.mp4',smallAsset:'phone-small.mp4',x:1258,y:285,width:533,height:617},
    ]},
    {asset:'space',height:1056,alt:'캠페인 전시 공간, 사인과 구조적 가구'},
    {asset:'closing',height:715,alt:'BEYOND FORM. BEYOND FUNCTION.'}, footer,
  ],
};

export const forMeShowcase: Showcase = {
  slug:'for-me', title:'FOR ME', directory:'/assets/projects/for-me-showcase/', controls,
  sections:[
    {asset:'hero',height:1080,alt:'FOR ME 개인 AI 스타일리스트 캐릭터'},
    {asset:'overview',height:504,alt:'FOR ME Personal AI Stylist 프로젝트 소개',links:[
      {href:'https://for-me-c67.pages.dev/',label:'FOR ME 보기',x:976,y:379,width:133,height:30},
    ]},
    {asset:'hardware',height:1456,alt:'스마트 미러와 옷장 하드웨어의 프레임과 소재'},
    {asset:'mirror',height:1664,alt:'Personal Mirror — 스마트 미러와 스타일리스트의 하루 인사'},
    {asset:'wardrobe',height:1440,alt:'Personal Wardrobe — 옷장과 오늘의 착장 추천'},
    {asset:'care',height:1614,alt:'Personal Care — 의류 관리 안내와 관리 기기'},
    {asset:'closing',height:1117,alt:'FOR ME 미러, 옷장과 의류 관리 기기'}, footer,
  ],
};

const gardenDirectory = '/assets/projects/sky-garden-showcase/';
export const skyGardenShowcase: Showcase = {
  slug:'sky-garden', title:'하늘 정원', directory:gardenDirectory, controls,
  sections:[
    {asset:'hero',height:1200,alt:'하늘 정원의 전체 3D 조감도'},
    {asset:'overview-sky-garden',height:848,alt:'하늘 정원 3D 환경 디자인 프로젝트. 제작 도구 ChatGPT, Codex, Blender, After Effects.',compactLinks:true,links:[
      {href:'https://youtu.be/gr8fq4qMNEk',label:'3D 공간 영상',x:1539,y:640,width:112,height:25},
      {href:gardenDirectory+'sky-garden-vr.mp4',label:'VR 영상',x:1677,y:640,width:72,height:25},
    ]},
    {asset:'plan',height:1392,alt:'크리스털 광장과 하늘기록관을 잇는 공간 구성 및 동선 설계'},
    {asset:'lighting',height:490,alt:'시간대별 조명 및 환경 연출'},
    {asset:'plaza',height:0,alt:'크리스털 광장 낮·밤 비교',comparison:{
      day:gardenDirectory+'plaza-day.webp',night:gardenDirectory+'plaza-night.webp',
    }},
    {asset:'spaces',height:1520,alt:'하늘기록관, 구름선착장, 광장, 전망대와 열람실'},
    {asset:'assets',height:1152,alt:'오브젝트 디자인 및 12종 에셋 시스템'},
    {asset:'process',height:2079,alt:'하늘 정원의 환경 설계와 제작 과정'}, footer,
  ],
};

export const uniqloShowcase: Showcase = {
  slug:'uniqlo-uiux-redesign', title:'유니클로 UI/UX 리디자인', directory:'/assets/projects/uniqlo-showcase/', controls,
  sections:[
    {asset:'hero',height:1080,alt:'UNIQLO 모바일 앱 리디자인 대표 목업'},
    {asset:'overview-uniqlo-redesign',height:863,alt:'UNIQLO Mobile App Redesign 프로젝트 소개',paragraphs:[
      '유니클로 모바일 앱에서 상품을 찾고 구매 전후 정보를 확인하는 흐름을 재설계한 UI/UX 프로젝트입니다. 홈에서는 브랜드 콘텐츠와 상품 탐색을 연결하고, 카테고리와 상품 목록에서는 원하는 상품을 쉽게 찾고 비교할 수 있도록 정보의 우선순위를 정리했습니다. 알림과 마이페이지에는 주문 내역과 쿠폰 등 주요 정보를 이용 목적에 맞춰 배치했습니다.',
    ],links:[
      {href:'https://www.figma.com/proto/XUWtmpCk24Q10moKG2mPF3/2026_UIUX_%EC%A7%81%EB%AC%B4%EC%88%98%ED%96%89%ED%8F%89%EA%B0%802_%EB%85%B8%EB%82%A8%EC%88%98?node-id=1223-75&viewport=663%2C122%2C0.04&t=dFUmNPkMM9CqTFCi-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1223%3A75&page-id=949%3A93',label:'앱 쇼잉 보기',x:130,y:447,width:103,height:25},
    ]},
    {asset:'app',height:900,alt:'유니클로 앱 홈, 카테고리와 제품 목록 목업'},
    {asset:'architecture',height:1301,alt:'앱의 정보 구조, 홈과 제품 목록의 개선 전후 비교'},
    {asset:'browse',height:1552,alt:'상품 탐색 흐름과 정보 접근성을 개선한 화면'},
    {asset:'services',height:1337,alt:'알림과 마이페이지의 구매 전후 서비스 경험'},
    {asset:'closing',height:840,alt:'LifeWear. Every day. 캠페인 마무리 화면'},
    {...footer,height:127},
  ],
};
