'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const NAV_ITEMS = [
  { href: '/blog', label: '블로그' },
  { href: '/scribble', label: '낙서' },
  { href: '/about', label: '소개' },
] as const;

function SunIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className="sticky top-0 z-50 bg-[color:var(--header-bg)] backdrop-blur-md"
    >
      <div className="max-w-2xl mx-auto px-4 flex justify-between items-center h-16">
        <Link
          href="/"
          aria-label="홈"
          className="p-2 -ml-2 rounded-full hover:bg-[color:var(--hover-bg)] transition-colors duration-200"
        >
          <Image
            src="/icon.svg"
            width={28}
            height={28}
            alt=""
            unoptimized
            className="dark:invert w-7 h-7"
          />
        </Link>
        <nav className="flex items-center">
          <ul className="flex">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? 'text-[color:var(--fg)]'
                        : 'text-[color:var(--muted)] hover:text-[color:var(--fg)]'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="ml-1 -mr-2 inline-flex items-center justify-center w-10 h-10 rounded-full text-[color:var(--muted)] hover:text-[color:var(--fg)] hover:bg-[color:var(--hover-bg)] transition-colors duration-200"
          >
            {mounted ? isDark ? <SunIcon /> : <MoonIcon /> : <span className="w-[18px] h-[18px]" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
