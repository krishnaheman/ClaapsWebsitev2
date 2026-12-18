import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SolutionPhoto } from '@/components/SolutionPhoto';
import { capabilityLabel } from '@/content/capabilities';
import { publicSolutions } from '@/content/registry';

export function generateStaticParams() {
  return publicSolutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = publicSolutions.find((s) => s.slug === slug);
  if (!solution) return {};
  return { title: solution.name, description: solution.summary };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = publicSolutions.find((s) => s.slug === slug);
  if (!solution) notFound();

  const demoHref = `/contact/?intent=demo&solution=${solution.slug}`;

  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
              <Link href="/ai-solutions/" className="hover:underline">
                AI Solutions
              </Link>{' '}
              / {solution.kind === 'example' ? 'Illustrative example' : solution.kind}
            </p>
            <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{solution.name}</h1>
            <p className="mt-4 text-lg text-navy-100/85">{solution.summary}</p>
            <p className="mt-4 text-sm text-navy-100/80">
              <strong className="text-white">For: </strong>
              {solution.audience}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {solution.categories.map((id) => (
                <span
                  key={id}
                  className="rounded bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                >
                  {capabilityLabel(id)}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={demoHref}
                className="rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Request a Demo
              </Link>
              <Link
                href="/ai-solutions/"
                className="rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                All Solutions
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15">
              <SolutionPhoto id={solution.visual.image} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 sm:px-8 lg:py-20">
        {/* Problem and solution first */}
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              The problem
            </p>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-ink">
              {solution.problemDetail.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-navy-100 bg-surface p-7 shadow-sm">
            <p className="text-xs font-semibold tracking-wider text-navy-900 uppercase">
              What the solution does
            </p>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-ink">
              {solution.solution.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section>
          <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">How it works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solution.workflow.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-line bg-paper p-5">
                <p className="text-xs font-bold text-red-600">Step {i + 1}</p>
                <h3 className="mt-2 text-base font-bold text-navy-950">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Key capabilities */}
        <section>
          <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">Key capabilities</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solution.features.map((f) => (
              <div key={f.title} className="rounded-lg border border-line bg-surface p-5">
                <h3 className="text-base font-bold text-navy-950">{f.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{f.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safeguards and limits */}
        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-red-100 bg-red-50 p-6">
            <h2 className="text-lg font-bold text-navy-950">When a person takes over</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              {solution.handover.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-red-600">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h2 className="text-lg font-bold text-navy-950">Limits and boundaries</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              {solution.limits.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-navy-900">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
