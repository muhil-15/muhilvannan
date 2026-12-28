import { LeadershipItem } from '../types';

/**
 * =====================================================================
 * EDITABLE LEADERSHIP & EXPERIENCE TIMELINE
 * Add new ISSM roles, internships, or campus leadership entries here.
 * Ordered newest/prominent first or chronologically — your choice.
 * =====================================================================
 */
export const leadershipTimeline: LeadershipItem[] = [
  {
    id: 'issm-house-leviathans',
    period: '2026–2027',
    organization: 'ISSM Business School',
    role: 'Vice Captain — House Leviathans',
    locationOrContext: 'Chennai · Academic Year 2026–2027',
    summary:
      'Contributing to student leadership, peer coordination, and house initiatives at ISSM Business School.',
    highlights: [
      'Representing House Leviathans across student-led activities and inter-house engagements.',
      'Supporting collaborative planning, team energy, and accountable execution.',
    ],
  },
  {
    id: 'sathyabama-mun-2025',
    period: '2025',
    organization: 'Sathyabama MUN 2025',
    role: 'Head of Organizers — Logistics & Hospitality',
    locationOrContext: 'Sathyabama Institute of Science and Technology',
    summary:
      'Led a combined 65+ member team and coordinated end-to-end operations for approximately 350 delegates.',
    highlights: [
      'Directed logistics, hospitality readiness, scheduling, and on-ground coordination across committees.',
      'Aligned a 65+ member student team under live event timelines to deliver a smooth experience for ~350 delegates.',
    ],
    image: '/images/events/sathyabama-mun-2025.jpg',
    imageAlt: 'Muhil Vannan J S standing in front of the Sathyabama Model United Nations 2025 backdrop',
    imageCaption: 'Sathyabama Model United Nations 2025 — Head of Organizers',
  },
  {
    id: 'sathyabama-culturals-2025',
    period: '2025',
    organization: 'Sathyabama Culturals 2025',
    role: 'Event Host',
    locationOrContext: 'Campus-wide Cultural Event · ~5,000 Students',
    summary:
      'Hosted a large-scale cultural event attended by approximately 5,000 students, maintaining pace, clarity, and audience engagement.',
    highlights: [
      'Anchored live stage transitions, speaker cues, and energetic crowd engagement in front of ~5,000 attendees.',
      'Worked alongside stage production and organizing teams to keep programme timing steady.',
    ],
  },
  {
    id: 'philosophy-club',
    period: '2023–2025',
    organization: 'Philosophy Club',
    role: 'Management Head',
    locationOrContext: 'Sathyabama Institute of Science and Technology',
    summary:
      'Organised debates, discussions, and academic activities over two consecutive years.',
    highlights: [
      'Planned and hosted structured debates, reflective discussions, and student academic forums.',
      'Built strong habits in framing arguments, encouraging diverse viewpoints, and keeping groups engaged.',
    ],
  },
  {
    id: 'music-club',
    period: 'Campus Role',
    organization: 'Music Club',
    role: 'Cluster Coordinator',
    locationOrContext: 'Sathyabama Institute of Science and Technology',
    summary:
      'Contributed to cluster coordination, collaborative planning, and student engagement across club activities.',
    highlights: [
      'Supported coordination between student performers and campus event schedules.',
      'Encouraged inclusive participation and team camaraderie around live music.',
    ],
  },
];
