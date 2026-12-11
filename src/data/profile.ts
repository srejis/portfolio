type Profile = {
  name?: string;
  headline?: string;
  summary?: string[];
  career?: { label: string; detail: string }[];
  links?: { label: string; href: string }[];
  updated?: { date: string; label: string };
};

export const profile: Profile = {
  name: '유민수',
  headline: "사람에게 필요한 것을 발견하고, 기술로 실현합니다.",
  summary: [
    "사용자 문제를 발견하고 해결 방법을 설계하며, 실제로 사용되는 제품을 만드는 개발자입니다. AI 연구부터 소프트웨어 개발, 제품 출시와 운영까지 경험하며 기술적 가능성을 사용자 가치로 연결해 왔습니다.",
    "제가 만든 프로그램이 누군가에게 필요했던 도구가 되고, 실제로 사용될 때 가장 큰 보람을 느낍니다. 사용자의 필요를 파악하는 일과 기술적인 문제를 해결하는 일 모두에 관심을 두고 있습니다."
],
  career: [
    { label: '대학원 연구', detail: 'Point-GCN 공동 연구 및 Cascade-GAN 제1저자 연구 (Sensors 2022·2024)' },
    { label: '개인사업', detail: '소프트웨어 제품 기획·개발·배포·운영 및 판매' },
    { label: '현재 개발', detail: 'AI 기반 코드 분석 및 에이전트 실행 구조 탐구' },
  ],
  links: [
    { label: 'srejis12@gmail.com', href: 'mailto:srejis12@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/srejis' },
  ],
};
