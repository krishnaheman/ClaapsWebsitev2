import type { Metadata } from 'next';
import Link from 'next/link';
import { SolutionPhoto } from '@/components/SolutionPhoto';
import { capabilities } from '@/content/capabilities';

export const metadata: Metadata = {
  title: 'Capabilities',
  description: 'Core AI engineering capabilities at CLAAPS.',
};

export default function CapabilitiesPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
            Capabilities
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Core AI capabilities we engineer
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            Each capability is built around your existing systems, with clear evaluation and
            human oversight.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <article
              key={cap.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-shadow hover:shadow-lg"
            >
              <SolutionPhoto id={cap.image} />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-navy-950">{cap.name}</h2>
                <p className="mt-2 text-sm text-ink-muted">{cap.outcome}</p>
                <Link
                  href={`/capabilities/${cap.id}/`}
                  className="mt-auto pt-5 text-sm font-semibold text-navy-900 group-hover:underline"
                >
                  Explore capability →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
