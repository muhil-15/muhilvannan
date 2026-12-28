import { ProjectItem } from '../types';

/**
 * =====================================================================
 * EDITABLE PROJECT PORTFOLIO (8 Case Studies)
 * To add real links (Notion, GitHub, Deck, Paper PDF), paste the URL
 * into the `url` field below. Leave as "" to show an honest pending state.
 * To replace a conceptual cover visual with an actual screenshot/photo:
 * 1. Drop the file into `public/images/projects/`
 * 2. Update `coverImage` and set `coverIsPlaceholder: false`.
 * =====================================================================
 */
export const projects: ProjectItem[] = [
  {
    id: 'boat-beyond-the-bass',
    number: '01',
    title: 'boAt — Beyond the Bass',
    subtitle: 'Independent Brand & Marketing Audit',
    categoryLabel: 'Brand Management & Marketing Strategy',
    filterGroup: 'Strategy & Brand',
    projectType: 'Independent Project',
    role: 'Brand & Marketing Analyst (Self-Initiated)',
    coverImage: '/images/projects/boat-beyond-the-bass.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with actual presentation slide or audit cover anytime.',
    summary:
      'An independent marketing audit exploring boAt’s brand positioning, competitive landscape, consumer appeal, and emerging marketing opportunities.',
    context:
      'boAt built strong recognition in India’s mass-premium audio and wearables space through accessible pricing and youth-oriented identity. This independent study examines how the brand differentiates today, where category fatigue or competitive pressure shows up, and what strategic directions can stretch the brand beyond bass-led hardware.',
    objectives: [
      'Audit boAt’s current brand positioning, messaging pillars, and target audience perception.',
      'Map the competitive landscape across value, mid-range, and aspirational consumer audio players.',
      'Identify practical marketing opportunities and content themes aligned with evolving consumer preferences.',
    ],
    contributions: [
      'Structured the end-to-end marketing audit framework independently.',
      'Conducted brand positioning and competitor comparison synthesis.',
      'Built marketing recommendations, an actionable content calendar, and a presentation case study.',
    ],
    methodology: [
      'Brand audit & messaging review',
      'Competitive landscape mapping',
      'Positioning analysis',
      'Content & channel planning',
    ],
    deliverables: [
      'Marketing Audit',
      'Competitor Analysis',
      'Positioning Analysis',
      'Marketing Recommendations',
      'Content Calendar',
      'Presentation & Case Study',
    ],
    learnings: [
      'Strong early differentiation needs continuous repositioning as competitors match price and features.',
      'A marketing audit only becomes useful when insights translate cleanly into executable content and channel choices.',
    ],
    tags: ['Brand Strategy', 'Positioning', 'Competitor Analysis', 'Content Calendar'],
    links: [
      { label: 'Notion Case Study', url: '', kind: 'notion' },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/muhil-15/Beyond-the-bass-BoAt-marketing-audit',
        kind: 'github',
      },
      {
        label: 'Presentation Deck',
        url: 'https://github.com/muhil-15/Beyond-the-bass-BoAt-marketing-audit/blob/main/Beyond-the-Bass-Marketing-Audit.pptx',
        kind: 'presentation',
      },
    ],
    featured: true,
  },
  {
    id: 'zomato-repeat-orders',
    number: '02',
    title: 'Zomato — What Makes Us Order Again?',
    subtitle: 'Consumer Behaviour & Retention Study',
    categoryLabel: 'Market Research & Consumer Behaviour',
    filterGroup: 'Research & Insights',
    projectType: 'Independent Research Project',
    role: 'Consumer Researcher (Self-Initiated)',
    coverImage: '/images/projects/zomato-repeat-orders.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with survey visual or report cover anytime.',
    summary:
      'An independent research project exploring consumer preferences, repeat-purchase behaviour, and the factors influencing food delivery decisions.',
    context:
      'In high-frequency food delivery platforms, acquisition gets attention—but repeat ordering sustains the business. This independent study investigates what actually nudges everyday users to reorder from a platform, balancing convenience, trust, pricing perception, habit, and brand experience.',
    objectives: [
      'Understand core consumer preferences behind food delivery platform selection.',
      'Explore triggers and friction points shaping repeat-purchase behaviour.',
      'Translate qualitative and research findings into actionable marketing implications.',
    ],
    contributions: [
      'Defined research objectives and structured inquiry areas around repeat behaviour.',
      'Synthesized consumer insights and emerging behavioural patterns.',
      'Formulated marketing implications and practical recommendations.',
    ],
    methodology: [
      'Consumer behaviour framing',
      'Structured research synthesis',
      'Decision-factor mapping',
      'Marketing implication translation',
    ],
    deliverables: [
      'Research Objectives',
      'Consumer Insights Summary',
      'Research Findings',
      'Marketing Implications',
      'Actionable Recommendations',
    ],
    highlights: [
      {
        label: 'Research Objectives',
        detail: 'Examined repeat-order triggers, perceived value, habit loops, and reliability factors.',
      },
      {
        label: 'Consumer Insights',
        detail: 'Focused on understanding emotional and practical drivers behind platform stickiness.',
      },
      {
        label: 'Marketing Implications',
        detail: 'Mapped insights toward retention messaging, trust cues, and experience-led nudges.',
      },
    ],
    learnings: [
      'Repeat-order decisions rarely come down to a single discount; reliability and reduced decision fatigue matter deeply.',
      'Framing neutral, unbiased research questions is as important as analyzing the answers.',
    ],
    tags: ['Market Research', 'Consumer Behaviour', 'Retention', 'Analytics'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/muhil-15/Zomato-What-makes-us-order-again',
        kind: 'github',
      },
      {
        label: 'Presentation Deck (PDF)',
        url: 'https://github.com/muhil-15/Zomato-What-makes-us-order-again/blob/main/presentation/Zomato%20What%20makes%20us%20Order%20again.pdf',
        kind: 'presentation',
      },
    ],
    featured: true,
  },
  {
    id: 'lg-ai-business',
    number: '03',
    title: 'LG Electronics — AI in Business',
    subtitle: 'Applied AI Consulting Exploration',
    categoryLabel: 'Business Consulting & AI Strategy',
    filterGroup: 'Product & AI',
    projectType: 'Academic Consulting Project',
    role: 'Student Business Consultant',
    coverImage: '/images/projects/lg-ai-business.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with project deck slide anytime.',
    summary:
      'An academic business consultation project exploring how AI-based solutions can support LG Electronics and improve business operations.',
    context:
      'Consumer electronics leaders operate across complex product lines, service networks, and connected-home ecosystems. As part of an academic consultation exercise, this project evaluated practical ways AI-enabled capabilities could strengthen operations, responsiveness, and business decision-making.',
    objectives: [
      'Assess operational areas where AI-based solutions offer grounded business utility.',
      'Connect technology possibilities to clear organisational and customer outcomes.',
      'Present structured strategic recommendations in a consulting-style format.',
    ],
    contributions: [
      'Evaluated business problem framing and opportunity areas for applied AI.',
      'Connected technical feasibility from an engineering background to business operations.',
      'Contributed to structured recommendation framing and presentation delivery.',
    ],
    methodology: [
      'Business problem scoping',
      'Operational workflow review',
      'AI use-case prioritization',
      'Consulting recommendation deck',
    ],
    deliverables: [
      'Business Opportunity Assessment',
      'AI Use-Case Framework',
      'Operational Recommendations',
      'Consultation Presentation',
    ],
    learnings: [
      'AI strategy should begin with a concrete operational bottleneck—not the hype around a tool.',
      'Translating technical concepts into executive clarity is a core bridge between engineering and management.',
    ],
    tags: ['AI Strategy', 'Business Consulting', 'Operations', 'Electronics'],
    links: [
      { label: 'Case Deck', url: '', kind: 'presentation' },
    ],
  },
  {
    id: 'freshkart-chatbot',
    number: '04',
    title: 'FreshKart — E-commerce Chatbot',
    subtitle: 'Customer Experience & Product Proposal',
    categoryLabel: 'Product Thinking & Business Analysis',
    filterGroup: 'Product & AI',
    projectType: 'Academic Product Project',
    role: 'Product Thinking & Business Analysis',
    coverImage: '/images/projects/freshkart-chatbot.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with chatbot flow wireframe or prototype screenshot anytime.',
    summary:
      'An academic project exploring e-commerce customer experience through chatbot-based assistance—mapping user pain points to practical business value.',
    context:
      'Online grocery and retail customers frequently encounter repetitive questions around order discovery, substitutions, delivery status, and issue resolution. FreshKart examined how structured conversational assistance can reduce friction for shoppers while lowering avoidable support load.',
    objectives: [
      'Diagnose friction points inside a typical e-commerce customer journey.',
      'Propose focused chatbot capabilities tailored to real shopper needs.',
      'Articulate how better customer assistance translates into clear business value.',
    ],
    contributions: [
      'Mapped the core business problem and customer experience touchpoints.',
      'Defined proposed chatbot assistance flows and functional priorities.',
      'Connected UX proposals to business value and operational clarity.',
    ],
    methodology: [
      'Customer journey mapping',
      'Problem-to-feature scoping',
      'Conversational flow planning',
      'Business value assessment',
    ],
    deliverables: [
      'Business Problem Definition',
      'Customer Experience Map',
      'Proposed Chatbot Functionality',
      'Business Value Framing',
    ],
    highlights: [
      {
        label: 'Business Problem',
        detail: 'Repetitive customer support friction and slow assistance across discovery, order updates, and issue handling.',
      },
      {
        label: 'Proposed Functionality',
        detail: 'Guided product help, quick order-status tracking, contextual FAQs, and clean escalation paths to human support.',
      },
      {
        label: 'Business Value',
        detail: 'Aimed at smoother shopper journeys, faster query resolution, and more focused human-agent bandwidth.',
      },
    ],
    learnings: [
      'Good chatbot design knows when to automate and when to hand off gracefully to a person.',
      'Customer experience improvements are most persuasive when tied directly to business reality.',
    ],
    tags: ['Product Thinking', 'Business Analysis', 'Customer Experience', 'E-commerce'],
    links: [
      { label: 'Product Brief / Deck', url: '', kind: 'presentation' },
    ],
    featured: true,
  },
  {
    id: 'brewbuddy-vs-starbucks',
    number: '05',
    title: 'BrewBuddy vs Starbucks',
    subtitle: 'Comparative Brand Positioning Assignment',
    categoryLabel: 'Brand & Competitor Analysis',
    filterGroup: 'Strategy & Brand',
    projectType: 'Academic Marketing Assignment',
    role: 'Marketing Strategy Student',
    coverImage: '/images/projects/brewbuddy-vs-starbucks.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with comparison matrix or slide anytime.',
    summary:
      'A comparative marketing assignment exploring brand differentiation, customer experience, and competitive positioning.',
    context:
      'Comparing an emerging/local coffee concept against an established global icon clarifies what makes positioning defensible. This assignment contrasted BrewBuddy and Starbucks across experience design, value cues, identity, and customer appeal.',
    objectives: [
      'Contrast brand differentiation elements across two distinctly positioned coffee brands.',
      'Analyze how store atmosphere, pricing cues, and brand storytelling shape customer experience.',
      'Clarify competitive positioning trade-offs and strategic whitespace.',
    ],
    contributions: [
      'Structured the head-to-head comparative evaluation framework.',
      'Analyzed customer experience differences and brand storytelling choices.',
      'Summarized strategic differentiation takeaways clearly.',
    ],
    methodology: [
      'Side-by-side brand comparison',
      'Experience & value-cue audit',
      'Competitive positioning analysis',
    ],
    deliverables: [
      'Comparative Brand Matrix',
      'Differentiation Summary',
      'Positioning Assignment Deck',
    ],
    learnings: [
      'Challenger brands rarely win by imitating the market leader—clarity on who you serve first matters more.',
      'Customer experience is shaped by dozens of small signals beyond the product in the cup.',
    ],
    tags: ['Brand Differentiation', 'Competitor Analysis', 'Customer Experience'],
    links: [
      { label: 'Assignment Slides', url: '', kind: 'presentation' },
    ],
  },
  {
    id: 'kannadi-bhai-kadai',
    number: '06',
    title: 'Business Explorer — Kannadi Bhai Kadai',
    subtitle: 'Primary Field Study · West K.K. Nagar, Chennai',
    categoryLabel: 'Field Research & Business Operations',
    filterGroup: 'Research & Insights',
    projectType: 'Field-Based Business Study',
    role: 'Field Researcher & Interviewer',
    coverImage: '/images/projects/kannadi-bhai-kadai.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with your actual field visit photograph (with owner consent) anytime.',
    summary:
      'A field-based business study of a roadside retail business in West K.K. Nagar, Chennai—built from an in-person business visit and direct owner interview.',
    context:
      'Not every business lesson lives inside a slide deck. Visiting Kannadi Bhai Kadai in West K.K. Nagar, Chennai and interviewing the owner directly offered a grounded look at how informal roadside retail manages sourcing, daily cashflow, customer relationships, and operational risk.',
    objectives: [
      'Document the real business profile, ownership model, and daily operating routine.',
      'Trace the procurement-to-sales flow and payment habits of local customers.',
      'Compare structural advantages and constraints between roofed and unroofed retail setups.',
    ],
    contributions: [
      'Conducted the on-site business visit and primary owner interview in West K.K. Nagar, Chennai.',
      'Documented procurement, sales, marketing, payment methods, and operational bottlenecks.',
      'Prepared the comparative analysis between roofed and unroofed retail businesses.',
    ],
    methodology: [
      'On-site field observation',
      'In-person owner interview',
      'Operations process mapping',
      'Comparative retail format study',
    ],
    deliverables: [
      'Business Profile & Ownership Study',
      'Procurement-to-Sales Process Map',
      'Customer & Purchasing Pattern Notes',
      'Marketing & Payment Method Review',
      'Roofed vs Unroofed Retail Comparison',
      'Operational Challenges Summary',
    ],
    learnings: [
      'Micro-retailers often run sharp informal inventory and cashflow loops honed by years of proximity to customers.',
      'Nothing replaces leaving the classroom and listening directly to the person running the counter.',
    ],
    tags: ['Field Research', 'Primary Interview', 'Retail Operations', 'Chennai'],
    links: [
      { label: 'Field Study Report', url: '', kind: 'presentation' },
    ],
    featured: true,
  },
  {
    id: 'finguard-pro',
    number: '07',
    title: 'FinGuard Pro',
    subtitle: 'Explainable AI for Financial Fraud Detection & Anti-Financial Crime Compliance',
    categoryLabel: 'Research & Financial Technology',
    filterGroup: 'Engineering',
    projectType: 'IEEE Conference Research Paper (Accepted)',
    role: 'Research Author',
    coverImage: '/images/projects/finguard-pro.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with paper figure or architecture diagram anytime.',
    summary:
      'Full Title: “FinGuard Pro: Explainable AI for Financial Fraud Detection and Anti-Financial Crime Compliance.” Research paper accepted at an IEEE conference.',
    context:
      'Financial institutions face a dual demand: detecting sophisticated fraud quickly while explaining every flagged decision clearly enough to satisfy anti-financial crime compliance and human investigators. FinGuard Pro explores how Explainable AI brings transparency and trust into high-stakes financial detection workflows.',
    objectives: [
      'Examine Explainable AI approaches for financial fraud detection.',
      'Address transparency and interpretability needs within anti-financial crime compliance.',
      'Bridge technical ML/AI reasoning with real-world banking and compliance utility.',
    ],
    contributions: [
      'Co-authored and contributed to the research paper accepted at an IEEE conference.',
      'Focused on bridging technical fraud-detection framing with real-world compliance and business applications.',
    ],
    methodology: [
      'Domain & compliance problem analysis',
      'Explainable AI framework exploration',
      'Academic peer-review paper submission (IEEE)',
    ],
    deliverables: [
      'Accepted IEEE Conference Paper',
      'Explainable AI & Compliance Framing',
      'Technology-to-Business Application Analysis',
    ],
    learnings: [
      'In regulated industries, a model that cannot be explained rarely earns adoption—clarity is a product requirement.',
      'Rigorous academic writing sharpens structured thinking far beyond engineering.',
    ],
    tags: ['IEEE Accepted', 'Explainable AI', 'FinTech', 'Compliance'],
    links: [
      { label: 'IEEE Paper / DOI', url: '', kind: 'paper' },
      { label: 'Code / Supplementary', url: '', kind: 'github' },
    ],
    featured: true,
  },
  {
    id: 'aquagrow',
    number: '08',
    title: 'AquaGrow',
    subtitle: 'Automated Smart Irrigation for Greenhouses',
    categoryLabel: 'Engineering Innovation',
    filterGroup: 'Engineering',
    projectType: 'Engineering Team Project',
    role: 'Team Lead',
    coverImage: '/images/projects/aquagrow.svg',
    coverIsPlaceholder: true,
    coverCaption: 'Editorial concept plate — replace with actual prototype or hardware photo anytime.',
    summary:
      '“AquaGrow: Automated Smart Irrigation for Greenhouses.” An engineering innovation project applying connected technology to solve agricultural water-management challenges.',
    context:
      'Manual greenhouse irrigation can lead to uneven watering and wasted effort. AquaGrow explored an automated, sensing-led approach to greenhouse irrigation—applying core Electronics and Communication Engineering principles toward a tangible agricultural problem.',
    objectives: [
      'Design an automated irrigation approach suited to controlled greenhouse environments.',
      'Apply practical sensing and control logic to reduce manual watering inefficiencies.',
      'Coordinate team execution from concept scoping through engineering implementation.',
    ],
    contributions: [
      'Served as Team Lead, guiding coordination, task ownership, and project alignment.',
      'Applied ECE foundations to solve a practical agricultural challenge.',
    ],
    methodology: [
      'Problem definition in greenhouse irrigation',
      'System architecture & automation design',
      'Team-led prototype engineering',
    ],
    deliverables: [
      'Smart Irrigation System Concept & Prototype',
      'Technical Project Documentation',
      'Team Leadership & Presentation',
    ],
    learnings: [
      'Leading a student engineering team taught me how clear milestones and listening unlock better technical output.',
      'Good technology starts by respecting real-world operating constraints—like reliability and simplicity.',
    ],
    tags: ['Team Lead', 'Smart Agriculture', 'ECE Innovation', 'Automation'],
    links: [
      { label: 'Project Documentation', url: '', kind: 'github' },
    ],
  },
];

export const projectCategories = [
  'All',
  'Strategy & Brand',
  'Research & Insights',
  'Product & AI',
  'Engineering',
] as const;
