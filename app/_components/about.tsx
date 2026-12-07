import { PILLARS } from '@/consts/data';
import { SectionHeading, Surface } from './surface';

export function About() {
  return (
    <section id="about" className="space-y-6 scroll-mt-20">
      <SectionHeading
        eyebrow="About Me"
        title="일하는 방식과 3가지 엔지니어링 기준"
        aside="반복 제거 · 휴먼 에러 방어 · 동료가 읽기 쉬운 구조"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PILLARS.map((pillar) => (
          <Surface key={pillar.num} innerClassName="p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-subtle">{pillar.num}</span>
                <span className="px-2 py-0.5 rounded text-[11px] border bg-pill border-pill-line text-pill-ink">
                  {pillar.tag}
                </span>
              </div>
              <h3 className="text-base sm:text-[17px] font-bold tracking-tight leading-snug">{pillar.title}</h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-muted">{pillar.desc}</p>
            </div>

            <div className="pt-3 border-t border-hairline space-y-2">
              <div className="font-mono text-[11px] font-semibold text-accent">
                ✓ {pillar.metric}
              </div>
              <ul className="space-y-1 text-[11px] leading-relaxed text-muted">
                {pillar.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-1.5">
                    <span className="opacity-50 mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Surface>
        ))}
      </div>
    </section>
  );
}
