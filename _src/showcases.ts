export type Mockup = {
  poster: string;
  phone?: boolean;
  duration: number;
  screen: {x:number; y:number; width:number; height:number; clip?:string; insetTop?:number};
  panels: {src:string; width:number; height:number}[];
};

type ShowcaseCopy = {
  asset:string;
  heading:string;
  paragraphs:string[];
  paragraphsEn:string[];
  links?:{href:string; label:string; labelEn:string}[];
  details?:[string,string][];
};

type ShowcaseClip = {asset:string; smallAsset?:string; x:number; y:number; width:number; height:number};
export type ImageComparison = {day:string; night:string};
export type Showcase = {
  slug: string;
  title: string;
  titleEn?: string;
  directory: string;
  siteFooter?: boolean;
  opening?: {duration:number; background:string};
  sections: (ShowcaseCopy | {asset: string; height: number; alt: string; altEn?:string; localizedCaption?:boolean; mockup?:Mockup;
    image?:{src:string; srcSet?:string};
    clips?:ShowcaseClip[]; comparison?:ImageComparison;})[];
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
    {asset:'hero', height:1080, alt:'POCKET × GENTLE MONSTER 캠페인 대표 비주얼',altEn:'POCKET × GENTLE MONSTER campaign image'},
    {asset:'overview', heading:'PROJECT OVERVIEW', paragraphs:[
      'POCKET × GENTLE MONSTER는 젠틀몬스터의 실험적인 브랜드 정체성과 POCKET의 조형적 아이덴티티를 결합한 가상의 브랜드 협업 프로젝트입니다. 별을 모티프로 한 아이웨어와 절제된 실버 컬러, 미니멀한 공간을 통해 감각적이면서도 미래적인 브랜드 세계관을 구축했습니다.',
      '브랜드의 독창적인 미학을 디지털 환경에서도 경험할 수 있도록 캠페인 비주얼부터 컬렉션, 제품 상세 페이지까지 일관된 시각적 언어로 설계했습니다. 불필요한 장식을 덜어내고 제품과 이미지에 집중하는 인터페이스를 통해 브랜드의 실험성과 세련된 감각을 전달하고자 했습니다.',
    ],
    paragraphsEn:['POCKET × GENTLE MONSTER is a concept collaboration that pairs Gentle Monster’s experimental approach to eyewear with POCKET’s sculptural forms. Star motifs, silver finishes, and minimalist interiors give the collection a distinctly futuristic feel.',
      'I carried this visual language from the campaign imagery through the collection and product pages. A pared-back interface keeps the focus on the frames and the photography.']},
    {asset:'main', height:1080, alt:'캠페인 메인 웹사이트 디자인',altEn:'Campaign homepage', mockup:{
      ...laptop, screen:{...laptop.screen,insetTop:26}, poster:pocketDirectory+'main.svg', duration:26,
      panels:[{src:pocketDirectory+'campaign-home.svg',width:1920,height:3800}],
    }},
    {asset:'collection-notes', heading:'VISUAL DIRECTION', paragraphs:[
      '별을 모티프로 한 아이웨어의 독창적인 조형미에서 시각적 경험이 시작됩니다. 절제된 실버 공간과 인물 중심의 캠페인 비주얼을 통해 컬렉션의 미래적 정체성을 전달하고, 넓은 여백과 정제된 제품 그리드를 활용하여 아이웨어의 형태와 컬러, 소재에 집중할 수 있도록 설계했습니다. 브랜드의 미학을 감상하는 경험이 자연스럽게 제품 탐색으로 이어지도록 구성했습니다.',
    ],
    paragraphsEn:['The star motif sets the direction for the collection. Portraits against muted silver backdrops introduce the frames, while a spacious product grid makes it easy to compare shapes, colors, and materials as visitors move from the campaign to the collection.']},
    {asset:'collection', height:2244, alt:'아이웨어 컬렉션 웹사이트와 제품 그리드',altEn:'Eyewear collection and product grid'},
    {asset:'detail-notes', heading:'PRODUCT DETAIL', paragraphs:[
      '별을 모티프로 한 메탈 프레임과 라일락 틴트 렌즈의 조형적 특성이 돋보일 수 있도록 제품 중심의 인터페이스를 설계했습니다. 다양한 각도의 제품 이미지와 과감한 여백을 통해 소재와 구조, 섬세한 디테일을 효과적으로 전달합니다. 제품 정보와 구매 요소는 간결하게 정리하여 시각적 감상에서 구매로 이어지는 자연스러운 사용자 경험을 구현했습니다.',
    ],
    paragraphsEn:['The product page highlights the star-shaped metal frames and lilac lenses. Multiple views and generous spacing reveal how the frames are made, while concise product details and purchase options help visitors choose a pair.']},
    {asset:'detail', height:1080, alt:'노트북에 표시된 제품 상세 화면. 라일락 렌즈와 별 장식이 있는 스타팁 T01, 가격, 네 가지 색상과 제품 정보.',altEn:'Laptop showing the Star Tip T01 frames with lilac lenses, star details, pricing, four colors, and specifications', mockup:{
      ...laptop, poster:pocketDirectory+'detail.svg', duration:22,
      panels:[{src:pocketScreen+'product.svg',width:1920,height:3229}],
    }},
  ],
};

