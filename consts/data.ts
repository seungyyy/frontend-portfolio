// ============================================================================
// PORTFOLIO DATA (이력서 & 경력기술서 기반)
// ============================================================================

export type ProjectId = 'project-token' | 'project-form' | 'project-dx' | 'project-sso' | 'project-playon';

export interface Profile {
  name: string;
  engName: string;
  role: string;
  tenure: string;
  email: string;
  github: string;
  headline: string;
  intro: string;
  company: { name: string; team: string; period: string; duration: string; thumbnail: string };
  education: { school: string; period: string };
}

export interface Pillar {
  num: string;
  tag: string;
  title: string;
  metric: string;
  desc: string;
  bullets: string[];
}

export interface TimelineItem {
  id: ProjectId;
  period: string;
  title: string;
  role: string;
  summary: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: ProjectId;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  visualType: string;
  metrics: Metric[];
  summary: string;
  background: string;
  decision: string;
  details: string[];
  tradeoff?: string;
  stack: string[];
}

export interface SkillCategory {
  title: string;
  desc: string;
  items: string[];
}

export const PROFILE: Profile = {
  name: '이승연',
  engName: 'Seungyeon Lee',
  role: 'Frontend Engineer',
  tenure: '4년차 (3년 9개월)',
  email: 'dus3214@gmail.com',
  github: 'https://github.com/seungyyy',
  headline: '반복되는 일은 구조로 없애고,\n사용자의 실수는 화면으로 막습니다.',
  intro:
    '위메이드(WEMADE)에서 3년 9개월간 게임사 온보딩 플랫폼, 토큰 보상 검증 어드민, 5개 백오피스 SSO 통합, 글로벌 공식 사이트까지 5개의 프로덕트와 프론트엔드 아키텍처를 만들고 다듬어 온 프론트엔드 엔지니어 이승연입니다. 옆 팀 동료가 매일 쓰는 운영툴에서 휴먼 에러를 인터페이스로 방어하고, 다음 사람이 헤매지 않는 코드와 구조를 남기는 데 집중합니다.',
  company: {
    name: 'WEMADE (위메이드)',
    team: 'FE1 Team · Frontend Engineer',
    period: '2022.12.01 — 2026.08.21',
    duration: '3년 9개월',
    thumbnail: '/images/wemade-favicon.svg',
  },
  education: {
    school: '명지전문대학교 커뮤니케이션 디자인학과 졸업',
    period: '2015 — 2017'
  }
};

