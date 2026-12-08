// Before / After 코드 비교 패널 (developer-console, dx-architecture 공용)
export function CodeCompare({
  before,
  after
}: {
  before: { title: string; code: string };
  after: { title: string; code: string };
}) {
  return (
    <div className="p-4 sm:p-5 grid grid-cols-1 gap-3 font-mono text-[11px]">
      <div className="min-w-0 p-3.5 rounded-lg border bg-well border-well-line">
        <div className="text-red-600 dark:text-red-500 font-bold mb-1.5">{before.title}</div>
        <pre className="overflow-x-auto leading-relaxed opacity-80">{before.code}</pre>
      </div>
      <div className="min-w-0 p-3.5 rounded-lg border bg-well border-well-line">
        <div className="text-emerald-600 dark:text-emerald-500 font-bold mb-1.5">{after.title}</div>
        <pre className="overflow-x-auto leading-relaxed opacity-90">{after.code}</pre>
      </div>
    </div>
  );
}
