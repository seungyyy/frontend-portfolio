'use client';

import { useState } from 'react';
import { ShieldCheck, Unlock } from 'lucide-react';
import { ShowcaseFrame } from './frame';
import { SegmentedControl } from './controls';

const SCENARIOS = [
  { id: 'mismatch', label: '시나리오 1: CSV 불일치 강조' },
  { id: 'verified', label: '시나리오 2: 검증 통과' },
  { id: 'modal', label: '시나리오 3: 더블 컨펌 모달' }
] as const;
type Scenario = (typeof SCENARIOS)[number]['id'];

// 사내 승인 절차·실제 토큰/금액은 노출하지 않고 일반화한 예시 값으로 보여준다.
const STEPS = ['1. 작성', '2. 데이터 업로드', '3. 검증', '4. 승인 (2단계)'];
const ACTIVE_STEP: Record<Scenario, number> = { mismatch: 2, verified: 2, modal: 3 };

// 작성한 지급 계획 vs 실제 업로드된 CSV 집계
const PLAN = { people: 100, amount: 10_000 };
const UPLOADED = { mismatch: { people: 100, amount: 11_000 }, verified: PLAN };
const DIFF = '+1,000 TOKEN';
const RED = 'text-red-600 dark:text-red-500';

const fmt = (n: number) => n.toLocaleString('en-US');

export function TokenAdminShowcase() {
  const [scenario, setScenario] = useState<Scenario>('mismatch');
  // 모달은 직전에 본 데이터(불일치/일치) 기준으로 안내 문구를 보여준다
  const [hasMismatch, setHasMismatch] = useState(true);
  const isMismatch = scenario === 'mismatch';
  const uploaded = UPLOADED[isMismatch ? 'mismatch' : 'verified'];

  const changeScenario = (next: Scenario) => {
    setScenario(next);
    if (next !== 'modal') setHasMismatch(next === 'mismatch');
  };

  const rows = [
    { label: '작성한 지급 계획', data: PLAN, compare: false },
    { label: '업로드된 CSV', data: uploaded, compare: true }
  ];

  return (
    <ShowcaseFrame
      title="Token Mass Payout Admin · 보상 검증 워크플로우"
      badge="UI 재구성 프리뷰"
      controls={<SegmentedControl label="시나리오" items={SCENARIOS} value={scenario} onChange={changeScenario} />}
    >
      <div className="p-4 sm:p-5 space-y-4 break-keep">
        {/* 단계 표시: 불일치여도 진행은 막지 않고 승인자 판단에 맡긴다 */}
        <ol className="flex flex-wrap items-center gap-1">
          {STEPS.map((s, idx) => {
            const isCurrent = idx === ACTIVE_STEP[scenario];
            return (
              <li
                key={s}
                aria-current={isCurrent ? 'step' : undefined}
                className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                  isCurrent
                    ? 'bg-accent-strong text-on-accent border-accent-strong font-bold'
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
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>더블 컨펌 모달 · 지급 승인 확정</span>
              </div>
              <p className="text-xs opacity-75">
                {hasMismatch ? (
                  <>
                    업로드 데이터가 계획 대비 <strong className={RED}>{DIFF}</strong> 차이가 있습니다. 차이를 확인한
                    뒤 승인해 주세요.
                  </>
                ) : (
                  <>
                    계획 인원 <strong>{fmt(PLAN.people)}명</strong> / 총 지급액{' '}
                    <strong>{fmt(PLAN.amount)} TOKEN</strong>과 일치합니다.
                  </>
                )}{' '}
                승인 후에는 데이터를 변경할 수 없습니다.
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => changeScenario(hasMismatch ? 'mismatch' : 'verified')}
                className="px-3 py-1.5 rounded-lg border border-current/20 opacity-75 hover:opacity-100 cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => changeScenario('mismatch')}
                className="px-3.5 py-1.5 rounded-lg font-semibold cursor-pointer bg-strong text-on-strong"
              >
                최종 확인 및 승인 완료
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
            {/* 작성한 양과 실제 업로드된 데이터를 위아래로 두고, 다른 수량만 빨간색으로 강조 */}
            <div
              className={`sm:col-span-8 p-3.5 rounded-lg border text-[11px] bg-card ${
                isMismatch ? 'border-red-500/50' : 'border-card-line'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted">지급 수량 확인</span>
                <span
                  className={`font-mono text-[10px] font-bold ${
                    isMismatch ? RED : 'text-emerald-600 dark:text-emerald-500'
                  }`}
                >
                  {isMismatch ? 'MISMATCH' : 'MATCHED'}
                </span>
              </div>
              <dl className="divide-y divide-card-line">
                {rows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-3 py-2">
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="font-mono text-sm font-bold tabular-nums">
                      <span className={row.compare && row.data.people !== PLAN.people ? RED : ''}>
                        {fmt(row.data.people)}명
                      </span>
                      {' · '}
                      <span className={row.compare && row.data.amount !== PLAN.amount ? RED : ''}>
                        {fmt(row.data.amount)} TOKEN
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className={`mt-1 font-medium ${isMismatch ? RED : 'text-emerald-600 dark:text-emerald-500'}`}>
                {isMismatch ? `✕ 총 지급액 ${DIFF} 차이` : '✓ 계획 인원 및 총 지급 금액 일치'}
              </div>
            </div>

            <div
              className={`sm:col-span-4 p-3.5 rounded-lg border flex flex-col justify-between ${
                isMismatch ? 'border-red-500/40 bg-red-500/5' : 'bg-card border-card-line'
              }`}
            >
              <div className="text-xs leading-snug">
                {isMismatch ? (
                  <span className={`${RED} font-medium`}>
                    총 지급액이 계획과 다릅니다. 승인자가 수량 차이를 확인하고 판단합니다.
                  </span>
                ) : (
                  <span className="opacity-80">검증 통과. 승인 모달에서 한 번 더 확인한 뒤 승인합니다.</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => changeScenario('modal')}
                className="mt-3 w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer bg-strong text-on-strong hover:opacity-90"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>승인 모달 열기</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ShowcaseFrame>
  );
}
