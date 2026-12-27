export type Mockup = {
  poster: string;
  phone?: boolean;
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
  siteFooter?: boolean;
  opening?: {duration:number; background:string};
  sections: {asset: string; height: number; alt: string; paragraphs?: string[]; mockup?:Mockup;
    image?:{src:string; srcSet?:string};
    clips?:ShowcaseClip[]; comparison?:ImageComparison; links?:ShowcaseLink[];
    compactLinks?:boolean; cards?:ShowcaseCard[]}[];
  // Centers and widths of the controls drawn in the original 1920-wide hero.
  controls: {x: number; y: number; width: number}[];
};

const pocketDirectory = '/assets/projects/pocket-showcase/';
const pocketScreen = '/assets/projects/pocket-screen/';
const laptop = {
  screen:{
    x:212,y:72,width:1496,height:863,insetTop:28,
    // The notch and two curved corners belong to the unchanging photographed frame.
    clip:'polygon(0 2.6%, .25% 1.25%, .75% .35%, 1.4% 0, 44.5% 0, 44.7% .25%, 44.7% 2.4%, 45% 2.96%, 55% 2.96%, 55.3% 2.4%, 55.3% .25%, 55.5% 0, 98.6% 0, 99.25% .35%, 99.75% 1.25%, 100% 2.6%, 100% 100%, 0 100%)',
  },
};

export const pocketShowcase: Showcase = {
  slug: 'pocket-gentle-monster',
  title: 'POCKET × GENTLE MONSTER',
  directory: pocketDirectory, siteFooter:true,
  controls: [{x: 136, y: 56, width: 112}, {x: 1819, y: 56, width: 48}],
  sections: [
    {asset:'hero', height:1080, alt:'POCKET × GENTLE MONSTER 캠페인 대표 비주얼'},
    {asset:'overview', height:695, alt:'PROJECT OVERVIEW', paragraphs:[
      'POCKET × GENTLE MONSTER는 젠틀몬스터의 실험적인 브랜드 정체성과 POCKET의 조형적 아이덴티티를 결합한 가상의 브랜드 협업 프로젝트입니다. 별을 모티프로 한 아이웨어와 절제된 실버 컬러, 미니멀한 공간을 통해 감각적이면서도 미래적인 브랜드 세계관을 구축했습니다.',
      '브랜드의 독창적인 미학을 디지털 환경에서도 경험할 수 있도록 캠페인 비주얼부터 컬렉션, 제품 상세 페이지까지 일관된 시각적 언어로 설계했습니다. 불필요한 장식을 덜어내고 제품과 이미지에 집중하는 인터페이스를 통해 브랜드의 실험성과 세련된 감각을 전달하고자 했습니다.',
    ]},
    {asset:'main', height:1080, alt:'캠페인 메인 웹사이트 디자인', mockup:{
      ...laptop, screen:{...laptop.screen,insetTop:26}, poster:pocketDirectory+'main.svg', duration:26,
      panels:[{src:pocketDirectory+'campaign-home.svg',width:1920,height:3800}],
    }},
    {asset:'collection-notes', height:460, alt:'VISUAL DIRECTION', paragraphs:[
      '별을 모티프로 한 아이웨어의 독창적인 조형미에서 시각적 경험이 시작됩니다. 절제된 실버 공간과 인물 중심의 캠페인 비주얼을 통해 컬렉션의 미래적 정체성을 전달하고, 넓은 여백과 정제된 제품 그리드를 활용하여 아이웨어의 형태와 컬러, 소재에 집중할 수 있도록 설계했습니다. 브랜드의 미학을 감상하는 경험이 자연스럽게 제품 탐색으로 이어지도록 구성했습니다.',
    ]},
    {asset:'collection', height:2244, alt:'아이웨어 컬렉션 웹사이트와 제품 그리드'},
    {asset:'detail-notes', height:460, alt:'PRODUCT DETAIL', paragraphs:[
      '별을 모티프로 한 메탈 프레임과 라일락 틴트 렌즈의 조형적 특성이 돋보일 수 있도록 제품 중심의 인터페이스를 설계했습니다. 다양한 각도의 제품 이미지와 과감한 여백을 통해 소재와 구조, 섬세한 디테일을 효과적으로 전달합니다. 제품 정보와 구매 요소는 간결하게 정리하여 시각적 감상에서 구매로 이어지는 자연스러운 사용자 경험을 구현했습니다.',
    ]},
    {asset:'detail', height:1080, alt:'노트북에 표시된 제품 상세 화면. 라일락 렌즈와 별 장식이 있는 스타팁 T01, 가격, 네 가지 색상과 제품 정보.', mockup:{
      ...laptop, poster:pocketDirectory+'detail.svg', duration:22,
      panels:[{src:pocketScreen+'product.svg',width:1920,height:3229}],
    }},
  ],
};

