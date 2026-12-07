'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

// md(768px) 미만에서만 노출되는 햄버거 메뉴
export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    // 화면을 md 이상으로 키우면 자동으로 닫기
    const mq = matchMedia('(min-width: 768px)');
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        className="w-8 h-8 rounded-lg border inline-flex items-center justify-center cursor-pointer transition bg-pill border-pill-line text-pill-ink"
      >
        {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {open && (
        <>
          {/* 바깥 영역 클릭 시 닫기 */}
          <div className="fixed inset-0 top-14 z-30" aria-hidden="true" onClick={() => setOpen(false)} />
          <nav
            id="mobile-menu"
            aria-label="섹션 메뉴"
            className="absolute left-0 right-0 top-full z-40 border-b border-hairline bg-page shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
          >
            <ul className="px-5 sm:px-8 py-2">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm font-medium border-b border-hairline last:border-b-0 opacity-80 hover:opacity-100 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </div>
  );
}
