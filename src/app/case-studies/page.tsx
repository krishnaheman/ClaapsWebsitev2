import type { Metadata } from 'next';
import Link from 'next/link';
import { approvedCaseStudies } from '@/content/case-studies';

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Client work published only with written approval.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
            Our Work
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Client work, published only with approval
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            We publish a case study only when the client has approved its content and measured
            results in writing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        {approvedCaseStudies.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {approvedCaseStudies.map((study) => (
              <article
                key={study.slug}
                id={study.slug}
                className="rounded-lg border border-line bg-surface p-7"
              >
                <p className="text-xs font-semibold text-red-600 uppercase">{study.client}</p>
                <h2 className="mt-2 text-2xl font-bold text-navy-950">{study.title}</h2>
                <p className="mt-3 text-sm text-ink-muted">{study.problem}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-line bg-paper p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-navy-950">No case studies published yet</h2>
            <p className="mt-3 max-w-2xl text-base text-ink-muted">
              Every project report covers the problem, our approach, and the measured result
              approved by the client. Until a client approves publication, we do not invent or
              estimate results.
            </p>
            <Link
              href="/ai-solutions/"
              className="mt-6 inline-block rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Explore Illustrative Solutions →
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
