'use client';

import { AlignLeft, Columns, Moon, Sun } from 'lucide-react';

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage 차단 환경에서는 저장만 생략
  }
}

// 상태 대신 <html data-theme>를 직접 토글하고, 아이콘/라벨은 dark: variant로 전환
// → 서버 렌더 결과와 항상 일치하므로 hydration mismatch가 없다.
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    save('theme', next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="테마 전환"
      className="px-2.5 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition bg-pill border-pill-line text-pill-ink"
    >
      <Moon className="w-3.5 h-3.5 dark:hidden" />
      <Sun className="w-3.5 h-3.5 text-amber-400 hidden dark:block" />
      <span className="dark:hidden">Dark</span>
      <span className="hidden dark:inline">Light</span>
    </button>
  );
}

export function LayoutToggle() {
  const setLayout = (mode: 'article' | 'split') => {
    const root = document.documentElement;
    if (mode === 'article') root.dataset.layout = 'article';
    else delete root.dataset.layout;
    save('layout', mode);
  };

  const base = 'px-2 py-1 rounded-[6px] inline-flex items-center gap-1 transition cursor-pointer';
  const on = 'bg-chip text-ink font-semibold shadow-2xs opacity-100';
  const off = 'opacity-60 hover:opacity-100';

  return (
    <div className="hidden lg:inline-flex p-0.5 rounded-lg border text-[11px] bg-pill border-control-line">
      <button
        type="button"
        onClick={() => setLayout('article')}
        className={`${base} ${off} article:bg-chip article:text-ink article:font-semibold article:shadow-2xs article:opacity-100`}
      >
        <AlignLeft className="w-3 h-3" />
        <span>아티클 뷰</span>
      </button>
      <button
        type="button"
        onClick={() => setLayout('split')}
        className={`${base} ${on} article:bg-transparent article:font-normal article:shadow-none article:opacity-60 article:hover:opacity-100`}
      >
        <Columns className="w-3 h-3" />
        <span>스플릿 뷰</span>
      </button>
    </div>
  );
}
