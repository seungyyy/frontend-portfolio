import Image from 'next/image';
import { PROFILE } from '@/consts/data';
import { SectionHeading, Surface } from './surface';
import { Timeline } from './timeline';

export function Experience() {
  return (
    <section id="experience" className="space-y-6 scroll-mt-20">
      <SectionHeading
        eyebrow="Work Experience"
        title="한 조직에서 초기 구축부터 아키텍처 통합까지 완주한 3년 9개월"
        aside={<span className="font-mono tabular-nums">{PROFILE.company.period}</span>}
      />

      <Surface innerClassName="p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-current/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border flex items-center justify-center bg-fill border-pill-line">
              <Image src="/images/wemade-favicon.svg" alt="WEMADE" width={28} height={28} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold tracking-tight">{PROFILE.company.name}</h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded border bg-pill border-pill-line text-pill-ink">
                  {PROFILE.company.duration}
                </span>
              </div>
              <p className="text-xs text-muted">{PROFILE.company.team}</p>
            </div>
          </div>
          <div className="text-xs text-subtle">아래 프로젝트를 클릭하면 상세 케이스 스터디로 이동합니다 ↓</div>
        </div>

        <Timeline />
      </Surface>
    </section>
  );
}
