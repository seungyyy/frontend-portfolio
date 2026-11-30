'use client';

import { useState } from 'react';
import { ShowcaseFrame } from './frame';
import { ChipGroup, SegmentedControl } from './controls';

// TODO: 실제 다국어 입력 방식으로 교체 예정
const TABS = [
  { id: 'ui', label: '온보딩 콘솔 & 4개 국어 폼 프리뷰' },
  { id: 'code', label: 'Before / After: 17개 폼 추상화 코드 비교' }
] as const;
type Tab = (typeof TABS)[number]['id'];

const LOCALES = ['ko', 'en', 'zh-CN', 'zh-TW'] as const;
type Locale = (typeof LOCALES)[number];

const ONBOARDING_STEPS = [
  { step: 'STEP 01', title: '게임 기본 정보 & 4개 국어 입력', state: '저장 완료' },
  { step: 'STEP 02', title: '토큰노믹스 & 파일/이미지 업로드', state: '검증 통과' },
  { step: 'STEP 03', title: '어드민 콘솔 심사 승인 연동', state: '자동 전환됨' },
  { step: 'STEP 04', title: '인앱·이메일 알림 & 최종 출시 반영', state: '대기 중' }
];

const BEFORE_CODE = `const { register, formState: { errors } } = useForm();
<input {...register('title_ko', { required: true })} />
{errors.title_ko && <span>필수 입력입니다</span>}
// 4개 국어 + 파일 업로드마다 검증 로직 반복 구현`;

const AFTER_CODE = `<OnboardingFormLayout schema={gameOnboardingSchema}>
  <CommonInput name="gameTitle.ko" label="게임명(KO)" />
  <CommonMultiLangInput name="description" locales={4} />
</OnboardingFormLayout>
// name prop만 전달하면 등록·검증·에러 UI 일괄 처리`;

export function DeveloperConsoleShowcase() {
  const [tab, setTab] = useState<Tab>('ui');
  const [locale, setLocale] = useState<Locale>('ko');
  const [titles, setTitles] = useState<Record<Locale, string>>({
    ko: '미르4 글로벌: 드래곤 밸리',
    en: 'MIR4 Global: Dragon Valley',
    'zh-CN': '传奇4 全球版：龙谷',
    'zh-TW': '傳奇4 全球版：龍谷'
  });

  return (
    <ShowcaseFrame
      title="Developer Console · FormContext 기반 17개 폼 단일 추상화"
      badge="리드타임 30% 단축"
      controls={
        <>
          <SegmentedControl label="보기" items={TABS} value={tab} onChange={setTab} />
          {tab === 'ui' && (
            <ChipGroup
              label="언어"
              items={LOCALES}
              value={locale}
              onChange={setLocale}
              className="font-mono uppercase"
            />
          )}
        </>
      }
    >
      {tab === 'ui' ? (
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          <div className="sm:col-span-7 min-w-0 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                <label htmlFor="game-title" className="font-semibold">
                  다국어 게임명 입력 (4개 국어 단일 인터페이스)
                </label>
                <code className="font-mono text-[11px] opacity-70">{`name="gameTitle.${locale}"`}</code>
              </div>
              <input
                id="game-title"
                type="text"
                value={titles[locale]}
                onChange={(e) => setTitles({ ...titles, [locale]: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:ring-2 focus:ring-accent/40 bg-field border-field-line text-ink"
              />
            </div>

            <div className="p-3 rounded-lg border font-mono text-[11px] overflow-x-auto bg-zinc-900 text-zinc-100 border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              <div className="text-zinc-400 text-[10px] mb-1">{'// FormContext 자동 등록 상태 (17개 온보딩 폼 공통 구조)'}</div>
              <pre>{JSON.stringify({ field: `gameTitle.${locale}`, value: titles[locale], autoValidated: true }, null, 2)}</pre>
            </div>
          </div>

          <div className="sm:col-span-5 p-3.5 rounded-lg border flex flex-col justify-between text-xs bg-card border-card-line">
            <div className="font-mono text-[10px] uppercase opacity-60 mb-2">외부 개발사 온보딩 진행 단계 (어드민 연동)</div>
            <ol className="space-y-2">
              {ONBOARDING_STEPS.map((s, idx) => (
                <li
                  key={s.step}
                  className={`p-2 rounded border flex items-center justify-between gap-2 text-[11px] ${
                    idx === 2 ? 'border-accent-line bg-accent-soft text-accent font-semibold' : 'border-current/10 opacity-75'
                  }`}
                >
                  <span>
                    <strong className="font-mono mr-1.5">{s.step}</strong>
                    {s.title}
                  </span>
                  <span className="font-mono text-[10px] opacity-75 shrink-0">{s.state}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : (
        <CodeCompare
          before={{ title: 'Before · 17개 화면마다 개별 useForm & 에러 매핑 중복', code: BEFORE_CODE }}
          after={{ title: 'After · FormContext + CommonInput 단일 레이어', code: AFTER_CODE }}
        />
      )}
    </ShowcaseFrame>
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
    <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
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
