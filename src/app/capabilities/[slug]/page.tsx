import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SolutionPhoto } from '@/components/SolutionPhoto';
import { capabilities } from '@/content/capabilities';
import { publicSolutions } from '@/content/registry';

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cap = capabilities.find((c) => c.id === slug);
  if (!cap) return {};
  return { title: cap.name, description: cap.outcome };
}

export default async function CapabilityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cap = capabilities.find((c) => c.id === slug);
  if (!cap) notFound();

  const related = publicSolutions.filter((s) => s.categories.includes(cap.id));

  return (
    <>
      <section className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-navy-100/70 uppercase">
              <Link href="/capabilities/" className="hover:underline">
                Capabilities
              </Link>
            </p>
            <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{cap.name}</h1>
            <p className="mt-4 text-lg text-navy-100/85">{cap.outcome}</p>
            <div className="mt-8">
              <Link
                href="/contact/?intent=demo"
                className="rounded-md bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Request a Demo
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15">
              <SolutionPhoto id={cap.image} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-5 py-14 sm:px-8 lg:py-20">
        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-7">
            <h2 className="text-xl font-bold text-navy-950">What it does</h2>
            <p className="mt-3 text-base leading-relaxed text-ink">{cap.summary}</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-7">
            <h2 className="text-xl font-bold text-navy-950">How we build it</h2>
            <p className="mt-3 text-base leading-relaxed text-ink">{cap.howWeBuild}</p>
          </div>
        </section>

        {related.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-navy-950">Related AI Solutions</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((sol) => (
                <Link
                  key={sol.slug}
                  href={`/ai-solutions/${sol.slug}/`}
                  className="rounded-lg border border-line bg-paper p-6 transition-colors hover:border-navy-900"
                >
                  <h3 className="text-lg font-bold text-navy-950">{sol.name}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{sol.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
