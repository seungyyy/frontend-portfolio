import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { PROJECTS, type Project } from '@/consts/data';
import { SectionHeading } from './surface';
import { ProjectShowcase } from './showcase';

export function Projects() {
  return (
    <section id="projects" className="space-y-12 scroll-mt-20">
      <SectionHeading
        eyebrow="Selected Projects"
        title={`${PROJECTS.length}가지 핵심 프로젝트 케이스 스터디`}
        aside="보안상 캡처가 어려운 사내 어드민·아키텍처 과제는 인터랙티브 UI 목업과 구조도로 재구성했습니다."
      />

      <div className="space-y-20">
        {PROJECTS.map((project) => (
          <ProjectArticle key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectArticle({ project }: { project: Project }) {
  return (
    <article id={project.id} className="scroll-mt-20 pb-16 border-b last:border-b-0 border-hairline">
      <div className="space-y-3 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md border bg-accent-soft border-accent-line text-accent">
              Project {project.number}
            </span>
            <span className="font-mono text-xs text-subtle">{project.category}</span>
          </div>
          <span className="font-mono text-xs tabular-nums text-subtle">
            {project.period} · {project.role}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{project.title}</h3>
          <span className="font-mono text-[11px] text-subtle">시각 자료 형태: {project.visualType}</span>
        </div>

        <p className="text-sm sm:text-base leading-[1.75] text-muted">{project.summary}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 bg-metric border-card-line"
            >
              <span className="text-xs text-muted">{m.label}</span>
              <span className="font-mono text-xs font-bold tabular-nums text-right">{m.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 기본(스플릿 뷰, lg 이상): 7:5 2단 / 아티클 뷰: 세로 스택 */}
      <div className="grid grid-cols-1 gap-6 items-start lg:grid-cols-12 article:lg:grid-cols-1">
        <div className="min-w-0 lg:col-span-7 article:lg:col-span-full">
          <ProjectShowcase id={project.id} />
        </div>
        <div className="min-w-0 lg:col-span-5 article:lg:col-span-full">
          <CaseStudy project={project} />
        </div>
      </div>
    </article>
  );
}

function CaseStudy({ project }: { project: Project }) {
  return (
    <details open className="group rounded-2xl border transition-colors border-hairline bg-panel">
      <summary className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left text-xs font-semibold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span>케이스 스터디 상세 (배경 · 기술적 판단 · 구현 디테일)</span>
        <span className="inline-flex items-center gap-1 font-mono text-subtle shrink-0">
          <span className="hidden group-open:inline">접기</span>
          <span className="group-open:hidden">펼치기</span>
          <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
        </span>
      </summary>

      <div className="px-5 pb-5 pt-3 border-t border-hairline space-y-4 text-xs sm:text-[13.5px] leading-[1.75]">
        <CaseBlock title="01. 배경 및 문제 정의 (Background)">
          <p className="mt-1 text-muted">{project.background}</p>
        </CaseBlock>

        <CaseBlock title="02. 기술적 판단 및 설계 (Engineering Decision)">
          <p className="mt-1 text-muted">{project.decision}</p>
        </CaseBlock>

        <CaseBlock title="03. 구현 디테일 및 주요 성과 (Implementation)">
          <ul className="mt-1.5 space-y-1.5 list-disc pl-4 text-muted marker:text-accent">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </CaseBlock>

        <div className="pt-3 border-t border-hairline flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2.5 py-0.5 rounded-md border bg-well border-well-line text-zinc-700 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </details>
  );
}

function CaseBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <div className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-70">{title}</div>
      {children}
    </div>
  );
}
