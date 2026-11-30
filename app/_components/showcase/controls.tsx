// Showcase 하단 스위처 공통 컴포넌트 (모바일에서는 가로 스크롤)

interface Item<T> {
  id: T;
  label: string;
}

export function SegmentedControl<T extends string | number>({
  items,
  value,
  onChange,
  label
}: {
  items: readonly Item<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex max-w-full overflow-x-auto no-scrollbar p-0.5 rounded-lg border text-[11px] font-medium bg-canvas border-control-line"
    >
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`px-2.5 py-1 rounded-[6px] whitespace-nowrap transition cursor-pointer ${
              selected ? 'bg-accent-strong text-on-accent font-semibold' : 'opacity-65 hover:opacity-100'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function ChipGroup<T extends string>({
  items,
  value,
  onChange,
  label,
  prefix,
  className = ''
}: {
  items: readonly T[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  prefix?: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar text-[11px] ${className}`}
    >
      {prefix && <span className="opacity-60 font-mono shrink-0">{prefix}</span>}
      {items.map((item) => {
        const selected = item === value;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(item)}
            className={`px-2 py-0.5 rounded border whitespace-nowrap cursor-pointer ${
              selected ? 'bg-accent-soft border-accent-line text-accent font-semibold' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
