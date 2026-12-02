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
  competencies: CompetencyId[];
}

export const domains: Record<DomainId, Domain> = {
  business: {
    title: 'Business & Product',
    label: '사업·제품',
    description: '사용자 문제 정의, 제품 기획, 우선순위 판단과 출시 후 운영을 다룹니다.',
    competencies: ['problem-solving', 'planning', 'operations'],
  },
  backend: {
    title: 'Backend Engineering',
    label: '백엔드',
    description: '요구사항을 시스템 구조와 데이터 흐름으로 구체화하고 안정성을 검증하는 영역입니다.',
    competencies: ['design', 'implementation', 'evaluation', 'operations'],
  },
  agents: {
    title: 'AI Agent Engineering',
    label: 'AI Agent',
    description: '에이전트의 도구·권한, 실행 흐름, 실패 대응과 평가를 다룹니다.',
    competencies: ['design', 'ai-use', 'evaluation', 'operations'],
  },
  research: {
    title: 'AI Research',
    label: 'AI 연구',
    description: '연구 가설, 모델과 실험 설계, 결과 비교 및 한계 분석을 다룹니다.',
    competencies: ['problem-solving', 'design', 'evaluation', 'research-collaboration'],
  },
};
