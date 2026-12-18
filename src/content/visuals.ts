import { VISUAL_WIDTHS, type VisualAsset, type VisualId } from '@/types/visual';

/**
 * Every raster visual on the site, with what it shows. The image register in
 * docs/redesign/IMAGE-REGISTER.md records origin, licence status and use.
 */
export const visuals: Record<VisualId, VisualAsset> = {
  'capability-voice-ai': {
    width: 1600,
    height: 900,
    origin: 'supplied-concept',
    source: '01-voice-ai.png',
    alt: 'Illustrative concept: a desktop monitor showing a support call transcript. The caller says “I was charged twice”; the result panel reads “Duplicate charge” and “Routed to Billing”.',
  },
  'capability-chatbots': {
    width: 1600,
    height: 900,
    origin: 'supplied-concept',
    source: '02-chatbots.png',
    alt: 'Illustrative concept: a chat with an AI assistant on a phone. The customer asks “Where is my order?” and the assistant replies “Your delivery is scheduled for Thursday.”',
  },
  'capability-generative-ai': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: a twelve-page supplier agreement summarised in three points, each citing the page it came from, marked as a draft for a person to review before use.',
  },
  'capability-knowledge-search': {
    width: 1600,
    height: 900,
    origin: 'supplied-concept',
    source: '04-knowledge-search.png',
    focus: '40% 50%',
    alt: 'Illustrative concept: a tablet answer reading “Yes. Unopened items qualify within 14 days.”, citing Returns handbook §2, beside the printed handbook with “within 14 days” highlighted in §2.',
  },
  'capability-automation': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: a work queue of four requests. Three moved on automatically to the next step; one waits for a person in procurement to decide.',
  },
  'capability-predictive-analytics': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: orders so far this week at four sites, each against the range the forecast expected. Three are within range; one is above it and flagged for a planner to check.',
  },
  'capability-custom-ai': {
    width: 1600,
    height: 900,
    origin: 'supplied-concept',
    source: '07-custom-ai-engineering.png',
    focus: '60% 50%',
    alt: 'Illustrative concept: a laptop on a warehouse workbench, connected to a small edge computer, showing an integration test with “API connected” and “Validation passed”.',
  },
  'solution-policy-answer': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: the question “Can I return an unopened item ten days after delivery?” answered “Yes. Unopened items qualify within 14 days of delivery.”, citing Returns §2, which is highlighted in the handbook.',
  },
  'solution-call-routing': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: three calls and where each went. A duplicate charge went to the Billing team automatically; an unclear reason and a bereavement were passed to people.',
  },
  'solution-approval-routing': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: a request for an annual design-tool subscription above the line manager’s limit, routed to the line manager and then finance. It is routed for approval, not approved.',
  },
  'solution-document-intake': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: an invoice beside three extracted fields. Supplier and invoice date are confirmed; the purchase order number is marked for a person to review.',
  },
  'solution-candidate-criteria': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: one application checked against four role criteria. Three are met, each with a quoted line from the application; one is a gap for the recruiter to judge.',
  },
  'solution-demand-forecast': {
    width: 1600,
    height: 1000,
    origin: 'rendered-example',
    alt: 'Example screen: weekly orders for one site. The recorded history continues as a forecast line inside a shaded band of likely values.',
  },
};

export function visualPath(id: VisualId, width: number): string {
  return `/images/visuals/${id}-${width}.webp`;
}

export function visualSrcSet(id: VisualId): string {
  return VISUAL_WIDTHS.map((width) => `${visualPath(id, width)} ${width}w`).join(', ');
}

/** A short visible note on what kind of image this is. */
export function visualNote(id: VisualId): string {
  return visuals[id].origin === 'supplied-concept'
    ? 'Illustrative concept image, not a client system'
    : 'Illustrative example screen with fictional data, not a client system';
}
