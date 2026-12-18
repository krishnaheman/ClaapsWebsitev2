import type { Metadata } from 'next';
import { SolutionsCatalogue } from '@/components/SolutionsCatalogue';
import { capabilityLabel } from '@/content/capabilities';
import { getSolutionSummaries, publicSolutions } from '@/content/registry';
import { usedCategories } from '@/lib/catalogue';

export const metadata: Metadata = {
  title: 'AI Solutions',
  description: 'Explore CLAAPS AI solutions by capability.',
};

export default function AiSolutionsPage() {
  const solutions = getSolutionSummaries();
  const categories = usedCategories(publicSolutions).map((id) => ({
    id,
    label: capabilityLabel(id),
  }));

  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
            AI Solutions
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Practical AI solutions for business teams
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-100/85">
            Filter by capability to see the problem each solution addresses, how it works, and
            where people stay in charge.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:py-16">
        <SolutionsCatalogue solutions={solutions} categories={categories} />
      </section>
    </>
  );
}
