import type { Metadata } from 'next';
import Link from 'next/link';
import { deliveryStages } from '@/content/delivery';

export const metadata: Metadata = {
  title: 'Approach',
  description: 'How CLAAPS delivers practical AI systems from discovery to daily use.',
};

export default function ApproachPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
            Approach
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            How we deliver practical AI
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            A structured, transparent delivery process that tests on your own material and keeps
            people in charge of key decisions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        <ol className="grid gap-8 md:grid-cols-2">
          {deliveryStages.map((step, i) => (
            <li key={step.id} className="rounded-lg border border-line bg-paper p-7">
              <p className="text-xs font-bold text-red-600">Phase 0{i + 1}</p>
              <h2 className="mt-2 text-2xl font-bold text-navy-950">{step.name}</h2>
              <p className="mt-3 text-base text-ink-muted">{step.purpose}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <Link
            href="/contact/?intent=demo"
            className="inline-block rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Request a Demo →
          </Link>
        </div>
      </section>
    </>
  );
}
