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
    description: "화면 번역기의 여백을 관찰해 문단 분리 가설을 세웠습니다. 제품 기획에서는 요청자 인터뷰로 불편이 생기는 지점을 찾았습니다.",
    cases: [
      { key: 'backend/screen-translator' },
      { key: 'agents/review-coding' },
      { key: 'business/sigumchichi' },
    ],
  },
  'technical-investigation': {
    label: "기술적 탐구 및 실험",
    title: "Technical Investigation",
    icon: 'microscope',
    description: "Point-GCN의 모델 변경을 구현·검증하고 Cascade-GAN의 핵심 구조를 고안했습니다. 개인 연구에서는 구조 성장과 반복 추론을 기준선과 비교했습니다.",
    cases: [
      { key: 'research/ai-research', label: "Cascade-GAN 및 개인 연구" },
      { key: 'backend/screen-translator' },
    ],
  },
  'ai-orchestration': {
    label: "AI 설계 및 제어",
    title: "AI Orchestration & Verification",
    icon: 'workflow',
    description: "AI에 맡길 판단과 사람이 확인할 근거를 구분합니다. Review-Coding에서는 에이전트의 책임, 실행 순서, 원본 코드 검수 방식을 설계했습니다.",
    cases: [
      { key: 'agents/review-coding', label: "Review-Coding — Odd Eye, The Code, Phonon" },
    ],
  },
  'product-operation': {
    label: "제품 실행 및 운영",
    title: "Product Execution & Operation",
    icon: 'layers',
    description: "요청자를 인터뷰해 기능 우선순위를 정하고 동그리오와 시금치치를 출시했습니다. 배포 이후에는 판매 기록과 사용자 피드백으로 운영 상황을 확인했습니다.",
    cases: [
      { key: 'business/sigumchichi' },
      { key: 'business/dongurio' },
    ],
  },
};
