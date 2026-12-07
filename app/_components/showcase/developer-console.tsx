'use client';

import { useState } from 'react';
import { ShowcaseFrame } from './frame';
import { SegmentedControl } from './controls';

const TABS = [
  { id: 'flow', label: '온보딩 심사 흐름' },
  { id: 'code', label: 'Before / After: 17개 폼 추상화 코드 비교' }
] as const;
type Tab = (typeof TABS)[number]['id'];

const ONBOARDING_STEPS = [
  '개발환경 정보 · 컨트랙트',
  '게임 기본 정보 · 파일/이미지',
  '토큰노믹스 · 파일/이미지',
  '최종 출시 반영'
];

const stepLabel = (idx: number) => `STEP ${String(idx + 1).padStart(2, '0')}`;

const CURRENT_STEP = 2;
const LATEST_RESULT = { step: 1, label: '승인' };

// 요청·승인·거절 모두 메시지함과 이메일로 전달, 메시지함은 회사별 → 게임별로 조회 (최신순)
const NOTICES = [
  { step: 2, label: '심사 요청', tone: 'text-muted' },
  { step: 1, label: '승인', tone: 'text-emerald-600 dark:text-emerald-500' },
  { step: 1, label: '심사 요청', tone: 'text-muted' },
  { step: 1, label: '거절', tone: 'text-red-600 dark:text-red-400' }
];

const BEFORE_CODE = `// 17개 화면마다 반복
<label htmlFor="gameTitle">게임명</label>
<input {...register('gameTitle', { required: true, maxLength: 50 })} />
{errors.gameTitle?.type === 'required' && <p>필수 입력입니다</p>}
{errors.gameTitle?.type === 'maxLength' && <p>50자 이하로 입력하세요</p>}
<span>{watch('gameTitle')?.length ?? 0}/50</span>
<p className="hint">스토어에 노출되는 이름입니다</p>`;

const AFTER_CODE = `// 공통 틀: 레이블 · 힌트 · 에러 · 글자 수
<FormItem name label hint errorMessages maxLength>
  {children}
</FormItem>

// 타입별 컴포넌트: name(고유값)이 폼 키로 자동 등록
<CommonInput name="gameTitle" label="게임명" maxLength={50}
  errorMessages={[{ type: 'required', message: '필수 입력입니다' }]} />
<CommonSelect name="genre" options={GENRES} />
<CommonFileUpload name="icon" accept="image/*" />
// 타입별 props만 넘기면 등록·검증·에러 UI는 FormItem이 공통 처리`;

export function DeveloperConsoleShowcase() {
  const [tab, setTab] = useState<Tab>('flow');
  return (
    <ShowcaseFrame
      title="Developer Console · FormContext 기반 17개 폼 단일 추상화"
      badge="리드타임 30% 단축"
      controls={<SegmentedControl label="보기" items={TABS} value={tab} onChange={setTab} />}
    >
      {tab === 'flow' ? (
        <OnboardingFlow />
      ) : (
        <CodeCompare
          before={{ title: 'Before · 17개 화면마다 개별 useForm & 에러 매핑 중복', code: BEFORE_CODE }}
          after={{ title: 'After · FormItem 공통 레이어 + 타입별 Common* 컴포넌트', code: AFTER_CODE }}
        />
      )}
    </ShowcaseFrame>
  );
}

// 개발사 심사 요청 → 어드민 승인/거절 → 결과를 메시지함 · 이메일 · 페이지 상단 노티로 알림
function OnboardingFlow() {
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch text-xs">
      <div className="sm:col-span-7 min-w-0 p-3.5 rounded-lg border flex flex-col gap-2 bg-card border-card-line">
        <div className="font-mono text-[10px] text-muted">개발사 화면 · Developer Console</div>
        <div
          role="status"
          className="px-2.5 py-2 rounded border text-[11px] border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
        >
          <strong className="font-mono mr-1.5">{stepLabel(LATEST_RESULT.step)}</strong>
          심사가 {LATEST_RESULT.label}되었습니다
        </div>
        <ol className="flex-1 grid auto-rows-fr gap-2">
          {ONBOARDING_STEPS.map((title, idx) => {
            const approved = idx < CURRENT_STEP;
            const current = idx === CURRENT_STEP;
            const tone = current
              ? 'border-accent-line bg-accent-soft text-accent font-semibold'
              : approved
                ? 'border-card-line'
                : 'border-card-line text-muted';
            return (
              <li
                key={title}
                aria-current={current ? 'step' : undefined}
                className={`p-2.5 rounded border flex items-center justify-between gap-2 ${tone}`}
              >
                <span>
                  <strong className="font-mono text-[11px] mr-2">{stepLabel(idx)}</strong>
                  {title}
                </span>
                <span className={`text-[11px] shrink-0 ${approved ? 'text-emerald-600 dark:text-emerald-500' : ''}`}>
                  {approved ? '승인 완료' : current ? '심사 중' : '대기'}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="sm:col-span-5 min-w-0 flex flex-col gap-3">
        <div className="p-3.5 rounded-lg border break-keep bg-card border-card-line">
          <div className="font-mono text-[10px] text-muted mb-2">어드민 콘솔 · 심사 대기</div>
          <strong className="block font-mono text-[11px]">{stepLabel(CURRENT_STEP)}</strong>
          {ONBOARDING_STEPS[CURRENT_STEP]}
          <p className="mt-1.5 text-[11px] text-muted">결과는 메시지함 · 이메일 · 페이지 상단 노티로 전달</p>
        </div>

        <div className="flex-1 p-3.5 rounded-lg border bg-well border-well-line">
          <div className="font-mono text-[10px] text-muted mb-2">메시지함 · 이메일 알림</div>
          <div className="mb-2 pb-2 border-b text-[11px] border-well-line">
            <span className="text-muted">게임사 A ›</span> <strong>게임 1</strong>
          </div>
          <ul className="space-y-1.5 text-[11px]">
            {NOTICES.map((notice, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2">
                <strong className="font-mono">{stepLabel(notice.step)}</strong>
                <span className={notice.tone}>{notice.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function CodeCompare({
  before,
  after
}: {
  before: { title: string; code: string };
  after: { title: string; code: string };
}) {
  return (
    <div className="p-4 sm:p-5 grid grid-cols-1 gap-3 font-mono text-[11px]">
      <div className="min-w-0 p-3.5 rounded-lg border bg-well border-well-line">
        <div className="text-red-600 dark:text-red-500 font-bold mb-1.5">{before.title}</div>
        <pre className="overflow-x-auto leading-relaxed opacity-80">{before.code}</pre>
      </div>
      <div className="min-w-0 p-3.5 rounded-lg border bg-well border-well-line">
        <div className="text-emerald-600 dark:text-emerald-500 font-bold mb-1.5">{after.title}</div>
        <pre className="overflow-x-auto leading-relaxed opacity-90">{after.code}</pre>
      </div>
    </div>
  );
}
