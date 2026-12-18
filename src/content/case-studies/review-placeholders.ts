import type { ReviewPlaceholder } from '@/types/case-study';

/**
 * Proposed case studies awaiting the clients' written approval. Working names
 * only: no client details, outcomes, quotes, logos or images belong here.
 *
 * This module is reached only through the `@review-placeholders` alias when a
 * build sets CLAAPS_REVIEW_PLACEHOLDERS=show (npm run build:review). The normal
 * build resolves the alias to no-review-placeholders.ts, so these names are not
 * part of it at all.
 */
export const reviewPlaceholders: ReviewPlaceholder[] = [
  { id: 'rmc', name: 'RMC', status: 'Proposed case study. Client approval pending.' },
  {
    id: 'vidyavision',
    name: 'VidyaVision',
    status: 'Proposed case study. Client approval pending.',
  },
];
