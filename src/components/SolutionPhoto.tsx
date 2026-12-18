/* eslint-disable @next/next/no-img-element */
import { visuals } from '@/content/visuals';
import type { VisualId } from '@/types/visual';
import { DemandForecastChart } from './DemandForecastChart';

const photoMap: Partial<Record<VisualId, string>> = {
  'capability-voice-ai': '/images/photos/voice-support.jpg',
  'capability-chatbots': '/images/photos/customer-chat.jpg',
  'capability-generative-ai': '/images/photos/document-review.jpg',
  'capability-knowledge-search': '/images/photos/knowledge-search.jpg',
  'capability-automation': '/images/photos/workflow-operations.jpg',
  'capability-custom-ai': '/images/photos/engineering-team.jpg',
  'solution-policy-answer': '/images/photos/policy-desk.jpg',
  'solution-call-routing': '/images/photos/call-centre.jpg',
  'solution-approval-routing': '/images/photos/approval-meeting.jpg',
  'solution-document-intake': '/images/photos/invoice-intake.jpg',
  'solution-candidate-criteria': '/images/photos/candidate-review.jpg',
};

export function SolutionPhoto({
  id,
  className = '',
}: {
  id: VisualId;
  className?: string;
}) {
  if (id === 'solution-demand-forecast' || id === 'capability-predictive-analytics') {
    return (
      <div className={`aspect-16/10 w-full overflow-hidden bg-surface ${className}`}>
        <DemandForecastChart />
      </div>
    );
  }

  const src = photoMap[id] ?? '/images/photos/workflow-operations.jpg';
  const alt = visuals[id]?.alt ?? 'CLAAPS AI business operations';

  return (
    <div className={`aspect-16/10 w-full overflow-hidden bg-mist ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    </div>
  );
}