const controls = [{x:136,y:56,width:112},{x:1819,y:56,width:48}];
export const popShowcase: Showcase = {
  slug:'pop-ing', title:'POP-ING', directory:'/assets/projects/pop-ing/', siteFooter:true, controls,
  sections:[{asset:'hero',height:1080,alt:'POP-ING과 CHESS GAMBIT의 체스판 테마 크리스마스 팝업 전시',altEn:'CHESS GAMBIT, a Christmas pop-up exhibition on a giant chessboard'}],
};

const footer = {asset:'footer', height:120, alt:'NAM · Design + Code + Implementation · E-mail / Instagram', image:{src:'/assets/projects/showcase-footer.svg'}};
const noFixedDirectory = '/assets/projects/no-fixed-form-showcase-20261211/';

export const noFixedFormShowcase: Showcase = {
  slug:'no-fixed-form', title:'NO FIXED FORM', directory:noFixedDirectory, controls,
  opening:{duration:480,background:'#151515'},
  sections:[
    {asset:'hero',height:1180,alt:'NO FIXED FORM — 검은 패브릭과 손글씨 캠페인 로고',altEn:'NO FIXED FORM handwritten logo on black fabric',
      image:{src:noFixedDirectory+'hero-1920.webp',srcSet:noFixedDirectory+'hero-960.webp 960w, '+noFixedDirectory+'hero-1920.webp 1920w'}},
    {asset:'overview', heading:'PROJECT OVERVIEW', paragraphs:[
      'NO FIXED FORM은 요지 야마모토의 해체주의적 디자인 철학을 현대적인 시각 언어와 디지털 경험으로 재해석한 콘셉트 리브랜딩 프로젝트입니다. 형태와 기능의 관계를 중심으로 브랜드 아이덴티티를 구축하고, 이를 캠페인 콘텐츠와 웹·모바일 인터페이스로 확장했습니다.',
      '이미지 중심의 에디토리얼 레이아웃과 직관적인 인터페이스를 통해 사용자가 브랜드의 세계관을 자연스럽게 탐색할 수 있도록 설계했으며, 그래픽, 오브제, 디지털 환경, 팝업 공간을 연결하는 통합적인 브랜드 경험을 제안합니다.',
    ],
    paragraphsEn:['NO FIXED FORM is a concept rebrand that interprets Yohji Yamamoto’s approach to deconstruction through contemporary graphics and digital experiences. I explored the relationship between form and function across the brand identity, campaign, website, and mobile interface.',
      'An image-led editorial layout invites visitors to explore the collection at their own pace. The same visual language runs through the graphics, physical objects, digital experiences, and pop-up exhibition.'],links:[
      {href:'https://www.behance.net/gallery/259763437/NO-FIXED-FORM-Yohji-Yamamoto-Rebranding',label:'Behance 보기',labelEn:'View on Behance'},
      {href:'https://www.figma.com/proto/yAghzQFSKQgbgeLxTQYbE3/%EA%B2%BD%ED%97%98%EB%94%94%EC%9E%90%EC%9D%B8?node-id=670-2&viewport=321%2C130%2C0.05&t=knuE949sxRGOEEQp-1&scaling=min-zoom&content-scaling=fixed&page-id=297%3A55',label:'웹 쇼잉 전체 보기',labelEn:'Explore the full prototype'},
    ]},
    {asset:'tailoring', heading:'DESIGN CONCEPT', paragraphs:['울과 금속, 오간자의 서로 다른 물성과 구조적 특성을 바탕으로 해체주의적 디자인 콘셉트를 구체화했습니다. 소재의 대비와 비대칭적 형태, 재단과 결합 과정에서 도출한 조형적 원리를 브랜드 아이덴티티와 그래픽, 디지털 인터페이스 전반의 일관된 디자인 언어로 확장했습니다.'],
    paragraphsEn:['I explored deconstruction through the contrasting textures and structures of wool, metal, and organza. Asymmetrical cuts and the ways these materials join informed the brand identity, graphics, and digital interfaces.']},
    {asset:'tailoring-media',height:955,alt:'소재, 해체, 재구성의 세 장면',altEn:'Three studies in material, deconstruction, and reconstruction',clips:[
      {asset:'material.mp4',x:130,y:0,width:533,height:793},
      {asset:'deconstruct.mp4',x:693,y:0,width:533,height:793},
      {asset:'reconstruct.mp4',x:1257,y:0,width:533,height:793},
    ]},
    {asset:'identity', heading:'VISUAL LANGUAGE', paragraphs:['해체주의적 조형 원리를 바탕으로 자유로운 획과 비대칭 구조를 반영한 워드마크와 시그니처 아이콘을 설계했습니다. 이를 일관된 비주얼 아이덴티티 시스템으로 구축하고, 그래픽 콘텐츠부터 디지털 인터페이스까지 다양한 브랜드 접점에 확장 적용했습니다.'],
    paragraphsEn:['Freehand strokes and asymmetrical compositions give the wordmark and icons their distinctive character. These elements form a flexible identity system that carries across printed graphics and digital interfaces.']},
    {asset:'identity-media',height:926,alt:'손글씨 워드마크, 컬러, 그래픽 응용과 시그니처 아이콘',altEn:'Handwritten wordmark, color palette, graphics, and signature icons'},
    {asset:'campaign', heading:'DESIGN PHILOSOPHY', paragraphs:['비대칭적 실루엣과 소재의 대비를 중심으로 캠페인의 비주얼 콘셉트를 구체화했습니다. 포스터, 인스타그램 피드 및 스토리 등 매체별 특성과 콘텐츠 소비 방식을 고려하여 시각적 위계와 모션을 설계하고, 온·오프라인에서 일관된 브랜드 경험을 구현했습니다.'],
    paragraphsEn:['Asymmetrical silhouettes and contrasting materials shape the campaign. I adapted the visual hierarchy and motion to how people view posters, browse Instagram feeds, and tap through Stories.']},
    {asset:'campaign-media',height:1446,alt:'캠페인 포스터, 인스타그램 피드와 영상 스토리',altEn:'Campaign posters, Instagram feed, and video Stories',clips:[
      {asset:'story-1.mp4',x:996,y:806,width:251,height:446},
      {asset:'story-2.mp4',x:1257,y:806,width:251,height:446},
      {asset:'story-3.mp4',x:1518,y:806,width:251,height:446},
    ]},
    {asset:'objects', heading:'BRAND EXTENSION', paragraphs:['의복의 재단과 접힘, 결합 방식에서 도출한 조형적 원리를 바탕으로 모듈형 행거와 폴디드 트레이를 디자인했습니다. 형태와 기능의 관계, 소재의 물성, 사용성을 고려한 오브제 디자인부터 굿즈와 패키지까지 확장하여 일상 속에서도 브랜드의 정체성을 경험할 수 있도록 설계했습니다.'],
    paragraphsEn:['The modular hanger and folding tray borrow from the way garments are cut, folded, and joined. I explored how each object feels and functions, extending the identity into everyday accessories and packaging.']},
    {asset:'objects-media',height:1309,alt:'모듈러 행어, 트레이, 패키지, 티셔츠, 토트백과 메탈 키링',altEn:'Modular hanger, folding tray, packaging, T-shirt, tote bag, and metal key ring'},
    {asset:'digital',height:1056,alt:'캠페인 사이트를 위에서 아래로 탐색하는 데스크톱과 모바일 목업',altEn:'Desktop and mobile previews scrolling through the campaign site',clips:[
      {asset:'monitor.mp4',smallAsset:'monitor-small.mp4',x:131,y:285,width:1097,height:617},
      {asset:'phone.mp4',smallAsset:'phone-small.mp4',x:1258,y:285,width:533,height:617},
    ]},
    {asset:'space',height:1276,alt:'캠페인 전시 공간, 사인과 구조적 가구',altEn:'Exhibition space, signage, and furniture'},
    footer,
  ],
};

