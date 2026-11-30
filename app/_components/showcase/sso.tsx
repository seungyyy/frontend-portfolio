'use client';

import { useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { ShowcaseFrame } from './frame';
import { ChipGroup, SegmentedControl } from './controls';

// 사내 인증 구조(URL·파라미터·헤더 등)는 노출하지 않고 흐름만 추상화해서 보여준다.
const STEPS = [
  { id: 0, label: '1. 콘솔 간 이동' },
  { id: 1, label: '2. Middleware 검증' },
  { id: 2, label: '3. 미인증 접근 처리' }
] as const;
type Step = (typeof STEPS)[number]['id'];

const CONSOLES = ['Console B', 'Console C', 'Console D', 'Console E'] as const;
type ConsoleName = (typeof CONSOLES)[number];

type Tone = 'neutral' | 'ok' | 'warn';

function getFlow(step: Step, target: ConsoleName): { nodes: { label: string; tone: Tone }[]; note: string } {
  switch (step) {
    case 0:
      return {
        nodes: [
          { label: 'Console A (로그인 상태)', tone: 'neutral' },
          { label: '단기 토큰 발급', tone: 'neutral' },
          { label: `${target} 진입`, tone: 'neutral' }
        ],
        note: '콘솔 간 이동 시 분 단위로 만료되는 단기 토큰을 함께 전달합니다.'
      };
    case 1:
      return {
        nodes: [
          { label: `${target} Middleware`, tone: 'neutral' },
          { label: '토큰 검증 · 서비스별 RBAC 확인', tone: 'neutral' },
          { label: '재로그인 없이 통과', tone: 'ok' }
        ],
        note: '대상 콘솔의 Next.js Middleware가 토큰과 서비스별 권한을 확인하고, 검증 직후 전달된 토큰을 즉시 제거합니다.'
      };
    case 2:
      return {
        nodes: [
          { label: `${target} Middleware`, tone: 'neutral' },
          { label: '로그인 페이지 (원래 경로 보존)', tone: 'warn' },
          { label: '로그인 후 원래 화면 복귀', tone: 'ok' }
        ],
        note: '유효하지 않은 접근은 원래 경로를 보존한 채 로그인으로 보내고, 재로그인 후 원래 보던 화면으로 돌려보냅니다.'
      };
  }
}

const TONE_CLASS: Record<Tone, string> = {
  neutral: 'bg-card border-card-line',
  ok: 'border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400',
  warn: 'border-amber-400/70 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300'
};

export function SsoShowcase() {
  const [step, setStep] = useState<Step>(1);
  const [target, setTarget] = useState<ConsoleName>('Console B');
  const flow = getFlow(step, target);

  return (
    <ShowcaseFrame
      title="Auth Console (SSO) · 5개 백오피스 단일 인증 & NX libs/auth 아키텍처"
      badge="신규 셋업 7일 → 1일"
      controls={
        <>
          <SegmentedControl label="인증 단계" items={STEPS} value={step} onChange={setStep} />
          <ChipGroup label="대상 콘솔" prefix="대상:" items={CONSOLES} value={target} onChange={setTarget} className="font-mono" />
        </>
      }
    >
      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Auth Flow */}
        <div className="p-3.5 rounded-lg border space-y-3 bg-well border-well-line">
          <div className="font-mono text-[10px] uppercase opacity-60">Auth Flow · NX libs/auth 공통 인터페이스</div>
          <ol className="flex flex-col sm:flex-row sm:items-stretch gap-2">
            {flow.nodes.map((node, idx) => (
              <li key={node.label} className="flex flex-col sm:flex-row items-center gap-2 sm:flex-1 min-w-0">
                <div
                  className={`w-full h-full px-3 py-2.5 rounded-lg border text-[11px] font-semibold text-center flex items-center justify-center ${TONE_CLASS[node.tone]}`}
                >
                  {node.label}
                </div>
                {idx < flow.nodes.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-40 rotate-90 sm:rotate-0" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <p className="text-[11px] leading-relaxed text-muted">{flow.note}</p>
        </div>

        {/* Trade-off Callout */}
        <div className="p-3.5 rounded-lg border text-xs space-y-1 bg-amber-50/70 border-amber-300/80 text-amber-950 dark:bg-amber-500/5 dark:border-amber-500/25 dark:text-amber-200/90">
          <div className="font-bold flex items-center gap-1.5 text-[11px]">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>엔지니어링 트레이드오프 및 보안 보완 설계</span>
          </div>
          <p className="text-[11px] leading-relaxed opacity-90">
            콘솔 간 토큰 전달 방식은 빠르게 도입할 수 있었지만 전달 구간에서의 노출 가능성과 일회성 보장이 약점이었습니다.
            이를 보완하기 위해 <strong>① 분 단위 짧은 만료(TTL) 발급</strong> 및{' '}
            <strong>② 미들웨어 검증 직후 전달된 토큰 즉시 제거</strong>를 적용했으며, 차기 보안 점검 사이클을 위해{' '}
            <strong>OAuth Authorization Code 유사 일회성 코드 교환 방식</strong>을 후속안으로 도출했습니다.
          </p>
        </div>
      </div>
    </ShowcaseFrame>
  );
}