const popDirectory = '/assets/projects/pop-ing/';
// Positions within the 1920 × 1078 gallery section of the supplied artwork.
const chessGallery = [
  {x:130,y:0,alt:'입구에 세운 크리스마스 캐릭터 일러스트'},
  {x:694,y:0,alt:'선물 상자로 장식한 중앙 원형 무대'},
  {x:1257,y:0,alt:'검은 체스 말과 캐릭터가 놓인 전시 공간'},
  {x:130,y:470,alt:'흰 체스 말과 조명으로 둘러싸인 전시 벽'},
  {x:694,y:470,alt:'원형 홀 중앙의 크리스마스 캐릭터'},
  {x:1257,y:470,alt:'체스판 전시장 전체를 내려다본 모습'},
].map((card,index)=>({...card,asset:'chess-gallery-'+(index+1)+'.webp',width:533,height:450}));

export const popShowcase: Showcase = {
  slug:'pop-ing',
  title:'POP-ING',
  directory:popDirectory, siteFooter:true,
  controls:[{x:136,y:56,width:112},{x:1819,y:56,width:48}],
  sections:[
    {asset:'hero', height:1080, alt:'POP-ING과 CHESS GAMBIT의 체스판 테마 크리스마스 팝업 전시'},
    {asset:'overview', height:706, alt:'PROJECT OVERVIEW', paragraphs:[
      'POP-ING은 물리적 공간의 한계를 넘어 브랜드의 세계관을 디지털 공간으로 확장하는 기업 맞춤형 온라인 팝업 전시 서비스입니다. 기업의 서비스 이용을 위한 공식 홈페이지와 관람객이 직접 탐색하고 체험할 수 있는 온라인 전시 웹사이트를 구축했습니다.',
      '브랜드의 목적과 관람객의 경험을 하나의 서비스로 연결하고, 공간 디자인과 웹 인터페이스, 인터랙션을 결합하여 새로운 형태의 브랜드 경험을 제안합니다.',
    ], links:[
      {href:'https://pop-ing-corporate.pages.dev/',label:'기업용 웹사이트',x:975,y:438,width:113,height:18},
      {href:'https://chess-gambit.pages.dev/#exhibition',label:'소비자용 웹사이트',x:1119,y:438,width:129,height:18},
      {href:'https://kwdmd.github.io/CapStone/',label:'3D CHESS GAMBIT 맵',x:1278,y:438,width:176,height:18},
    ]},
    {asset:'corporate', height:982, alt:'POP-ING 기업용 웹사이트의 첫 화면부터 문의, FAQ와 푸터까지', mockup:{
      poster:popDirectory+'corporate.webp', duration:40,
      screen:{x:314,y:119,width:1291,height:733,clip:'inset(0 round .7% / 1.23%)'},
      panels:[
        {src:popDirectory+'corporate-1.webp',width:1920,height:2450},
        {src:popDirectory+'corporate-2.webp',width:1920,height:3240},
        {src:popDirectory+'corporate-3.webp',width:1920,height:3927},
      ],
    }},
    {asset:'chess', height:850, alt:'체스판 무대 디테일과 CHESS GAMBIT 모바일 전시 사이트', mockup:{
      poster:popDirectory+'chess-queen.webp', phone:true, duration:32,
      screen:{x:1045,y:75,width:306,height:672,insetTop:32,clip:'inset(0 round 12% / 5.5%)'},
      panels:[
        {src:popDirectory+'chess-1.webp',width:780,height:3100},
        {src:popDirectory+'chess-2.webp',width:780,height:3100},
        {src:popDirectory+'chess-3.webp',width:780,height:3506},
      ],
    }},
    {asset:'spatial', height:584, alt:'SPATIAL EXPERIENCE', paragraphs:[
      '체스판을 모티프로 한 3D 공간에 캐릭터와 일러스트, 전시 오브제들을 배치하여 하나의 브랜드 세계관을 구현했습니다. 공간마다 오브제의 크기와 배치, 시점에 변화를 주어 사용자가 자유롭게 이동하며 다채로운 전시 장면을 경험할 수 있도록 설계했습니다.',
    ]},
    {asset:'gallery', height:1078, alt:'CHESS GAMBIT 전시장', cards:chessGallery},
  ],
};