export const forMeShowcase: Showcase = {
  slug:'for-me', title:'FOR ME', directory:'/assets/projects/for-me/', controls, siteFooter:true,
  sections:[
    {asset:'hero',height:1080,alt:'FOR ME 개인 AI 스타일리스트 캐릭터',altEn:'FOR ME personal AI stylist'},
    {asset:'overview', heading:'PROJECT OVERVIEW', paragraphs:[
      'FOR ME는 사용자의 취향과 일상, 옷장을 이해하고 나다운 스타일을 함께 완성하는 개인 AI 스타일리스트 프로젝트입니다. 스마트 미러, 스마트 옷장, 스마트 케어를 하나의 서비스로 연결하여 스타일 제안부터 착장 준비, 착용 이후의 의류 관리까지 개인화된 스타일 경험을 제안합니다.',
      'SERVICE DESIGN / GUI / WEB EXPERIENCE',
    ],
    paragraphsEn:['FOR ME is a personal AI stylist that works with your taste, daily routine, and wardrobe. Its smart mirror, wardrobe, and garment care system work together to suggest outfits, help you get dressed, and care for clothes after you wear them.',
      'SERVICE DESIGN / GUI / WEB EXPERIENCE'],links:[
      {href:'https://for-me-c67.pages.dev/',label:'FOR ME 보기',labelEn:'Visit FOR ME'},
    ]},
    {asset:'hardware',height:1252,alt:'스마트 미러와 옷장 하드웨어의 프레임과 소재',altEn:'Frame construction and materials for the smart mirror and wardrobe'},
    {asset:'mirror-notes', heading:'PERSONAL MIRROR', paragraphs:[
      '사용자의 일정과 날씨, 취향을 기반으로 개인화된 스타일을 제안합니다. AI 스타일리스트 멜리엔과의 직관적인 인터랙션을 통해 사용자가 자신의 상황에 적합한 착장을 선택할 수 있도록 설계했습니다.',
    ],
    paragraphsEn:['The smart mirror suggests outfits based on your schedule, the weather, and your preferences. Melien, the AI stylist, helps you choose a look that suits the day.']},
    {asset:'mirror',height:1159,alt:'스마트 미러와 스타일리스트의 하루 인사',altEn:'The smart mirror and the stylist’s daily greeting'},
    {asset:'wardrobe-notes', heading:'PERSONAL WARDROBE', paragraphs:[
      '스마트 미러에서 선택한 스타일을 기반으로 사용자가 보유한 의류를 탐색하고, 착장 구성과 보관 위치를 안내합니다. AI 스타일리스트 멜리엔과의 상호작용을 통해 스타일 제안부터 실제 착용 준비까지 자연스럽게 이어지는 사용자 경험을 설계했습니다.',
    ],
    paragraphsEn:['Once you choose a look in the mirror, the smart wardrobe helps you find matching pieces you already own. Melien shows you how to put the outfit together and where to find each item.']},
    {asset:'wardrobe',height:901,alt:'스마트 옷장과 오늘의 착장 추천',altEn:'Smart wardrobe with a suggested outfit'},
    {asset:'care-notes', heading:'PERSONAL CARE', paragraphs:[
      '사용자가 착용한 의류의 소재와 특성을 기반으로 적합한 관리 방법을 제안합니다. AI 스타일리스트 멜리엔과의 상호작용을 통해 관리 모드 선택부터 진행 상태 확인까지 직관적으로 이용할 수 있도록 설계하여, 착장 이후에도 지속되는 개인화된 스타일 경험을 완성했습니다.',
    ],
    paragraphsEn:['After you wear an outfit, the system recommends a care routine based on each garment’s fabric and construction. Melien guides you through selecting a care mode and checking its progress.']},
    {asset:'care',height:1241,alt:'의류 관리 안내와 관리 기기',altEn:'Garment care instructions and appliance'},
    {asset:'closing',height:1080,alt:'FOR ME 미러, 옷장과 의류 관리 기기',altEn:'The FOR ME mirror, wardrobe, and garment care system'},
  ],
};

