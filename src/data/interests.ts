import { InterestArea } from '../types';

/**
 * =====================================================================
 * EDITABLE AREAS OF INTEREST (5 Interactive Cards)
 * Update topics or linked project IDs anytime.
 * Project IDs must match `id` fields in `src/data/projects.ts`.
 * =====================================================================
 */
export const interestAreas: InterestArea[] = [
  {
    id: 'brand-management',
    number: '01',
    title: 'Brand Management',
    summary:
      'Studying how brands build distinct meaning, earn consumer trust, and defend territory in crowded categories.',
    topics: [
      'Brand Positioning',
      'Consumer Behaviour',
      'Competitor Analysis',
      'Brand Strategy',
    ],
    relatedProjectIds: ['boat-beyond-the-bass'],
  },
  {
    id: 'product-marketing',
    number: '02',
    title: 'Product Marketing',
    summary:
      'Bridging what a product builds with what customers care about—through sharper positioning, insights, and clear value propositions.',
    topics: [
      'Product Positioning',
      'Go-to-Market Strategy',
      'Customer Insights',
      'Value Proposition',
    ],
    relatedProjectIds: ['boat-beyond-the-bass', 'zomato-repeat-orders'],
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    summary:
      'Turning strategic audits into practical digital touchpoints, structured content calendars, and customer-first research loops.',
    topics: [
      'Content Strategy',
      'Digital Campaign Planning',
      'Marketing Research',
      'Growth Marketing',
    ],
    relatedProjectIds: ['boat-beyond-the-bass'],
    relatedNote: 'Exposure through marketing audits, content calendars & brand projects.',
  },
  {
    id: 'product-management',
    number: '04',
    title: 'Product Management',
    summary:
      'Framing real user friction before jumping to features—combining engineering literacy with empathetic customer experience design.',
    topics: [
      'Product Thinking',
      'User Needs',
      'Business Analysis',
      'Customer Experience',
    ],
    relatedProjectIds: ['freshkart-chatbot'],
  },
  {
    id: 'business-analytics',
    number: '05',
    title: 'Business Analytics',
    summary:
      'Using structured market research and disciplined inquiry to separate assumptions from grounded patterns that guide decisions.',
    topics: [
      'Market Research',
      'Consumer Insights',
      'Analytical Thinking',
      'Data-Driven Decisions',
    ],
    relatedProjectIds: ['zomato-repeat-orders'],
  },
];
