'use client';

import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { TIMELINE, type ProjectId } from '@/consts/data';

export function Timeline() {
  const [activeId, setActiveId] = useState<ProjectId | null>(null);

  // 스크롤 위치에 맞춰 현재 보고 있는 케이스 스터디를 표시
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id as ProjectId);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    for (const item of TIMELINE) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
      {TIMELINE.map((item, idx) => {
        const isSelected = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveId(item.id)}
            aria-current={isSelected ? 'true' : undefined}
            className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
              isSelected
                ? 'bg-accent-soft border-accent-line shadow-2xs'
                : 'bg-card border-card-line hover:border-zinc-400 dark:hover:border-zinc-700'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] opacity-60 tabular-nums">
                <span className={isSelected ? 'text-accent font-bold' : ''}>0{idx + 1}</span>
                <span>{item.period.split(' — ')[0]}</span>
              </div>
              <div className="font-bold text-xs leading-snug">{item.title}</div>
              <p className="text-[11px] leading-normal text-muted">{item.summary}</p>
            </div>
            <div className="pt-3 mt-2 border-t border-current/10 flex items-center justify-between font-mono text-[10px] opacity-75">
              <span>{item.role}</span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </a>
        );
      })}
    </div>
  );
}