const controls = popShowcase.controls;
const footer = {asset:'footer', height:120, alt:'NAM · Design + Code + Implementation · E-mail / Instagram', image:{src:'/assets/projects/showcase-footer.svg'}};
const noFixedDirectory = '/assets/projects/no-fixed-form-showcase-20261211/';

export const noFixedFormShowcase: Showcase = {
  slug:'no-fixed-form', title:'NO FIXED FORM', directory:noFixedDirectory, controls,
  opening:{duration:480,background:'#151515'},
  sections:[
    {asset:'hero',height:1180,alt:'NO FIXED FORM — 검은 패브릭과 손글씨 캠페인 로고',
      image:{src:noFixedDirectory+'hero-1920.webp',srcSet:noFixedDirectory+'hero-960.webp 960w, '+noFixedDirectory+'hero-1920.webp 1920w'}},
    {asset:'overview',height:760,alt:'PROJECT OVERVIEW — Yohji Yamamoto 콘셉트 리브랜딩과 디지털 경험',links:[
      {href:'https://www.behance.net/gallery/259763437/NO-FIXED-FORM-Yohji-Yamamoto-Rebranding',label:'Behance 보기',x:975,y:604,width:142,height:30},
      {href:'https://www.figma.com/proto/yAghzQFSKQgbgeLxTQYbE3/%EA%B2%BD%ED%97%98%EB%94%94%EC%9E%90%EC%9D%B8?node-id=670-2&viewport=321%2C130%2C0.05&t=knuE949sxRGOEEQp-1&scaling=min-zoom&content-scaling=fixed&page-id=297%3A55',label:'웹 쇼잉 전체 보기',x:1227,y:604,width:164,height:30},
    ]},
    {asset:'tailoring',height:1364,alt:'DESIGN CONCEPT — 소재, 해체, 재구성의 세 장면',clips:[
      {asset:'material.mp4',x:130,y:409,width:533,height:793},
      {asset:'deconstruct.mp4',x:693,y:409,width:533,height:793},
      {asset:'reconstruct.mp4',x:1257,y:409,width:533,height:793},
    ]},
    {asset:'identity',height:1264,alt:'VISUAL LANGUAGE — 손글씨 워드마크, 컬러, 그래픽 응용과 시그니처 아이콘'},
    {asset:'campaign',height:1832,alt:'DESIGN PHILOSOPHY — 캠페인 포스터, 인스타그램 피드와 영상 스토리',clips:[
      {asset:'story-1.mp4',x:996,y:1192,width:251,height:446},
      {asset:'story-2.mp4',x:1257,y:1192,width:251,height:446},
      {asset:'story-3.mp4',x:1518,y:1192,width:251,height:446},
    ]},
    {asset:'objects',height:1648,alt:'BRAND EXTENSION — 모듈러 행어, 트레이, 패키지, 티셔츠, 토트백과 메탈 키링'},
    {asset:'digital',height:1056,alt:'캠페인 사이트를 위에서 아래로 탐색하는 데스크톱과 모바일 목업',clips:[
      {asset:'monitor.mp4',smallAsset:'monitor-small.mp4',x:131,y:285,width:1097,height:617},
      {asset:'phone.mp4',smallAsset:'phone-small.mp4',x:1258,y:285,width:533,height:617},
    ]},
    {asset:'space',height:1276,alt:'캠페인 전시 공간, 사인과 구조적 가구'},
    footer,
  ],
};

