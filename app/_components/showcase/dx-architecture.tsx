'use client';

import { useState } from 'react';
import { ShowcaseFrame } from './frame';
import { SegmentedControl } from './controls';
import { CodeCompare } from './developer-console';

const VIEWS = [
  { id: 'diagram', label: '1. 공통 API 레이어 설계 도식' },
  { id: 'wrapper', label: '2. 수동 패칭 vs 공통 래퍼 코드 비교' },
  { id: 'cicd', label: '3. Jenkins 배포 잡 & Storybook·E2E' }
] as const;
type View = (typeof VIEWS)[number]['id'];

const PRINCIPLES = [
  {
    step: '원칙 01 · Codegen',
    title: '타입·호출 함수는 사람이 쓰지 않는다',
    desc: 'Swagger 스펙에서 openapi-generator로 API 호출 함수와 응답 타입을 자동 생성해 서버 스펙 불일치 원천 제거'
  },
  {
    step: '원칙 02 · Auto queryKey',
    title: 'queryKey는 사람이 정하지 않는다',
    desc: '생성된 API 함수의 [URL + 파라미터] 조합을 캐시 키로 자동 구성해 키 하드코딩·누락 사고 차단'
  },
  {
    step: '원칙 03 · Unified Wrapper',
    title: '에러 처리는 컴포넌트가 하지 않는다',
    desc: '403/500 에러 처리, CRUD 토스트 피드백, CSR(Interceptor)·SSR(Middleware) 이중 토큰 갱신을 래퍼 내부로 일원화'
  }
];

const PIPELINE = [
  {
    eyebrow: 'CI/CD AUTOMATION',
    title: 'Jenkins 브랜치 선택형 배포 잡',
    desc: '터미널 CLI 명령으로 각각 배포하던 절차를 Jenkins job + CLI 체인으로 통합. 프로젝트와 브랜치만 선택하면 전 콘솔 동일 패턴으로 배포.'
  },
  {
    eyebrow: 'DESIGN SYSTEM DOCS',
    title: 'NX 공통 Storybook 단일 진입점',
    desc: 'libs/ 공통 컴포넌트의 variant·prop 명세를 문서화. 디자인 시안이 없는 협업 환경에서 기획자가 화면 정의서에 컴포넌트를 명시하는 근거로 활용.'
  },
  {
    eyebrow: 'E2E QUALITY GATE',
    title: 'Playwright 데이터 정합성 검증',
    desc: '주요 운영 화면의 데이터 정합성을 Playwright E2E 테스트로 자동 검증해 배포 후 검수 및 QA 리소스를 단축.'
  }
];

const BEFORE_CODE = `interface RewardRes { id: string; amount: number; }
const { data } = useQuery(['rewards', page], () =>
  axios.get<RewardRes>('/api/v1/rewards', { params: { page } }),
  { onError: (err) => handleError(err) }
);`;

const AFTER_CODE = `// 타입 추론, URL 기반 queryKey, 403/500 에러 처리 자동화
const { data } = useAppQuery(
  rewardApi.getRewardsList,
  { page }
);`;

export function DxArchitectureShowcase() {
  const [view, setView] = useState<View>('diagram');

  return (
    <ShowcaseFrame
      title="Frontend DX & Architecture · OpenAPI Codegen + React Query 공통 래퍼"
      badge="아키텍처 도식 (캡처 대체)"
      controls={<SegmentedControl label="보기" items={VIEWS} value={view} onChange={setView} />}
    >
      {view === 'diagram' && (
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PRINCIPLES.map((card) => (
            <div key={card.step} className="p-3.5 rounded-lg border bg-card border-card-line">
              <div className="font-mono text-[10px] font-bold opacity-60">{card.step}</div>
              <div className="text-xs font-bold mt-1">{card.title}</div>
              <p className="text-[11px] opacity-75 mt-1.5 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      )}

      {view === 'wrapper' && (
        <CodeCompare
          before={{ title: 'Before · 수동 타입 선언 & queryKey 하드코딩', code: BEFORE_CODE }}
          after={{ title: 'After · NX libs/api 공통 래퍼 (3줄 선언)', code: AFTER_CODE }}
        />
      )}

      {view === 'cicd' && (
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {PIPELINE.map((card) => (
            <div key={card.eyebrow} className="p-3.5 rounded-lg border bg-card border-card-line">
              <div className="font-mono text-[10px] opacity-60">{card.eyebrow}</div>
              <div className="font-bold mt-1">{card.title}</div>
              <p className="text-[11px] opacity-75 mt-1 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      )}
    </ShowcaseFrame>
  );
}
