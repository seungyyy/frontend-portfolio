import type { ReactNode } from 'react';

// Concentric showcase frame — outer bezel rounded-2xl p-1.5 / inner window rounded-[11px]
export function ShowcaseFrame({
  title,
  badge,
  controls,
  children
}: {
  title: string;
  badge?: string;
  controls?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl p-1.5 border transition-colors bg-bezel border-bezel-line shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset]">
      <div className="rounded-[11px] border overflow-hidden transition-colors bg-canvas border-canvas-line">
        <div className="px-3.5 py-2 border-b flex items-center justify-between gap-3 text-[11px] bg-bar border-bar-line text-subtle">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            <span className="font-mono text-[11px] font-medium truncate">{title}</span>
          </div>
          {badge && (
            <span className="hidden sm:inline font-mono text-[10px] px-2 py-0.5 rounded border shrink-0 bg-chip border-control-line text-muted">
              {badge}
            </span>
          )}
        </div>

        <div>{children}</div>
      </div>

      {controls && (
        <div className="pt-2 pb-0.5 px-1.5 flex flex-wrap items-center justify-between gap-2">{controls}</div>
      )}
    </div>
  );
}
