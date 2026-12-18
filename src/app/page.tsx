/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { SolutionPhoto } from '@/components/SolutionPhoto';
import { capabilities } from '@/content/capabilities';
import { deliveryStages } from '@/content/delivery';
import { getSolutionSummaries } from '@/content/registry';
import { contactHref, demoHref } from '@/content/site';

export default function HomePage() {
  const solutions = getSolutionSummaries();

  return (
    <>
      {/* Full-width dark-navy editorial hero */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-navy-100/80 uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-red-600" />
              CLAAPS AI · Enterprise AI Systems
            </p>
            <h1 className="mt-5 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              Practical AI built for real business impact.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100/85">
              We design, build, and integrate AI that does real work inside your operations—answering
              from approved documents, routing calls and requests, reviewing paperwork, and
              forecasting demand.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/ai-solutions/"
                className="inline-flex items-center rounded-md bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
              >
                Explore AI Solutions →
              </Link>
              <Link
                href={demoHref}
                className="inline-flex items-center rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Request a Demo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15 shadow-2xl">
              <img
                src="/images/photos/engineering-team.jpg"
                alt="Enterprise software and AI engineering team collaborating"
                className="aspect-16/10 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operating principles strip */}
      <section className="border-b border-line bg-paper py-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 sm:px-8 md:grid-cols-3">
          <div>
            <p className="text-sm font-bold text-navy-900">Grounded in your material</p>
            <p className="mt-1 text-sm text-ink-muted">
              Answers cite the exact approved policy or document they came from.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-navy-900">People stay in charge</p>
            <p className="mt-1 text-sm text-ink-muted">
              Clear handover rules define when a person reviews or takes over.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-navy-900">Built for daily operations</p>
            <p className="mt-1 text-sm text-ink-muted">
              Integrated with your existing systems, not left as a standalone demo.
            </p>
          </div>
        </div>
      </section>

      {/* Featured AI Solutions */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-red-600 uppercase">
              AI Solutions
            </p>
            <h2 className="mt-2 text-3xl font-bold text-navy-950 sm:text-4xl">
              Where teams put AI to work
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((sol) => (
              <article
                key={sol.slug}
                className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-shadow hover:shadow-lg"
              >
                <SolutionPhoto id={sol.visual.image} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-red-600 uppercase">
                    {sol.kind === 'example' ? 'Illustrative example' : sol.kind}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-950">{sol.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sol.summary}</p>
                  <Link
                    href={`/ai-solutions/${sol.slug}/`}
                    className="mt-auto pt-5 text-sm font-semibold text-navy-900 group-hover:underline"
                  >
                    Explore solution →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities contrast band */}
      <section className="bg-navy-900 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Seven core areas we engineer
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap) => (
              <Link
                key={cap.id}
                href={`/capabilities/${cap.id}/`}
                className="rounded-lg border border-white/15 bg-white/5 p-5 transition-colors hover:bg-white/10"
              >
                <h3 className="text-base font-bold">{cap.name}</h3>
                <p className="mt-2 text-sm text-navy-100/80">{cap.outcome}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Approach */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-red-600 uppercase">Approach</p>
          <h2 className="mt-2 text-3xl font-bold text-navy-950 sm:text-4xl">
            How we take a system from idea to daily use
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryStages.map((step, i) => (
              <li key={step.id} className="border-t-2 border-navy-900 pt-4">
                <p className="text-xs font-bold text-red-600">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-navy-950">{step.name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{step.purpose}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-line bg-paper py-16">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">
              See how AI fits your own process
            </h2>
            <p className="mt-2 max-w-xl text-base text-ink-muted">
              Tell us about the task, the documents or calls involved, and where your team wants
              people to stay in control.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={demoHref}
              className="rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Request a Demo
            </Link>
            <Link
              href={contactHref}
              className="rounded-md border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-mist"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