const gardenDirectory = '/assets/projects/sky-garden-showcase/';
const gardenIntroEn = 'Sky Garden is a 3D environment suspended above the clouds. I developed the world, planned its layout, and modeled and rendered the scenes. Paths lead from the central plaza to the archive, the airship dock, and a lookout, giving each space a purpose and visitors a clear route through the garden.';
const gardenDesignEn = 'A consistent approach to architecture, props, materials, and lighting ties the spaces together.';
const lightingCopyEn = 'I kept the camera and scene fixed to explore how light changes the atmosphere. Daylight brings out the architecture, materials, and color contrasts. At night, the glowing crystal and warm lamps draw the eye to key details and give the plaza a greater sense of depth.';
const gardenIntro = '하늘 정원은 공중에 떠 있는 가상의 공간을 중심으로 세계관 기획부터 공간 설계, 3D 모델링 및 시각화를 진행한 환경 디자인 프로젝트입니다. 중앙 광장을 중심으로 기록관, 선착장, 전망 공간을 연결하여 각 공간의 기능과 이동 동선을 체계적으로 구성했습니다.';
const gardenDesign = '건축 구조, 오브젝트, 재질 및 조명에 일관된 디자인 언어를 적용해 공간의 시각적 정체성과 환경의 완성도를 높였습니다.';
const lightingCopy = '동일한 공간과 카메라 구도를 기준으로 주간과 야간의 조명 환경을 설계했습니다. 주간에는 자연광을 중심으로 건축물의 형태와 재질, 색채의 대비를 강조했으며, 야간에는 크리스털의 발광 효과와 따뜻한 인공조명을 활용해 공간의 시각적 깊이와 주요 오브젝트의 주목도를 높였습니다. 시간대에 따른 조도와 색온도의 변화를 통해 동일한 환경에서 서로 다른 분위기를 구현했습니다.';

