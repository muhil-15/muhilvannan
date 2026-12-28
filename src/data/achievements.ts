import { AchievementItem } from '../types';

/**
 * =====================================================================
 * EDITABLE ACHIEVEMENTS & RECOGNITION
 * To attach a real certificate image:
 * 1. Save it in `public/images/certificates/`
 * 2. Set `certificateImage: '/images/certificates/your-file.jpg'`
 * =====================================================================
 */
export const achievements: AchievementItem[] = [
  {
    id: 'best-outgoing-student-2026',
    year: '2026',
    title: 'Best Outgoing Student of 2026',
    issuer: 'ECE Department, Sathyabama Institute of Science and Technology',
    detail:
      'Recognised by the Department of Electronics and Communication Engineering for overall academic standing, leadership, and institutional contribution.',
    highlightTag: 'Top Departmental Honour',
    certificateNote: 'Certificate photo slot — add in public/images/certificates/',
  },
  {
    id: 'star-of-excellence-2026',
    year: '2026',
    title: 'Star of Excellence 2026',
    issuer: 'Sathyabama Institute of Science and Technology',
    detail:
      'Awarded for combined academic and extracurricular excellence across the undergraduate journey.',
    highlightTag: 'Academic & Extracurricular',
    certificateNote: 'Certificate photo slot — add in public/images/certificates/',
  },
  {
    id: 'ieee-research-author',
    year: '2026',
    title: 'IEEE Research Paper Author — FinGuard Pro',
    issuer: 'IEEE Conference (Accepted Paper)',
    detail:
      'Paper titled “FinGuard Pro: Explainable AI for Financial Fraud Detection and Anti-Financial Crime Compliance.”',
    highlightTag: 'Published / Accepted Research',
    certificateNote: 'Acceptance certificate / DOI slot — update anytime.',
  },
  {
    id: 'vice-captain-leviathans',
    year: '2026–2027',
    title: 'Vice Captain — House Leviathans',
    issuer: 'ISSM Business School, Chennai',
    detail:
      'Selected to represent and coordinate House Leviathans across student initiatives and academic-year house activities.',
    highlightTag: 'B-School Leadership',
  },
  {
    id: 'best-speaker-pattimandram',
    year: 'Recognition',
    title: 'Best Speaker — Dr. G.R. Pattimandram',
    issuer: 'Dr. G.R. Pattimandram',
    detail:
      'Awarded Best Speaker for persuasive structure, articulation, and stage presence in debate.',
    highlightTag: 'Oratory & Debate',
    certificateNote: 'Certificate photo slot — add in public/images/certificates/',
  },
  {
    id: 'sathyabama-culturals-host-2025',
    year: '2025',
    title: 'Host — Sathyabama Culturals 2025',
    issuer: 'Sathyabama Institute of Science and Technology',
    detail:
      'Anchored a large-scale campus cultural event attended by approximately 5,000 students.',
    highlightTag: 'Stage & Audience (~5,000)',
  },
  {
    id: 'sathyabama-mun-head-2025',
    year: '2025',
    title: 'Head of Organizers — Sathyabama MUN 2025',
    issuer: 'Sathyabama Model United Nations',
    detail:
      'Led a 65+ member organizing team across logistics and hospitality for approximately 350 delegates.',
    highlightTag: 'Operations (65+ Team)',
  },
];

/**
 * Companion editorial photographs displayed in the Achievements section.
 * Note: Captions stay strictly factual (no invented titles or roles).
 */
export const recognitionPhotos = [
  {
    src: '/images/events/muhil-stage-summit.jpg',
    alt: 'Muhil Vannan J S speaking at a podium during the Behindwoods Business Summit',
    caption: 'Behindwoods Business Summit — Stage presence & communication',
  },
  {
    src: '/images/events/muhil-auditorium.jpg',
    alt: 'Muhil Vannan J S seated in formal attire during an academic forum',
    caption: 'Engaged in discourse — formal symposiums & student forums',
  },
];
