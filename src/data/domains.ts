export const competencies = {
  'problem-solving': '문제 해결',
  planning: '기획 및 판단',
  design: '시스템 설계',
  implementation: '구현',
  'ai-use': 'AI 활용',
  evaluation: '검증 및 평가',
  operations: '운영',
  'research-collaboration': '연구 및 협업',
} as const;

export type CompetencyId = keyof typeof competencies;

export const competencyIds = Object.keys(competencies) as CompetencyId[];
export const domainIds = ['business', 'backend', 'agents', 'research'] as const;
export type DomainId = (typeof domainIds)[number];

interface Domain {
  title: string;
  label: string;
  description: string;
  icon: 'briefcase' | 'code' | 'workflow' | 'flask';
  navLabel?: string;
  projects: { slug: string; label?: string; description: string }[];
  competencies: CompetencyId[];
}

export const domains: Record<DomainId, Domain> = {
  business: {
    title: "Business & Product",
    label: "사업·제품",
    icon: 'briefcase',
    description: "실제 사용자의 요구를 제품으로 만들고, 출시 이후의 운영과 판매를 경험했습니다.",
    projects: [
      { slug: 'sigumchichi', description: "여러 TRPG 모임의 일정 조율 서비스" },
      { slug: 'dongurio', description: "개인 일정과 할 일 관리 데스크톱 앱" },
    ],
    competencies: ['problem-solving', 'planning', 'operations'],
  },
  backend: {
    title: "Software Engineering",
    label: "소프트웨어 개발",
    navLabel: '소프트웨어',
    icon: 'code',
    description: "복잡한 기술적 문제를 작은 문제와 처리 규칙으로 분해하고 해결 방법을 탐구했습니다.",
    projects: [
      { slug: 'screen-translator', description: "OCR 문단 구조화와 처리 성능 개선" },
    ],
    competencies: ['design', 'implementation', 'evaluation', 'operations'],
  },
  agents: {
    title: "AI Agent Engineering",
    label: "AI Agent 설계",
    navLabel: 'AI Agent',
    icon: 'workflow',
    description: "AI가 생성한 코드의 이해와 통제 문제를 탐구하며 에이전트의 역할, 실행 흐름, 검증 기준을 설계합니다.",
    projects: [
      { slug: 'review-coding', description: "AI 개발 도구의 발전 과정과 코드 분석 에이전트" },
    ],
    competencies: ['design', 'ai-use', 'evaluation', 'operations'],
  },
  research: {
    title: "AI Research",
    label: "AI 연구",
    icon: 'flask',
    description: "신경망의 구조와 학습·추론 과정에 관한 질문을 연구와 실험으로 탐구합니다.",
    projects: [
      { slug: 'ai-research', label: 'Cascade-GAN 및 개인 연구', description: "Point-GCN 공동 연구, Cascade-GAN 제1저자 연구, 가변 구조 신경망, 공유 가중치 반복 추론" },
    ],
    competencies: ['problem-solving', 'design', 'evaluation', 'research-collaboration'],
  },
};