export const skyGardenShowcase: Showcase = {
  slug:'sky-garden', title:'하늘 정원', titleEn:'Sky Garden', directory:gardenDirectory, controls,
  sections:[
    {asset:'hero',height:1200,alt:'구름 위 하늘 정원의 크리스털 광장과 비행선 선착장',altEn:'Crystal Plaza and the airship dock above the clouds',
      image:{src:gardenDirectory+'crystal-plaza-1920.svg',
        srcSet:[960,1920,3840].map(width => gardenDirectory+'crystal-plaza-'+width+'.svg '+width+'w').join(', ')}},
    {asset:'overview-sky-garden', heading:'PROJECT OVERVIEW', paragraphs:[gardenIntro+' '+gardenDesign],
    paragraphsEn:[gardenIntroEn+' '+gardenDesignEn],
      details:[['YEAR','2026.10 ~ 12.'],['AI Tool','ChatGPT · Codex'],['Tool','Blender · After Effects']],
      links:[
      {href:'https://youtu.be/gr8fq4qMNEk',label:'3D 공간 영상',labelEn:'Watch the 3D tour'},
      {href:gardenDirectory+'sky-garden-vr.mp4',label:'VR 영상',labelEn:'Watch the VR tour'},
    ]},
    {asset:'plan', heading:'3D ENVIRONMENT DESIGN', paragraphs:[gardenIntro, gardenDesign],
    paragraphsEn:[gardenIntroEn, gardenDesignEn]},
    {asset:'plan-media',localizedCaption:true,height:926,alt:'크리스털 광장과 하늘기록관을 잇는 공간 구성 및 동선 설계',altEn:'Map of Crystal Plaza, Sky Archive, Cloud Dock, Wind Garden, and Sky Bridge'},
    {asset:'lighting', heading:'LIGHTING & ATMOSPHERE', paragraphs:[lightingCopy],
    paragraphsEn:[lightingCopyEn]},
    {asset:'plaza',height:0,alt:'크리스털 광장 낮·밤 비교',altEn:'Crystal Plaza by day and night',comparison:{
      day:gardenDirectory+'plaza-day.webp',night:gardenDirectory+'plaza-night.webp',
    }},
    {asset:'spaces', heading:'ENVIRONMENT DETAILS', paragraphs:[lightingCopy],
    paragraphsEn:[lightingCopyEn]},
    {asset:'spaces-media',height:1048,alt:'하늘기록관, 구름선착장, 광장, 전망대와 열람실',altEn:'Sky Archive, Cloud Dock, plaza, lookout, and reading room'},
    {asset:'assets', heading:'3D ASSET DESIGN', paragraphs:['공간의 기능과 시각적 정체성을 기반으로 건축 요소, 핵심 오브젝트, 환경 장식 및 선착장 설비를 설계하고 총 12종의 주요 에셋으로 분류했습니다. 밝은 석재와 청색, 황동을 공통 디자인 요소로 설정하고, 개별 오브젝트의 용도에 따라 형태와 구조, 재질 표현을 구체화했습니다. 이를 통해 개별 에셋의 기능적 특성을 유지하면서 전체 환경의 조형적 일관성을 확보했습니다.'],
    paragraphsEn:['I designed 12 types of assets, from architectural elements and focal objects to greenery and dock equipment. Pale stone, blue accents, and brass tie the set together, while each object’s form, construction, and finish reflect its purpose.']},
    {asset:'assets-media',height:673,alt:'오브젝트 디자인 및 12종 에셋 시스템',altEn:'A set of 12 environment assets'},
    {asset:'process', heading:'ENVIRONMENT DESIGN PROCESS', paragraphs:['초기 공간 구성부터 건축 모델링, 재질 및 조명 적용, 세부 오브젝트 구현까지 단계적으로 환경 디자인을 발전시켰습니다. 실제 Blender 저장본을 동일한 카메라 구도로 비교하여 건축 구조의 변화와 공간 확장, 디테일의 발전 과정을 시각화했습니다. 각 제작 단계에서 공간의 기능과 조형적 일관성을 검토하고 보완하여 최종 3D 환경을 완성했습니다.'],
    paragraphsEn:['I developed the garden in stages, starting with the layout and moving through architectural modeling, materials, lighting, and props. Rendering successive Blender files from the same viewpoint helped me track changes in scale, structure, and detail and refine how the spaces fit together.']},
    {asset:'process-media',height:1594,alt:'하늘 정원의 환경 설계와 제작 과정',altEn:'Sky Garden from initial layout to final render'},
    {asset:'footer',height:125,alt:footer.alt},
  ],
};