export const PILLARS: Pillar[] = [
  {
    num: '01',
    tag: 'Architecture & DX',
    title: '반복되는 일은 구조로 없앱니다.',
    metric: '폼 개발 리드타임 30% 단축 · 신규 셋업 7일 → 1일',
    desc: '화면마다 반복되던 17개 폼 검증을 react-hook-form 기반 공통 레이어로 묶고, API 호출과 타입 정의는 openapi-generator와 React Query 래퍼로 자동화했습니다.',
    bullets: [
      '5개 백오피스에 흩어진 인증 로직을 Next.js Middleware SSO로 통합 및 NX Monorepo 이관',
      '터미널 명령으로 하던 테스트 환경 배포를 Jenkins 선택형 잡으로 전환해 배포 리소스 절감'
    ]
  },
  {
    num: '02',
    tag: 'Error-Proof UX',
    title: '사용자의 실수는 화면이 막습니다.',
    metric: '수동 CSV 보상 검증 자동화 · 다단계 온보딩 제품화',
    desc: '백오피스의 사용자는 옆 팀 동료입니다. 입력 실수가 곧 사고로 이어지는 운영툴에서는 사람의 주의력보다 인터페이스로 실수를 막는 쪽을 우선합니다.',
    bullets: [
      '수작업이던 토큰 대량 지급과 외부 게임사 출시 검토를 각각 승인 플로우와 단계별 온보딩 화면으로 전환',
      '기획·디자인·운영팀과 실제 사용 흐름을 함께 확인하며 필요하면 화면보다 흐름(Flow)을 먼저 제안'
    ]
  },
  {
    num: '03',
    tag: 'Team Leadership & Quality',
    title: '다음 사람이 헤매지 않는 코드를 남깁니다.',
    metric: '2인 팀 Tech Lead · Storybook & Playwright E2E',
    desc: '토큰 지급 어드민에서 2인 팀의 테크 리드를 맡아, 공통 컴포넌트와 폼 검증 구조를 먼저 설계하고 역할을 나눠 같은 방식으로 화면을 만들 수 있게 했습니다.',
    bullets: [
      '공통 컴포넌트는 Storybook으로 문서화해 쓰는 사람이 내부 코드를 열어보지 않아도 되게 구성',
      '주요 화면의 데이터 정합성은 Playwright E2E로 자동 검증 파이프라인 구축'
    ]
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'project-form',
    period: '2022.12 — 2026.07',
    title: 'Developer Console',
    role: 'Frontend Engineer',
    summary: 'P2E 게임사 온보딩 플랫폼 구축 및 17개 폼 공통화'
  },
  {
    id: 'project-sso',
    period: '2023.12 — 2024.02',
    title: 'Auth Console (SSO)',
    role: 'Frontend Engineer',
    summary: '5개 백오피스 단일 인증(JWT/RBAC) 및 NX Monorepo 전환'
  },
  {
    id: 'project-dx',
    period: '2024.08 — 2025.02',
    title: '개발 표준화 및 품질 안정화',
    role: 'Architecture & DX',
    summary: 'OpenAPI 코드젠, React Query 공통 래퍼, Storybook, E2E·Jenkins 배포 잡'
  },
  {
    id: 'project-token',
    period: '2025.12 — 2026.03',
    title: '토큰 대량 지급 어드민',
    role: 'Tech Lead (2인 팀)',
    summary: '가상화폐 보상 검증·지급 7단계 승인 플로우 및 CSV 불일치 강조 UX'
  },
  {
    id: 'project-playon',
    period: '2026.02 — 2026.03',
    title: 'PlayOn 싱가포르 공식 사이트',
    role: 'Frontend Engineer',
    summary: '글로벌 퍼블릭 사이트 신규 구축 및 S3 무중단 다국어(i18n)·7단계 반응형'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'project-form',
    number: '01',
    category: 'B2B Onboarding Platform',
    title: 'Developer Console',
    subtitle: 'P2E 게임사 온보딩(출시 전 검토 ~ 최종 반영)을 지원하는 개발사 대상 플랫폼',
    period: '2022.12 — 2026.07',
    role: 'Frontend Engineer',
    visualType: '온보딩 심사 흐름 + FormContext 구조 비교',
    metrics: [
      { label: '중복 폼 단일 추상화', value: '17개 폼 → 1개 레이어' },
      { label: '폼 개발 리드타임', value: '30% 단축' },
      { label: '심사 결과 알림', value: '메일 · 메시지함 · 노티' }
    ],
    summary:
      '외부 개발사 대상 게임 출시 운영 사이트를 구축해 서류·구두 기반이던 다단계 온보딩 절차를 제품화했습니다. 화면마다 반복되던 17개 심사·설정 폼을 FormContext 기반 공통 레이어로 묶어 개발 리드타임을 30% 줄이고 운영팀의 수동 확인과 오류를 대폭 절감했습니다.',
    background:
      'P2E 게임사의 온보딩 전 과정이 서류·구두 기반이었습니다. 게임사 측에서 한 줄만 수정해도 담당자 메일/콜이 필요했고, 사내에서는 어떤 게임사가 어느 단계에 있는지 추적이 어려웠으며, 수동 입력으로 휴먼 에러 문제와 운영 혼선이 있었습니다. 온보딩 플랫폼 구축이 필요했습니다.',
    decision:
      '서비스 전반에 "심사·승인 기반 설정 저장" 패턴이 반복되는 구조를 인식했습니다. 매 화면을 개별 폼으로 만들면 ① 일관성이 깨지고 ② UX 차이가 누적되며 ③ 검증 로직이 중복되므로, react-hook-form + FormContext 기반 공통 폼 레이아웃을 설계하고 name prop만 받으면 폼 키에 자동 등록되는 Input 컴포넌트로 추상화했습니다.',
    details: [
      '텍스트 입력, 파일/이미지 업로드 등 서로 다른 입력을 동일한 인터페이스로 통일',
      '어드민 콘솔과 공통 식별자 기반으로 연동해 심사 결과(승인·거절)를 해당 페이지 상단 노티로 표시',
      '심사 요청·승인·거절 내역을 사이트 메시지함과 이메일에서 확인할 수 있게 하고, 메시지함은 회사별 → 게임별로 나눠 볼 수 있게 구성',
      '운영 흐름의 명칭·노출 UI를 사용자 관점에서 재정의해 운영 혼선 감소'
    ],
    stack: ['React', 'Next.js', 'React Query', 'Zustand', 'TypeScript', 'react-hook-form', 'FormContext', 'axios']
  },
  {
    id: 'project-sso',
    number: '02',
    category: 'Authentication & Monorepo',
    title: 'Auth Console (SSO)',
    subtitle: '다수의 백오피스 서비스 단일 인증 및 서비스별 인가(RBAC) 관리를 위한 SSO 인증 시스템',
    period: '2023.12 — 2024.02',
    role: 'Frontend Engineer',
    visualType: 'SSO 인증 시퀀스 시뮬레이터 + 보안 트레이드오프 설계',
    metrics: [
      { label: '백오피스 단일 인증 통합', value: '5개 콘솔 SSO 연동' },
      { label: '신규 서비스 착수 기간', value: '1주일 → 1일 단축' },
      { label: '인가 및 라우팅 보호', value: 'Middleware + RBAC' }
    ],
    summary:
      '5개 백오피스에 흩어져 있던 중복 인증 로직을 Next.js Middleware 기반 JWT SSO로 통합하고 서비스별 RBAC 권한 체계를 구축했습니다. 단일 프로젝트였던 신규 서비스를 NX Monorepo 구조로 마이그레이션해 공통 컴포넌트와 초기 설정을 공유함으로써 신규 착수 비용을 1주일에서 1일로 줄였습니다.',
    background:
      '백오피스 콘솔이 많아지면서 역할 및 가입 절차가 반복되었고, 하나의 콘솔에서 역할 권한 부여 및 접근 제어를 수행하기 위해 NX 모노레포 기반의 단일 인증 체계 구축이 필요했습니다.',
    decision:
      '클라이언트는 Next.js Middleware에서 검증하는 흐름으로 통일하고, 콘솔 간 이동 시 토큰을 전달해 대상 콘솔 Middleware가 검증 후 통과시키도록 설계했습니다. 인증 관련 공통 로직은 NX libs/auth로 분리해 모든 콘솔이 동일한 인터페이스로 사용하도록 정리했습니다.',
    details: [
      '헤더에 서비스명을 담아 백엔드와 서비스 식별 규칙 협의·적용',
      '다른 콘솔로 이동 시 단기 토큰 전달 → 대상 Next.js Middleware 검증 → 재로그인 없이 통과',
      '유효하지 않은 접근은 원래 경로를 보존한 채 로그인 페이지로 리다이렉트하여 재로그인 후 원래 화면으로 복귀'
    ],
    tradeoff:
      '콘솔 간 토큰 전달 방식은 빠르게 도입할 수 있었지만, 전달 구간에서 토큰이 노출될 가능성과 일회성(one-time) 보장이 어렵다는 약점이 있었습니다. 이를 보완하기 위해 ① 토큰을 분 단위의 짧은 만료로 발급하고, ② 미들웨어 검증 직후 전달된 토큰을 즉시 제거했습니다. 더 견고한 후속안으로는 OAuth Authorization Code 유사 일회성 코드 교환 방식을 도출해 다음 보안 점검 사이클 과제로 남겼습니다.',
    stack: ['React', 'Next.js Middleware', 'JWT SSO', 'RBAC', 'NX Monorepo', 'TypeScript', 'React Query', 'Zustand']
  },
  {
    id: 'project-dx',
    number: '03',
    category: 'Frontend Architecture & DX',
    title: '개발 표준화 및 품질 안정화',
    subtitle: '개발 생산성과 품질 안정성을 높이기 위한 반복 연동 구조 공통화, 검증 자동화 및 배포 절차 정리',
    period: '2024.08 — 2025.02',
    role: 'Frontend Engineer',
    visualType: '데이터 패칭 파이프라인 도식 + 공통 래퍼 코드 비교',
    metrics: [
      { label: 'API·타입 선언 자동화', value: 'OpenAPI Codegen' },
      { label: '캐시 키·에러 핸들링', value: 'React Query 공통 래퍼' },
      { label: '검증 및 배포 파이프라인', value: 'Playwright & Jenkins' }
    ],
    summary:
      '여러 백오피스 콘솔의 반복 연동 구조를 공통화하고 검증 자동화를 구축해 팀 전체의 개발 생산성(DX)을 끌어올렸습니다. Swagger 기반 타입·호출 함수 자동 생성과 React Query 래퍼로 서버 스펙 불일치와 보일러플레이트를 제거하고, Storybook과 E2E 검증, 필요할 때만 실행하는 Jenkins 배포 잡을 정착시켰습니다.',
    background:
      '각 프로젝트 API 연동을 여러 엔드포인트에서 진행하며 호출 함수와 응답 타입을 수동 선언하는 반복 비용이 컸고, 콘솔이 늘어남에 따라 테스트 환경 배포가 콘솔별로 파편화되어 있었습니다.',
    decision:
      '① "타입·호출 함수는 사람이 쓰지 않는다 → Swagger 스펙에서 생성한다", ② "queryKey는 사람이 정하지 않는다 → 생성된 함수의 URL을 키로 삼는다", ③ "에러 처리는 컴포넌트가 하지 않는다 → 래퍼 내부에서 끝낸다"는 3대 원칙을 세우고 NX libs/ 단위로 묶어 전 콘솔에 동일한 인터페이스를 제공했습니다.',
    details: [
      'openapi-generator 도입으로 수동 타입 선언을 제거하고 서버 스펙 변경이 재생성 한 번으로 반영되도록 구성',
      '생성된 API 함수의 URL + 파라미터 조합을 캐시 엔트리 기준으로 삼아 queryKey 하드코딩·누락 원천 차단',
      'useQuery 래퍼(403/500 공통 에러 처리 일원화) 및 useMutation 래퍼(CRUD 기본 토스트 + 커스텀 override) 설계',
      'CSR(axios interceptor)과 SSR(Next.js Middleware) 토큰 갱신 이중 구조 구현',
      '콘솔마다 다른 배포 CLI 명령을 콘솔별 Jenkins 잡에 미리 설정해, 특정 브랜치에서만 실행되도록 설정',
      'NX libs/ 공통 컴포넌트 명세를 Storybook으로 통합하여 디자인 산출물이 없는 환경에서 기획자의 화면 정의 근거 자료로도 활용'
    ],
    stack: ['openapi-generator', 'React Query', 'NX Monorepo', 'Storybook', 'Playwright (E2E)', 'Jenkins CLI']
  },
  {
    id: 'project-token',
    number: '04',
    category: 'Back-office · Tech Lead',
    title: '토큰 대량 지급 어드민',
    subtitle: '가상화폐 보상 검증·지급 작업을 자동화한 데이터 기반 보상 검증 서비스',
    period: '2025.12 — 2026.03',
    role: 'Tech Lead (2인 팀)',
    visualType: '인터랙티브 어드민 UI 목업 + 상태 플로우',
    metrics: [
      { label: '승인 워크플로우', value: '7단계 상태 검증' },
      { label: '권한별 액션 제어', value: '3단계 RBAC 분기' },
      { label: '클라이언트 검증 표준화', value: 'RHF + Zod + Mantine' }
    ],
    summary:
      '2인 팀의 테크 리드로 아키텍처 방향 설정, 권한/승인 플로우 설계, 일정 수립 및 업무 분담을 주도했습니다. 수동 CSV 공유와 이메일 승인에 의존하던 흐름을 데이터 정합성과 승인 절차를 화면 단에서 제어하는 구조로 변환하였고, 오지급 리스크를 최소화했습니다.',
    background:
      '가상화폐 보상 지급 케이스가 늘어나면서 담당자가 raw data(CSV)를 수동 공유 → 여러 명이 일일이 검토 → 메일 승인하는 패턴이 굳어 있었습니다. 토큰 도메인 특성상 한 번의 실수가 회복 불가능한 만큼, 사람 손에 의존한 검증을 시스템 검증으로 옮기는 것이 핵심 요구였습니다.',
    decision:
      '"수동 흐름을 그대로 디지털화"하는 것이 아니라, 데이터 불일치를 화면에서 바로 드러내 승인자가 확인하고 판단하는 단계를 의도적으로 끼워 넣는 방향으로 설계했습니다. 또한 모달로 진행하는 UI가 많았기 때문에 모달 상태에 따라 유연하게 제어되는 Mantine UI + react-hook-form + Zod 공통 구조를 먼저 구축해 팀원과 역할을 분담했습니다.',
    details: [
      '작성부터 데이터 업로드·검증·2단계 승인까지 7단계 승인 플로우 전체 UI 구현',
      '3개 권한(작성 / 승인 / 관리)별로 노출 필드와 가능한 액션을 명확히 분기',
      'CSV 업로드 후 계획 인원·총 지급 금액과 실제 데이터가 다르면 빨간색으로 강조하고 수량 차이를 함께 표시해 승인자가 확인 후 판단',
      '승인 시 확인 모달을 한 번 더 띄우는 더블 컨펌으로 실수 승인 방지',
      '빌드 산출물 단일 파일 통합 참조 방식의 초기 환경·배포 스크립트 전담'
    ],
    stack: ['React', 'Next.js', 'React Query', 'Zustand', 'TypeScript', 'react-hook-form', 'Zod', 'Mantine UI', 'axios']
  },
  {
    id: 'project-playon',
    number: '05',
    category: 'Global Public Website',
    title: 'PlayOn 싱가포르 공식 사이트',
    subtitle: '무중단 다국어 파이프라인과 7단계 반응형 브레이크포인트를 적용한 싱가포르 법인 공식 웹사이트',
    period: '2026.02 — 2026.03',
    role: 'Frontend Engineer',
    visualType: '퍼블릭 사이트 7단계 반응형 목업 + S3 실시간 다국어 프리뷰',
    metrics: [
      { label: '다국어 문구 운영 반영', value: 'S3 분리 · 무중단 반영' },
      { label: '모바일 퍼스트 반응형', value: '7단계 브레이크포인트' },
      { label: '디자인-개발 워크플로우', value: 'Figma MCP 컨벤션 연동' }
    ],
    summary:
      '싱가포르 법인 공식 퍼블릭 웹사이트를 신규 구축했습니다. 번역 데이터를 코드에서 분리해(개발: 번역 시트 / 운영: AWS S3) 문구 변경 시 프론트엔드 재배포 없이 즉시 반영되도록 설계했고, 모바일 퍼스트 7단계 브레이크포인트로 모든 화면 크기에서 인터랙션 요소가 의도한 위치에 놓이도록 구현했습니다.',
    background:
      '문구가 자주 바뀌는 글로벌 운영 환경을 미리 고려해 번역 데이터를 코드와 분리해야 했고, 퍼블릭 사이트 특유의 높은 디자인 완성도를 모바일·태블릿·데스크톱 전 구간에서 일관되게 유지해야 했습니다.',
    decision:
      'next-intl 미들웨어로 locale 기반 라우팅을 구성하고 런타임 번역 패칭 구조를 설계했습니다. 또한 Figma MCP에 기존 프로젝트의 구조와 파일을 참고하도록 지시해, AI가 생성한 코드도 팀 컨벤션에 맞게 출력되도록 워크플로우를 개선해 초기 개발 속도를 높였습니다.',
    details: [
      '개발 환경에서는 번역 시트의 최신 내용을, 운영 환경에서는 S3의 번역 파일을 불러오게 해 재배포 없이 문구 반영',
      '모바일 퍼스트로 7단계 브레이크포인트를 설계해 메인 화면 인터랙션 요소가 화면 크기마다 의도한 위치에서 동작하도록 구현',
      'Figma MCP에 기존 컨벤션을 학습시켜 시안을 기존 코드 구조에 맞게 빠르게 이관'
    ],
    stack: ['React', 'Next.js', 'next-intl', 'AWS S3', 'Figma MCP', 'Axios']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Core',
    desc: '상태 관리, 폼 추상화 및 타입 안전성',
    items: ['React', 'Next.js (12/14)', 'TypeScript', 'React Query', 'Zustand', 'react-hook-form', 'Zod']
  },
  {
    title: 'UI & Architecture',
    desc: '모노레포 아키텍처, 디자인 시스템 및 인증 체계',
    items: ['Mantine UI', 'Tailwind CSS', 'NX Monorepo', 'Storybook', 'openapi-generator', 'SSO / RBAC 인증', '다국어(i18n)', '반응형 웹']
  },
  {
    title: 'Build & Infra',
    desc: '빌드 파이프라인 및 런타임 배포 환경 구성',
    items: ['NX run-commands 빌드 설계', 'Next.js standalone 후처리', 'env-cmd 환경 분리', 'pm2 기동 구성', 'AWS S3 연동']
  },
  {
    title: 'Testing & Quality',
    desc: '데이터 정합성 자동 검증 및 CI/CD 자동화',
    items: ['Playwright (E2E)', 'Jenkins 잡 기반 빌드·배포 구성']
  }
];
