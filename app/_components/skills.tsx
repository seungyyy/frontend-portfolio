import { PROFILE, SKILL_CATEGORIES } from '@/consts/data';
import { CopyEmailButton } from './copy-email-button';
import { GithubIcon } from './github-icon';
import { SectionHeading, Surface } from './surface';

export function Skills() {
  return (
    <section id="skills" className="space-y-6 scroll-mt-20 pt-4">
      <SectionHeading
        eyebrow="Skills & Education"
        title="기술 스택 및 학력"
        aside={`${PROFILE.education.school} (${PROFILE.education.period})`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SKILL_CATEGORIES.map((group) => (
          <Surface key={group.title} innerClassName="p-5 space-y-3">
            <div>
              <h3 className="text-sm font-bold">{group.title}</h3>
              <p className="text-xs mt-0.5 text-subtle">{group.desc}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg border bg-well border-well-line text-zinc-800 dark:text-zinc-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </Surface>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pt-10 pb-6 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
      <div>
        <div className="font-bold text-sm text-ink">
          {PROFILE.name} ({PROFILE.engName}) · {PROFILE.role}
        </div>
        <p className="mt-0.5">반복되는 일은 구조로 없애고, 사용자의 실수는 화면으로 막습니다.</p>
      </div>
      <div className="flex items-center gap-3 font-mono">
        <CopyEmailButton email={PROFILE.email} variant="link" />
        <span>·</span>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-accent"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          GitHub
        </a>
      </div>
    </footer>
  );
}
