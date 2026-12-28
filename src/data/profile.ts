import { ProfileData } from '../types';

/**
 * =====================================================================
 * EDITABLE PROFILE & PERSONAL BRAND CONFIGURATION
 * Update your bio, contact links, hero photograph, or résumé status here.
 * See `HOW_TO_UPDATE.md` for step-by-step instructions.
 * =====================================================================
 */
export const profile: ProfileData = {
  name: 'Muhil Vannan J S',
  shortName: 'Muhil Vannan',
  monogram: 'MV',
  designation: "MBA Candidate '28 | Marketing | Product | Business Analytics",
  eyebrow: "MBA CANDIDATE '28  ·  MARKETING  ·  PRODUCT  ·  BUSINESS ANALYTICS",

  // Hero Headline: "Turning Curiosity Into Business Possibilities."
  heroHeadlinePrefix: 'Turning',
  heroHeadlineItalic1: 'Curiosity',
  heroHeadlineMid: 'Into Business',
  heroHeadlineItalic2: 'Possibilities.',
  heroSupport:
    'An engineering graduate navigating the world of business, exploring how brands influence people, products solve problems and data drives decisions.',

  brandStatement: 'Business. Technology. People. Possibilities.',
  location: 'Chennai, India',
  email: 'muhilvannanj@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhil-vannan-j-s-ab9905367/',
  availabilityNote: 'Open to internships & emerging business opportunities',

  // Personal photographs stored in `public/images/profile/`
  heroImage: '/images/profile/muhil-hero.jpg',
  heroImageAlt: 'Portrait of Muhil Vannan J S wearing a dark suit',
  aboutImage: '/images/profile/muhil-writing.jpg',
  aboutImageAlt: 'Muhil Vannan J S taking structured notes at a conference desk',
  aboutImageCaption: 'Thinking on paper — structuring ideas before stepping into the room.',

  // Résumé download settings:
  // 1. Place your PDF at `public/resume/Muhil_Vannan_Resume.pdf`
  // 2. Change `resumeAvailable` below from `false` to `true`
  resumeAvailable: false,
  resumeUrl: '/resume/Muhil_Vannan_Resume.pdf',
  resumePlaceholderNote:
    'Résumé PDF is currently being updated. In the meantime, connect on LinkedIn or email me directly for my latest CV.',

  // Verified credibility indicators (no invented counts or experience)
  credibilityIndicators: [
    'Best Outgoing Student 2026',
    'Star of Excellence 2026',
    'IEEE Research Author',
  ],

  // Section 2: About Me
  aboutHeadline: 'An Engineer by Education. A Business Explorer by Curiosity.',
  aboutParagraphs: [
    'My foundation began in Electronics and Communication Engineering at Sathyabama Institute of Science and Technology (2022–2026). Studying systems, signals, and structured problem-solving taught me how things work underneath the surface—and eventually led to co-authoring FinGuard Pro, a research paper on explainable AI for financial fraud detection accepted at an IEEE conference.',
    'Somewhere between lab work, debate rooms, and running large campus events, my curiosity started pulling me beyond circuits. I found myself noticing why people stay loyal to certain brands, what makes a customer come back to order on an app again, and how everyday retail businesses operate with remarkable discipline on the street.',
    'Leading logistics and hospitality for Sathyabama MUN 2025 with a 65+ member team for roughly 350 delegates, managing the Philosophy Club, and hosting Sathyabama Culturals 2025 for around 5,000 students shaped how I communicate, calm moving parts, and take ownership when people depend on execution.',
    'That intersection of engineering clarity and human curiosity brought me to ISSM Chennai for my MBA (2026–2028). Today, I am deliberately building hands-on depth across brand management, product marketing, product thinking, and business analytics—asking sharper questions, testing ideas through independent projects, and preparing to add thoughtful value to marketing and product teams.',
  ],
  snapshot: [
    { label: 'Current Role', value: "MBA / PGPM Candidate '28, ISSM Chennai" },
    { label: 'Foundation', value: 'B.E. ECE, Sathyabama (2022–2026)' },
    { label: 'Core Focus', value: 'Marketing · Product · Business Analytics' },
    { label: 'Research', value: 'IEEE Accepted Paper — FinGuard Pro' },
    { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
  ],
};
