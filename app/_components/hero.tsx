import { GraduationCap } from 'lucide-react';
import { PROFILE } from '@/consts/data';
import { CopyEmailButton } from './copy-email-button';
import { GithubIcon } from './github-icon';

export function Hero() {
  return (
    <section className="space-y-7">
      <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium">
        <span className="w-2 h-2 rounded-full bg-accent-strong" />
        <span>
          {PROFILE.tenure} {PROFILE.role}
        </span>
        <span className="text-subtle">·</span>
        <span className="text-muted">{PROFILE.company.name}</span>
      </div>

      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.22] whitespace-pre-line">
        {PROFILE.headline}
      </h1>

      <p className="text-base sm:text-[17px] leading-[1.8] max-w-3xl text-muted">{PROFILE.intro}</p>

      <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
        <CopyEmailButton email={PROFILE.email} />

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-2 rounded-xl border inline-flex items-center gap-2 border-hairline text-muted hover:text-accent hover:border-accent-line transition"
        >
          <GithubIcon className="w-3.5 h-3.5 opacity-80" />
          <span>{PROFILE.github.replace('https://', '')}</span>
        </a>

        <div className="px-3.5 py-2 rounded-xl border inline-flex items-center gap-2 border-hairline text-muted">
          <GraduationCap className="w-3.5 h-3.5 opacity-70" />
          <span>{PROFILE.education.school}</span>
        </div>
      </div>
    </section>
  );
}
