export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  designation: string;
  eyebrow: string;
  heroHeadlinePrefix: string;
  heroHeadlineItalic1: string;
  heroHeadlineMid: string;
  heroHeadlineItalic2: string;
  heroSupport: string;
  brandStatement: string;
  location: string;
  email: string;
  linkedin: string;
  availabilityNote: string;
  heroImage: string;
  heroImageAlt: string;
  aboutImage: string;
  aboutImageAlt: string;
  aboutImageCaption: string;
  /**
   * When you upload your actual résumé PDF to `public/resume/Muhil_Vannan_Resume.pdf`,
   * set `resumeAvailable: true` and confirm `resumeUrl`.
   */
  resumeAvailable: boolean;
  resumeUrl: string;
  resumePlaceholderNote: string;
  credibilityIndicators: string[];
  aboutHeadline: string;
  aboutParagraphs: string[];
  snapshot: { label: string; value: string }[];
}

export interface InterestArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  topics: string[];
  /** Project IDs (from `projects.ts`) to link directly to the Case Study drawer */
  relatedProjectIds: string[];
  relatedNote?: string;
}

export type ProjectCategory =
  | 'All'
  | 'Strategy & Brand'
  | 'Research & Insights'
  | 'Product & AI'
  | 'Engineering';

export interface ProjectLink {
  label: string;
  /** Leave empty (`""`) until the real URL is ready — displays a clean pending badge instead of a dead link. */
  url: string;
  kind: 'notion' | 'github' | 'presentation' | 'paper' | 'live';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectCategory, 'All'>;
  projectType: string;
  role: string;
  coverImage: string;
  coverIsPlaceholder: boolean;
  coverCaption: string;
  summary: string;
  context: string;
  objectives: string[];
  contributions: string[];
  methodology: string[];
  deliverables: string[];
  highlights?: { label: string; detail: string }[];
  learnings: string[];
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  detail: string;
  highlightTag: string;
  /** Optional real certificate image path, e.g. "/images/certificates/best-outgoing.jpg" */
  certificateImage?: string;
  certificateNote?: string;
}

export interface LeadershipItem {
  id: string;
  period: string;
  organization: string;
  role: string;
  locationOrContext: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  /** Leave as `null` when issuer has not been supplied — renders an honest editable placeholder. */
  issuer: string | null;
  issuerMonogram: string;
  category: string;
  completionDate: string | null;
  credentialUrl: string | null;
  /** Optional path to a certificate image in `public/images/certificates/` */
  certificateImage: string | null;
  notes?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
  /** Optional verified university affiliation (edit only after confirming enrollment letter). */
  awardingUniversity: string | null;
  affiliationNote?: string;
  highlights: string[];
  courseworkOrFocus: string[];
}

export interface BeyondItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'music' | 'book' | 'mic' | 'cricket' | 'pickleball' | 'sparkles';
}
