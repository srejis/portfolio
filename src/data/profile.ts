type Profile = {
  name?: string;
  headline?: string;
  summary?: string[];
  career?: { label: string; detail: string }[];
  links?: { label: string; href: string }[];
  updated?: { date: string; label: string };
};

export const profile: Profile = {
  headline: "문제를 구조화하고, 기술을 탐구하며, 제품으로 연결합니다.",
  summary: [
    "대학원에서 AI 모델을 연구한 경험을 바탕으로 소프트웨어 개발과 개인사업을 이어왔습니다. 화면 번역기의 알고리즘을 개선하고, 실제 이용자가 사용하는 제품을 출시·운영했으며, AI를 활용한 개발 과정에서 발생하는 통제와 검증의 문제를 탐구해 왔습니다.",
    "현재는 이러한 경험을 바탕으로 AI와 소프트웨어의 작동 원리를 이해하고, 복잡한 문제를 검증 가능한 구조로 설계하는 개발자로 성장하고 있습니다.",
  ],
  career: [
    { label: '대학원 연구', detail: 'AI 모델 연구 및 3D GAN 과제 수행' },
    { label: '개인사업', detail: '소프트웨어 제품 기획·개발·배포·운영 및 판매' },
    { label: '현재 개발', detail: 'AI 기반 코드 분석 및 에이전트 실행 구조 탐구' },
  ],
  links: [{ label: 'GitHub', href: 'https://github.com/srejis' }],
};
