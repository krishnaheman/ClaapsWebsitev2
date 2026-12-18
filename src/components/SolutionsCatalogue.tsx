'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SolutionPhoto } from '@/components/SolutionPhoto';
import { capabilityLabel } from '@/content/capabilities';
import type { CapabilityId, SolutionSummary } from '@/types/solution';

interface CategoryOption {
  id: CapabilityId;
  label: string;
}

export function SolutionsCatalogue({
  solutions,
  categories,
}: {
  solutions: SolutionSummary[];
  categories: CategoryOption[];
}) {
  const [selected, setSelected] = useState<CapabilityId | null>(null);

  const visible = selected
    ? solutions.filter((s) => s.categories.includes(selected))
    : solutions;

  return (
    <div>
      <div className="rounded-lg border border-line bg-paper p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
          Filter by capability
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-pressed={selected === null}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              selected === null
                ? 'bg-navy-900 text-white'
                : 'border border-line-strong bg-surface text-ink hover:bg-mist'
            }`}
          >
            All ({solutions.length})
          </button>
          {categories.map((cat) => {
            const active = selected === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelected(active ? null : cat.id)}
                aria-pressed={active}
                className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'border border-line-strong bg-surface text-ink hover:bg-mist'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" className="mt-6 text-sm text-ink-muted">
        Showing <span className="font-semibold text-navy-900">{visible.length}</span>{' '}
        {visible.length === 1 ? 'solution' : 'solutions'}
        {selected ? ` in ${capabilityLabel(selected)}` : ''}
      </p>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {visible.map((sol) => (
          <article
            key={sol.slug}
            className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-shadow hover:shadow-xl"
          >
            <SolutionPhoto id={sol.visual.image} />
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-red-600 uppercase">
                  {sol.kind === 'example' ? 'Illustrative example' : sol.kind}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {sol.categories.map((id) => (
                    <span
                      key={id}
                      className="rounded bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-900"
                    >
                      {capabilityLabel(id)}
                    </span>
                  ))}
                </div>
              </div>

              <h2 className="mt-3 text-2xl font-bold text-navy-950">{sol.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sol.summary}</p>
              <p className="mt-4 border-l-2 border-red-600 pl-3 text-sm text-ink">
                <span className="font-semibold text-navy-900">Problem: </span>
                {sol.problem}
              </p>

              <div className="mt-auto pt-6">
                <Link
                  href={`/ai-solutions/${sol.slug}/`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 group-hover:underline"
                >
                  Explore solution →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
