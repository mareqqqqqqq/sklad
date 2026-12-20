import { useEffect } from 'react';
import { Link, NavLink, Outlet, useMatches } from 'react-router';
import { cn } from '@/lib/utils';
import { sections } from './navigation';

const APP_NAME = 'СКЛАД·70';

function hasTitle(handle: unknown): handle is { title: string } {
  return typeof handle === 'object' && handle !== null && 'title' in handle && typeof handle.title === 'string';
}

function BrandMark() {
  return (
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none" className="text-accent">
      <rect x="1" y="1" width="32" height="32" rx="8" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11h18M8 17h18M8 23h18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function AppLayout() {
  const matches = useMatches();
  const title = [...matches].reverse().map((m) => m.handle).find(hasTitle)?.title;

  useEffect(() => {
    document.title = title ? `${title} — ${APP_NAME}` : APP_NAME;
  }, [title]);

  return (
    <div className="flex min-h-dvh flex-col gap-3 bg-frame p-3">
      <header className="flex flex-wrap items-center gap-x-10 gap-y-4 py-2.5 pl-5 pr-4">
        <Link to="/" className="flex items-center gap-3 text-white no-underline hover:text-white focus-visible:outline-accent">
          <BrandMark />
          <span className="font-display text-[17px] font-semibold tracking-[0.02em]">{APP_NAME}</span>
        </Link>
        <nav aria-label="Разделы" className="flex flex-wrap gap-0.5 rounded-3xl border border-frame-line bg-frame-raised p-1">
          {sections.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'inline-flex h-9 items-center rounded-full px-4 text-[14px] no-underline focus-visible:outline-accent',
                  isActive ? 'bg-paper font-semibold text-ink hover:text-ink' : 'text-frame-text hover:text-white',
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="flex min-w-0 flex-1 flex-col gap-5 rounded-canvas bg-canvas p-7">
        <Outlet />
      </main>
    </div>
  );
}
