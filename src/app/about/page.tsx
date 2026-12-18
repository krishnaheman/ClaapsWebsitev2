import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/content/site';
import { technologyGroups } from '@/content/technology';

export const metadata: Metadata = {
  title: 'About CLAAPS',
  description: 'About CLAAPS Technology & Services and how we build practical AI.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">About</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">About CLAAPS</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            {site.company} builds practical AI systems for daily operations—with clear sources
            behind every answer and people in charge of key decisions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-ink">
          <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">What we do</h2>
          <p>
            CLAAPS is a technology company focused on practical artificial intelligence. We design,
            build, and support AI systems that take on specific operational tasks: answering
            questions from approved documents, routing calls and requests, reviewing paperwork, and
            forecasting demand.
          </p>
          <p>
            Every system we build is meant for daily use, not a standalone demonstration. That
            means testing on your own material, showing where answers come from, and agreeing in
            advance when a person takes over.
          </p>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">
            The technology behind the work
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            We choose specific products for each project based on your requirements and existing
            systems.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {technologyGroups.map((group) => (
              <div key={group.name} className="rounded-lg border border-line bg-paper p-6">
                <h3 className="text-lg font-bold text-navy-950">{group.name}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded bg-surface px-2.5 py-1 text-xs font-medium text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/contact/?intent=demo"
            className="inline-block rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Talk to Our Team →
          </Link>
        </div>
      </section>
    </>
  );
}
