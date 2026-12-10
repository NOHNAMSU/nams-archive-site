export type Showcase = {
  slug: string;
  title: string;
  directory: string;
  sections: {asset: string; height: number; alt: string; paragraphs?: string[]}[];
  // Centers and widths of the controls drawn in the original 1920-wide hero.
  controls: {x: number; y: number; width: number}[];
};

export const pocketShowcase: Showcase = {
  slug: 'pocket-gentle-monster',
  title: 'POCKET × GENTLE MONSTER',
  directory: '/assets/projects/pocket-showcase-20261210/',
  controls: [{x: 136, y: 56, width: 112}, {x: 1819, y: 56, width: 48}],
  sections: [
    {asset:'hero', height:1080, alt:'POCKET × GENTLE MONSTER 캠페인 대표 비주얼'},
    {asset:'overview', height:695, alt:'2026 / WEB DESIGN — POCKET × GENTLE MONSTER', paragraphs:[
      'POCKET × GENTLE MONSTER는 젠틀몬스터의 실험적인 브랜드 정체성과 POCKET의 조형적 아이덴티티를 결합한 가상의 브랜드 협업 프로젝트입니다. 별을 모티프로 한 아이웨어와 절제된 실버 컬러, 미니멀한 공간을 통해 감각적이면서도 미래적인 브랜드 세계관을 구축했습니다.',
      '브랜드의 독창적인 미학을 디지털 환경에서도 경험할 수 있도록 캠페인 비주얼부터 컬렉션, 제품 상세 페이지까지 일관된 시각적 언어로 설계했습니다. 불필요한 장식을 덜어내고 제품과 이미지에 집중하는 인터페이스를 통해 브랜드의 실험성과 세련된 감각을 전달하고자 했습니다.',
    ]},
    {asset:'main', height:1080, alt:'캠페인 메인 웹사이트 디자인'},
    {asset:'collection-notes', height:460, alt:'조형적 미학을 담은 컬렉션', paragraphs:[
      '별을 모티프로 한 아이웨어의 독창적인 조형미에서 시각적 경험이 시작됩니다. 절제된 실버 공간과 인물 중심의 캠페인 비주얼을 통해 컬렉션의 미래적 정체성을 전달하고, 넓은 여백과 정제된 제품 그리드를 활용하여 아이웨어의 형태와 컬러, 소재에 집중할 수 있도록 설계했습니다. 브랜드의 미학을 감상하는 경험이 자연스럽게 제품 탐색으로 이어지도록 구성했습니다.',
    ]},
    {asset:'collection', height:2244, alt:'아이웨어 컬렉션 웹사이트와 제품 그리드'},
    {asset:'detail-notes', height:460, alt:'디테일에서 완성되는 조형적 경험', paragraphs:[
      '별을 모티프로 한 메탈 프레임과 라일락 틴트 렌즈의 조형적 특성이 돋보일 수 있도록 제품 중심의 인터페이스를 설계했습니다. 다양한 각도의 제품 이미지와 과감한 여백을 통해 소재와 구조, 섬세한 디테일을 효과적으로 전달합니다. 제품 정보와 구매 요소는 간결하게 정리하여 시각적 감상에서 구매로 이어지는 자연스러운 사용자 경험을 구현했습니다.',
    ]},
    {asset:'detail', height:1080, alt:'노트북에 표시된 제품 상세 화면. 라일락 렌즈와 별 장식이 있는 스타팁 T01, 가격, 네 가지 색상과 제품 정보.'},
    {asset:'closing', height:581, alt:'마무리', paragraphs:[
      'POCKET × GENTLE MONSTER는 가상의 브랜드 협업을 통해 새로운 미적 가능성을 탐구하는 디자인 프로젝트입니다. 제품과 이미지, 공간과 디지털 경험을 하나의 세계관으로 연결하며, 기존 브랜드의 정체성을 존중하는 동시에 새로운 방향성을 제안합니다.',
    ]},
    {asset:'footer', height:120, alt:'NAMS. Design × Code · Implementation. E-mail / Instagram.'},
  ],
};
