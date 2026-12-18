import type { Metadata } from 'next';
import Link from 'next/link';
import { teams } from '@/content/teams';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Teams and business functions CLAAPS supports.',
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
            Industries & Teams
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Where our AI systems fit best
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            We focus on operational teams handling high volumes of questions, calls, documents,
            and planning decisions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {teams.map((team) => (
            <div key={team.id} className="rounded-lg border border-line bg-surface p-6">
              <h2 className="text-xl font-bold text-navy-950">{team.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{team.need}</p>
              <Link
                href="/ai-solutions/"
                className="mt-5 inline-block text-sm font-semibold text-navy-900 hover:underline"
              >
                Explore solutions →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
