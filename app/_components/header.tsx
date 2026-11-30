import { PROFILE, PROJECTS } from '@/consts/data';
import { LayoutToggle, ThemeToggle } from './preference-toggles';
import { MobileMenu } from './mobile-menu';

const NAV = [
  { href: '#about', label: 'About Me' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: `Projects (${PROJECTS.length})` },
  { href: '#skills', label: 'Skills' }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline backdrop-blur-md bg-page/85">
      <div className="relative max-w-[820px] lg:max-w-6xl lg:article:max-w-[820px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4 transition-all">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs bg-accent-strong text-on-accent">
            승연
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight">{PROFILE.name}</span>
            <span className="hidden sm:inline-block ml-2 text-xs text-subtle">{PROFILE.role}</span>
          </div>
        </a>

        <nav aria-label="섹션 메뉴" className="hidden md:flex items-center gap-6 text-xs font-medium">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="opacity-75 hover:opacity-100 hover:text-accent transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LayoutToggle />
          <ThemeToggle />
          <MobileMenu items={NAV} />
        </div>
      </div>
    </header>
  );
}