export const forMeShowcase: Showcase = {
  slug:'for-me', title:'FOR ME', directory:'/assets/projects/for-me/', controls, siteFooter:true,
  sections:[
    {asset:'hero',height:1080,alt:'FOR ME 개인 AI 스타일리스트 캐릭터'},
    {asset:'overview',height:609,alt:'PROJECT OVERVIEW',paragraphs:[
      'FOR ME는 사용자의 취향과 일상, 옷장을 이해하고 나다운 스타일을 함께 완성하는 개인 AI 스타일리스트 프로젝트입니다. 스마트 미러, 스마트 옷장, 스마트 케어를 하나의 서비스로 연결하여 스타일 제안부터 착장 준비, 착용 이후의 의류 관리까지 개인화된 스타일 경험을 제안합니다.',
      'SERVICE DESIGN / GUI / WEB EXPERIENCE',
    ],links:[
      {href:'https://for-me-c67.pages.dev/',label:'FOR ME 보기',x:976,y:384,width:133,height:26},
    ]},
    {asset:'hardware',height:1252,alt:'스마트 미러와 옷장 하드웨어의 프레임과 소재'},
    {asset:'mirror-notes',height:484,alt:'PERSONAL MIRROR',paragraphs:[
      '사용자의 일정과 날씨, 취향을 기반으로 개인화된 스타일을 제안합니다. AI 스타일리스트 멜리엔과의 직관적인 인터랙션을 통해 사용자가 자신의 상황에 적합한 착장을 선택할 수 있도록 설계했습니다.',
    ]},
    {asset:'mirror',height:1159,alt:'스마트 미러와 스타일리스트의 하루 인사'},
    {asset:'wardrobe-notes',height:561,alt:'PERSONAL WARDROBE',paragraphs:[
      '스마트 미러에서 선택한 스타일을 기반으로 사용자가 보유한 의류를 탐색하고, 착장 구성과 보관 위치를 안내합니다. AI 스타일리스트 멜리엔과의 상호작용을 통해 스타일 제안부터 실제 착용 준비까지 자연스럽게 이어지는 사용자 경험을 설계했습니다.',
    ]},
    {asset:'wardrobe',height:901,alt:'스마트 옷장과 오늘의 착장 추천'},
    {asset:'care-notes',height:513,alt:'PERSONAL CARE',paragraphs:[
      '사용자가 착용한 의류의 소재와 특성을 기반으로 적합한 관리 방법을 제안합니다. AI 스타일리스트 멜리엔과의 상호작용을 통해 관리 모드 선택부터 진행 상태 확인까지 직관적으로 이용할 수 있도록 설계하여, 착장 이후에도 지속되는 개인화된 스타일 경험을 완성했습니다.',
    ]},
    {asset:'care',height:1241,alt:'의류 관리 안내와 관리 기기'},
    {asset:'closing',height:1080,alt:'FOR ME 미러, 옷장과 의류 관리 기기'},
  ],
};

