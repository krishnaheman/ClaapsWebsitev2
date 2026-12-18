/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { contactHref, demoHref, primaryNav, site } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-block rounded bg-white px-3 py-1.5">
              <img
                src="/brand/claaps-logo.png"
                alt="CLAAPS"
                width={120}
                height={32}
                className="h-7 w-auto"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-100/80">
              {site.company} designs, builds, and supports practical AI systems for business
              operations—with clear sources behind every answer and people in charge of key
              decisions.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-navy-100/60 uppercase">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-navy-100/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-navy-100/60 uppercase">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={demoHref} className="text-navy-100/85 transition-colors hover:text-white">
                  Request a Demo
                </Link>
              </li>
              <li>
                <Link
                  href={contactHref}
                  className="text-navy-100/85 transition-colors hover:text-white"
                >
                  Ask a Question
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-navy-100/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.company}. All rights reserved.</p>
          <p>Practical AI built for real business impact.</p>
        </div>
      </div>
    </footer>
  );
}