export const uniqloShowcase: Showcase = {
  slug:'uniqlo-uiux-redesign', title:'유니클로 UI/UX 리디자인', titleEn:'UNIQLO UI/UX Redesign', directory:'/assets/projects/uniqlo-showcase/', controls,
  sections:[
    {asset:'hero',height:1080,alt:'UNIQLO 모바일 앱 리디자인 대표 목업',altEn:'UNIQLO mobile app redesign'},
    {asset:'overview-uniqlo-redesign', heading:'PROJECT OVERVIEW', paragraphs:[
      '유니클로 모바일 앱에서 상품을 찾고 구매 전후 정보를 확인하는 흐름을 재설계한 UI/UX 프로젝트입니다. 홈에서는 브랜드 콘텐츠와 상품 탐색을 연결하고, 카테고리와 상품 목록에서는 원하는 상품을 쉽게 찾고 비교할 수 있도록 정보의 우선순위를 정리했습니다. 알림과 마이페이지에는 주문 내역과 쿠폰 등 주요 정보를 이용 목적에 맞춰 배치했습니다.',
    ],
    paragraphsEn:['I redesigned the UNIQLO app to help shoppers find products and manage purchases. The home screen connects campaigns to shopping, while category and listing pages make items easier to compare. Notifications and My Page organize orders, coupons, and updates around what shoppers need to do.'],links:[
      {href:'https://www.figma.com/proto/XUWtmpCk24Q10moKG2mPF3/2026_UIUX_%EC%A7%81%EB%AC%B4%EC%88%98%ED%96%89%ED%8F%89%EA%B0%802_%EB%85%B8%EB%82%A8%EC%88%98?node-id=1223-75&viewport=145%2C121%2C0.27&t=Y2Ru3SZ001ZizwSb-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1223%3A75&page-id=949%3A93',label:'유니클로 웹 쇼잉',labelEn:'Explore the UNIQLO prototype'},
    ]},
    {asset:'app',height:1080,alt:'유니클로 앱의 상품 탐색 화면',altEn:'Browsing products in the UNIQLO app'},
    {asset:'browse', heading:'PRODUCT DISCOVERY', paragraphs:['브랜드 캠페인과 상품 카테고리 간의 정보 위계를 재정리하여 홈 화면에서 상품 탐색으로 자연스럽게 이어지는 사용자 동선을 설계했습니다. 시각적 카테고리와 목적 중심의 필터 체계를 적용하고, 일관된 상품 카드 구성을 통해 상품 검색 및 비교 과정의 편의성을 높이고자 했습니다.'],
    paragraphsEn:['I reorganized the home screen so shoppers can move directly from a campaign to a product category. Visual categories and filters tailored to shopping needs narrow the selection, while consistent product cards make comparisons easier.']},
    {asset:'browse-media',localizedCaption:true,height:1014,alt:'홈 콘텐츠, 상품 카테고리와 목록 탐색',altEn:'Home screen, categories, and product lists'},
    {asset:'services', heading:'CUSTOMER EXPERIENCE', paragraphs:['메시지, 뉴스, 주문 정보를 이용 목적에 따라 분류하여 정보 탐색 구조를 개선했습니다. 또한 회원 바코드와 주문 내역, 배송 현황 등 주요 쇼핑 관련 기능을 마이페이지에 통합하여 정보 접근성을 높이고, 구매 전후의 일관된 서비스 경험을 제공하도록 설계했습니다.'],
    paragraphsEn:['I grouped messages, news, and order updates by purpose. My Page brings the membership barcode, purchase history, and delivery status together so shoppers can find what they need before and after checkout.']},
    {asset:'services-media',localizedCaption:true,height:791,alt:'알림과 마이페이지의 구매 전후 서비스 경험',altEn:'Notifications and My Page before and after checkout'},
    footer,
  ],
};
