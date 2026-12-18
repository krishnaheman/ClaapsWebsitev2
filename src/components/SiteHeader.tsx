'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { contactHref, demoHref, primaryNav } from '@/content/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="CLAAPS AI Home">
          <img
            src="/brand/claaps-logo.png"
            alt="CLAAPS"
            width={132}
            height={36}
            className="h-9 w-auto"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-navy-900 underline decoration-red-600 decoration-2 underline-offset-8'
                    : 'text-ink-muted hover:text-navy-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={contactHref}
            className="px-3.5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:text-navy-700"
          >
            Contact
          </Link>
          <Link
            href={demoHref}
            className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Request a Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy-900 lg:hidden"
        >
          <span className="text-lg font-semibold">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-surface px-5 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {primaryNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-base font-medium ${
                    active ? 'bg-navy-50 text-navy-900' : 'text-ink hover:bg-paper'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
              <Link
                href={contactHref}
                onClick={() => setMobileOpen(false)}
                className="rounded-md border border-line px-4 py-2.5 text-center text-sm font-semibold text-navy-900"
              >
                Contact
              </Link>
              <Link
                href={demoHref}
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-navy-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Request a Demo
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
