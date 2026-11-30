'use client';

import { useState } from 'react';
import { Lock, ShieldCheck, Unlock } from 'lucide-react';
import { ShowcaseFrame } from './frame';
import { ChipGroup, SegmentedControl } from './controls';

const SCENARIOS = [
  { id: 'mismatch', label: '시나리오 1: CSV 불일치 차단 UX' },
  { id: 'verified', label: '시나리오 2: 검증 통과' },
  { id: 'modal', label: '시나리오 3: 더블 컨펌 모달' }
] as const;
type Scenario = (typeof SCENARIOS)[number]['id'];

const ROLES = ['생성·업로드 담당', '승인권자', '시스템 관리자'] as const;
type Role = (typeof ROLES)[number];

const STEPS = ['1. 이벤트생성', '2. 초안', '3. 데이터요청', '4. CSV업로드', '5. 승인요청', '6. 1차승인', '7. 2차승인'];
const ACTIVE_STEP: Record<Scenario, number> = { mismatch: 3, verified: 4, modal: 5 };

export function TokenAdminShowcase() {
  const [scenario, setScenario] = useState<Scenario>('mismatch');
  const [role, setRole] = useState<Role>('생성·업로드 담당');
  const isMismatch = scenario === 'mismatch';

  return (
    <ShowcaseFrame
      title="Token Mass Payout Admin · 7단계 보상 검증 워크플로우"
      badge="UI 재구성 프리뷰"
      controls={
        <>
          <SegmentedControl label="시나리오" items={SCENARIOS} value={scenario} onChange={setScenario} />
          <ChipGroup label="권한" prefix="권한(RBAC):" items={ROLES} value={role} onChange={setRole} />
        </>
      }
    >
      <div className="p-4 sm:p-5 space-y-4">
        {/* 7-Step Progress Strip */}
        <ol className="flex flex-wrap items-center gap-1">
          {STEPS.map((s, idx) => {
            const isCurrent = idx === ACTIVE_STEP[scenario];
            const isBlocked = isMismatch && idx > 3;
            return (
              <li
                key={s}
                aria-current={isCurrent ? 'step' : undefined}
                className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                  isCurrent
                    ? 'bg-accent-strong text-on-accent border-accent-strong font-bold'
                    : isBlocked
                      ? 'opacity-35 border-dashed border-red-500/40'
                      : 'opacity-65 border-current/15'
                }`}
              >
                {s}
              </li>
            );
          })}
        </ol>

        {scenario === 'modal' ? (
          <div className="p-4 sm:p-5 rounded-xl border space-y-3 bg-card border-card-line">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>더블 컨펌 모달 · 1차 지급 승인 확정</span>
                </div>
                <p className="text-xs opacity-75">
                  계획 인원 <strong>1,200명</strong> / 총 지급액 <strong>50,000 WEMIX</strong> 데이터 정합성이
                  확인되었습니다. 승인 후에는 CSV 재업로드가 제한됩니다.
                </p>
              </div>
              <span className="self-start font-mono text-[10px] px-2 py-0.5 rounded border border-current/15 shrink-0">
                현재 권한: {role}
              </span>
            </div>
            <div className="flex justify-end gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => setScenario('verified')}
                className="px-3 py-1.5 rounded-lg border border-current/20 opacity-75 hover:opacity-100 cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => setScenario('mismatch')}
                className="px-3.5 py-1.5 rounded-lg font-semibold cursor-pointer bg-strong text-on-strong"
              >
                최종 확인 및 승인 완료
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
            <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-lg border bg-card border-card-line">
                <div className="text-[11px] opacity-60">사전 등록된 지급 계획 (기준값)</div>
                <div className="font-mono text-sm font-bold mt-1.5 tabular-nums">1,200명 · 50,000 WEMIX</div>
                <div className="text-[11px] opacity-60 mt-1">react-hook-form + Zod 스키마 검증 완료</div>
              </div>

              <div
                className={`p-3.5 rounded-lg border transition-colors ${
                  isMismatch
                    ? 'border-red-500/70 bg-red-500/10 text-red-600 dark:text-red-500'
                    : 'border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400'
                }`}
              >
                <div className="text-[11px] flex items-center justify-between">
                  <span>업로드된 CSV 파싱 결과</span>
                  <span className="font-mono text-[10px] font-bold">{isMismatch ? 'MISMATCH' : 'VERIFIED'}</span>
                </div>
                <div className="font-mono text-sm font-bold mt-1.5 tabular-nums">
                  {isMismatch ? '1,200명 · 55,000 WEMIX' : '1,200명 · 50,000 WEMIX'}
                </div>
                <div className="text-[11px] mt-1 font-medium">
                  {isMismatch ? '✕ 계획 총액 대비 +5,000 초과 불일치 (빨간색 강조)' : '✓ 계획 인원 및 총 지급 금액 100% 일치'}
                </div>
              </div>
            </div>

            <div
              className={`sm:col-span-4 p-3.5 rounded-lg border flex flex-col justify-between ${
                isMismatch ? 'border-red-500/40 bg-red-500/5' : 'bg-card border-card-line'
              }`}
            >
              <div className="text-xs leading-snug">
                {isMismatch ? (
                  <span className="text-red-600 dark:text-red-500 font-medium">
                    데이터 불일치가 감지되어 [승인 요청] 단계로의 전환이 인터페이스에서 자동 차단되었습니다.
                  </span>
                ) : (
                  <span className="opacity-80">
                    검증 통과. 현재 <strong>{role}</strong> 권한으로 실행 가능한 다음 단계 버튼이 활성화됩니다.
                  </span>
                )}
              </div>

              <button
                type="button"
                disabled={isMismatch}
                onClick={() => setScenario('modal')}
                className={`mt-3 w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                  isMismatch
                    ? 'bg-zinc-500/15 text-zinc-400 cursor-not-allowed'
                    : 'bg-strong text-on-strong hover:opacity-90 cursor-pointer'
                }`}
              >
                {isMismatch ? (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>다음 단계 차단됨</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    <span>더블 컨펌 승인 모달 열기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </ShowcaseFrame>
  );
}
