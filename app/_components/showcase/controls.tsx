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