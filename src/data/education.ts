import { EducationItem } from '../types';

/**
 * =====================================================================
 * EDITABLE EDUCATION DOSSIER
 * Note on ISSM Chennai university affiliation:
 * ISSM Business School offers a PGPM alongside university MBA pathways
 * (including Alagappa University / MUST international track depending on
 * programme enrollment). Please confirm your exact awarding university
 * from your admission/enrollment letter before filling `awardingUniversity`.
 * =====================================================================
 */
export const educationList: EducationItem[] = [
  {
    id: 'issm-mba-2028',
    period: '2026–2028',
    degree: 'MBA / PGPM Candidate',
    institution: 'ISSM Chennai',
    location: 'Chennai, Tamil Nadu, India',
    status: 'Currently Pursuing',
    awardingUniversity: null,
    affiliationNote:
      'Additional awarding university affiliation (if applicable to your enrolled track) can be added here once confirmed.',
    highlights: [
      'Vice Captain, House Leviathans (Academic Year 2026–2027).',
      'Actively exploring marketing strategy, product thinking, consumer research, and applied business analytics.',
    ],
    courseworkOrFocus: [
      'Brand Management',
      'Product Marketing',
      'Digital Marketing',
      'Product Management',
      'Business Analytics',
      'Strategy & Consulting',
    ],
  },
  {
    id: 'sathyabama-ece-2026',
    period: '2022–2026',
    degree: 'B.E. Electronics & Communication Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu, India',
    status: 'Graduated (2026)',
    awardingUniversity: null,
    highlights: [
      'Best Outgoing Student of 2026 — ECE Department.',
      'Star of Excellence 2026 — Academic & extracurricular recognition.',
      'Accepted IEEE Conference Paper — FinGuard Pro (Explainable AI for financial fraud detection & compliance).',
      'Team Lead — AquaGrow: Automated Smart Irrigation for Greenhouses.',
      'Head of Organizers — Sathyabama MUN 2025; Event Host — Sathyabama Culturals 2025.',
    ],
    courseworkOrFocus: [
      'Electronics & Systems',
      'Analytical Problem Solving',
      'Research & Technical Writing',
      'Explainable AI Applications',
      'Team Leadership',
    ],
  },
];
