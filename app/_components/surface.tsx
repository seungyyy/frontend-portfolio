import type { ReactNode } from 'react';

// Concentric surface: outer bezel (rounded-2xl p-1.5) + inner canvas (16px - 5px = 11px radius)
export function Surface({ children, innerClassName = '' }: { children: ReactNode; innerClassName?: string }) {
  return (
    <div className="rounded-2xl p-1.5 border bg-bezel border-bezel-line transition-colors">
      <div className={`h-full rounded-[11px] border bg-canvas border-canvas-line ${innerClassName}`}>{children}</div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  aside
}: {
  eyebrow: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b pb-4 border-current/10">
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">{title}</h2>
      </div>
      {aside && <div className="text-xs text-subtle">{aside}</div>}
    </div>
  );
}
