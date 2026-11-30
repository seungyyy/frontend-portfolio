'use client';

import { useState } from 'react';
import { Globe } from 'lucide-react';
import { ShowcaseFrame } from './frame';
import { ChipGroup } from './controls';

const BREAKPOINTS = [
  { px: '360px', label: '360px (BP1)', width: 'w-[54%]', desc: 'Mobile Compact · 1-Col' },
  { px: '480px', label: '480px (BP2)', width: 'w-[62%]', desc: 'Mobile Wide · Touch Motion' },
  { px: '640px', label: '640px (BP3)', width: 'w-[70%]', desc: 'Phablet · Floating Anchor' },
  { px: '768px', label: '768px (BP4)', width: 'w-[78%]', desc: 'Tablet · 2-Col Split' },
  { px: '1024px', label: '1024px (BP5)', width: 'w-[86%]', desc: 'Laptop · Interactive Hero' },
  { px: '1280px', label: '1280px (BP6)', width: 'w-[93%]', desc: 'Desktop · 12-Col Grid' },
  { px: '1440px', label: '1440px (BP7)', width: 'w-full', desc: 'Wide Spec · Precision Coordinate' }
];

const LOCALES = ['/en', '/ko'] as const;
type Locale = (typeof LOCALES)[number];

const DEFAULT_COPY: Record<Locale, string> = {
  '/en': 'UNLEASH THE NEXT GAMING ERA IN SINGAPORE',
  '/ko': '싱가포르에서 시작되는 새로운 게이밍 생태계'
};

export function PlayonShowcase() {
  const [bpIdx, setBpIdx] = useState(6);
  const [locale, setLocale] = useState<Locale>('/en');
  const [customCopy, setCustomCopy] = useState(DEFAULT_COPY['/en']);
  const bp = BREAKPOINTS[bpIdx];

  const changeLocale = (next: Locale) => {
    setLocale(next);
    setCustomCopy(DEFAULT_COPY[next]);
  };

  return (
    <ShowcaseFrame
      title="PlayOn Singapore Official Site · 7단계 모바일 퍼스트 반응형 & S3 무중단 다국어"
      badge="퍼블릭 웹사이트 프리뷰"
      controls={
        <>
          <div
            role="group"
            aria-label="브레이크포인트"
            className="flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar font-mono text-[10px]"
          >
            {BREAKPOINTS.map((item, i) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={bpIdx === i}
                onClick={() => setBpIdx(i)}
                className={`px-2 py-1 rounded-md border transition cursor-pointer tabular-nums whitespace-nowrap ${
                  bpIdx === i
                    ? 'bg-accent-strong text-on-accent border-accent-strong font-bold'
                    : 'bg-canvas border-control-line text-muted'
                }`}
              >
                {item.px}
              </button>
            ))}
          </div>
          <ChipGroup
            label="언어"
            prefix="next-intl:"
            items={LOCALES}
            value={locale}
            onChange={changeLocale}
            className="font-mono uppercase"
          />
        </>
      }
    >
      <div className="p-4 sm:p-5 space-y-4">
        {/* Live S3 Copy Editor Bar */}
        <div className="p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs bg-well border-well-line">
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 opacity-60 shrink-0" />
            <span>
              <strong>AWS S3 / 번역 시트 분리:</strong> 문구 수정 시 프론트엔드 재배포 없이 즉시 반영
            </span>
          </div>
          <input
            type="text"
            aria-label="사이트 문구 편집"
            value={customCopy}
            onChange={(e) => setCustomCopy(e.target.value)}
            className="sm:w-72 px-2.5 py-1 rounded border text-xs font-mono bg-canvas border-field-line text-ink focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>

        {/* Responsive Viewport Stage */}
        <div className="flex justify-center">
          <div
            className={`${bp.width} min-w-0 transition-all duration-300 p-4 sm:p-5 rounded-xl border bg-card border-card-line`}
          >
            <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px] opacity-60 pb-2 border-b border-current/10">
              <span>{bp.label}</span>
              <span>{bp.desc}</span>
            </div>
            <div className="py-4 space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-60">
                PLAYON SINGAPORE OFFICIAL · LOCALE: {locale}
              </div>
              <div className="text-base sm:text-lg font-extrabold tracking-tight break-words">{customCopy}</div>
            </div>
            <div className="pt-2 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] opacity-70">
              <span>✓ 7단계 브레이크포인트 인터랙션 좌표 동기화</span>
              <span>✓ Figma MCP 팀 컨벤션 코드 변환 적용</span>
            </div>
          </div>
        </div>
      </div>
    </ShowcaseFrame>
  );
}