const gardenDirectory = '/assets/projects/sky-garden-showcase/';
export const skyGardenShowcase: Showcase = {
  slug:'sky-garden', title:'하늘 정원', directory:gardenDirectory, controls,
  sections:[
    {asset:'hero',height:1200,alt:'구름 위 하늘 정원의 크리스털 광장과 비행선 선착장',
      image:{src:gardenDirectory+'crystal-plaza-1920.svg',
        srcSet:[960,1920,3840].map(width => gardenDirectory+'crystal-plaza-'+width+'.svg '+width+'w').join(', ')}},
    {asset:'overview-sky-garden',height:848,alt:'PROJECT OVERVIEW — 하늘 정원 3D 환경 디자인 프로젝트. 제작 도구 ChatGPT, Codex, Blender, After Effects.',compactLinks:true,links:[
      {href:'https://youtu.be/gr8fq4qMNEk',label:'3D 공간 영상',x:1539,y:640,width:112,height:25},
      {href:gardenDirectory+'sky-garden-vr.mp4',label:'VR 영상',x:1677,y:640,width:72,height:25},
    ]},
    {asset:'plan',height:1392,alt:'3D ENVIRONMENT DESIGN — 크리스털 광장과 하늘기록관을 잇는 공간 구성 및 동선 설계'},
    {asset:'lighting',height:490,alt:'LIGHTING & ATMOSPHERE — 시간대별 조명 및 환경 연출'},
    {asset:'plaza',height:0,alt:'크리스털 광장 낮·밤 비교',comparison:{
      day:gardenDirectory+'plaza-day.webp',night:gardenDirectory+'plaza-night.webp',
    }},
    {asset:'spaces',height:1520,alt:'ENVIRONMENT DETAILS — 하늘기록관, 구름선착장, 광장, 전망대와 열람실'},
    {asset:'assets',height:1152,alt:'3D ASSET DESIGN — 오브젝트 디자인 및 12종 에셋 시스템'},
    {asset:'process',height:2079,alt:'ENVIRONMENT DESIGN PROCESS — 하늘 정원의 환경 설계와 제작 과정'},
    {asset:'footer',height:125,alt:footer.alt},
  ],
};

export const uniqloShowcase: Showcase = {
  slug:'uniqlo-uiux-redesign', title:'유니클로 UI/UX 리디자인', directory:'/assets/projects/uniqlo-showcase/', controls,
  sections:[
    {asset:'hero',height:1080,alt:'UNIQLO 모바일 앱 리디자인 대표 목업'},
    {asset:'overview-uniqlo-redesign',height:794,alt:'PROJECT OVERVIEW — UNIQLO Mobile App Redesign',paragraphs:[
      '유니클로 모바일 앱에서 상품을 찾고 구매 전후 정보를 확인하는 흐름을 재설계한 UI/UX 프로젝트입니다. 홈에서는 브랜드 콘텐츠와 상품 탐색을 연결하고, 카테고리와 상품 목록에서는 원하는 상품을 쉽게 찾고 비교할 수 있도록 정보의 우선순위를 정리했습니다. 알림과 마이페이지에는 주문 내역과 쿠폰 등 주요 정보를 이용 목적에 맞춰 배치했습니다.',
    ],links:[
      {href:'https://www.figma.com/proto/XUWtmpCk24Q10moKG2mPF3/2026_UIUX_%EC%A7%81%EB%AC%B4%EC%88%98%ED%96%89%ED%8F%89%EA%B0%802_%EB%85%B8%EB%82%A8%EC%88%98?node-id=1223-75&viewport=145%2C121%2C0.27&t=Y2Ru3SZ001ZizwSb-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1223%3A75&page-id=949%3A93',label:'유니클로 웹 쇼잉',x:975,y:514,width:168,height:29},
    ]},
    {asset:'app',height:1080,alt:'유니클로 앱의 상품 탐색 화면'},
    {asset:'browse',height:1598,alt:'PRODUCT DISCOVERY — 홈 콘텐츠, 상품 카테고리와 목록 탐색'},
    {asset:'services',height:1128,alt:'CUSTOMER EXPERIENCE — 알림과 마이페이지의 구매 전후 서비스 경험'},
    footer,
  ],
};
