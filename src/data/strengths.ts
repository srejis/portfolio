export const strengthIds = ['problem-structuring', 'technical-investigation', 'ai-orchestration', 'product-operation'] as const;
export type StrengthId = (typeof strengthIds)[number];

type Strength = {
  label: string;
  title: string;
  icon: 'target' | 'microscope' | 'workflow' | 'layers';
  description: string;
  cases: { key: string; label?: string }[];
};

export const strengths: Record<StrengthId, Strength> = {
  'problem-structuring': {
    label: "문제 구조화",
    title: "Problem Structuring",
    icon: 'target',
    description: "모호한 문제를 관찰 가능한 요소와 처리 규칙으로 구체화합니다. 화면 번역기에서 흩어진 텍스트 박스의 위치·간격·여백을 분석하고, 읽을 수 있는 문단을 구성하는 단계별 처리 방식을 설계했습니다.",
    cases: [
      { key: 'backend/screen-translator' },
      { key: 'agents/review-coding' },
    ],
  },
  'technical-investigation': {
    label: "기술적 탐구 및 실험",
    title: "Technical Investigation",
    icon: 'microscope',
    description: "기술을 적용하는 데 그치지 않고 작동 원리와 한계를 탐구합니다. 대학원에서 GAN 모델을 개발했으며, 학습 중 신경망의 구조 변화와 동일 가중치의 반복 계산에 관한 가설을 설정하고 실험을 이어왔습니다.",
    cases: [
      { key: 'research/ai-research', label: "Cascade-GAN 및 개인 연구" },
      { key: 'backend/screen-translator' },
    ],
  },
  'ai-orchestration': {
    label: "AI 설계 및 제어",
    title: "AI Orchestration & Verification",
    icon: 'workflow',
    description: "AI에 작업을 위임할 때 판단의 범위와 결과의 검증 기준을 함께 고려합니다. AI 개발 도구를 탐구하며 전면 위임의 한계를 경험했고, 현재는 코드의 구조와 의미를 원본 근거로 검수할 수 있는 에이전트의 실행 구조를 설계하고 있습니다.",
    cases: [
      { key: 'agents/review-coding', label: "Review-Coding — Odd Eye, The Code, Phonon" },
    ],
  },
  'product-operation': {
    label: "제품 실행 및 운영",
    title: "Product Execution & Operation",
    icon: 'layers',
    description: "사용자의 문제를 실제로 이용할 수 있는 제품으로 만들고, 출시 이후에도 피드백과 유지보수를 고려합니다. 일정 조율 서비스와 데스크톱 할 일 관리 프로그램을 개발·운영하며 실제 이용과 유료 판매를 경험했습니다.",
    cases: [
      { key: 'business/sigumchichi' },
      { key: 'business/dongurio' },
    ],
  },
};
