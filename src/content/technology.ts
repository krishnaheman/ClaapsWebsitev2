/**
 * Technology categories, not vendors. Listing a category implies no
 * partnership; specific products are chosen per project.
 */

export interface TechnologyGroup {
  name: string;
  items: string[];
}

export const technologyGroups: TechnologyGroup[] = [
  {
    name: 'Language models',
    items: [
      'Hosted AI language models',
      'Private, self-hosted AI models',
      'Meaning-based document search',
    ],
  },
  {
    name: 'Search and retrieval',
    items: [
      'Reading documents and scanned text',
      'Keyword and meaning-based search',
      'Citation and answer checks',
    ],
  },
  {
    name: 'Voice',
    items: ['Speech-to-text', 'Text-to-speech', 'Phone system integration'],
  },
  {
    name: 'Automation',
    items: ['Automated step-by-step workflows', 'System connections and triggers', 'Business rules engines'],
  },
  {
    name: 'Data and prediction',
    items: ['Data pipelines', 'Demand and trend forecasting', 'Pattern and prediction models'],
  },
  {
    name: 'Operations',
    items: ['Accuracy and quality testing', 'Monitoring and audit logs', 'Cloud or on-premises deployment'],
  },
];
