import { CertificationItem } from '../types';

/**
 * =====================================================================
 * EDITABLE CERTIFICATIONS & JOB SIMULATIONS
 * Where exact issuer / date / URL details are not yet supplied, fields
 * are left as `null` so the UI shows clean editable placeholders instead
 * of inventing credentials.
 * =====================================================================
 */
export const certifications: CertificationItem[] = [
  {
    id: 'pwc-management-consultation',
    title: 'Management Consultation',
    issuer: 'PwC',
    issuerMonogram: 'PwC',
    category: 'Consulting Simulation',
    completionDate: null,
    credentialUrl: null,
    certificateImage: null,
    notes: 'Add completion date, certificate image, and credential URL in src/data/certifications.ts.',
  },
  {
    id: 'siemens-project-management',
    title: 'Project Management',
    issuer: 'Siemens',
    issuerMonogram: 'SIE',
    category: 'Project Management',
    completionDate: null,
    credentialUrl: null,
    certificateImage: null,
    notes: 'Add completion date, certificate image, and credential URL in src/data/certifications.ts.',
  },
  {
    id: 'product-management-simulation',
    title: 'Product Management Job Simulation',
    issuer: null,
    issuerMonogram: 'PM',
    category: 'Job Simulation',
    completionDate: null,
    credentialUrl: null,
    certificateImage: null,
    notes: 'Provider, date & credential link ready to be filled in.',
  },
  {
    id: 'global-markets-simulation',
    title: 'Global Markets Sales & Trading Analyst Job Simulation',
    issuer: null,
    issuerMonogram: 'GM',
    category: 'Job Simulation',
    completionDate: null,
    credentialUrl: null,
    certificateImage: null,
    notes: 'Provider, date & credential link ready to be filled in.',
  },
  {
    id: 'digital-transformation-simulation',
    title: 'Digital Transformation Job Simulation',
    issuer: null,
    issuerMonogram: 'DT',
    category: 'Job Simulation',
    completionDate: null,
    credentialUrl: null,
    certificateImage: null,
    notes: 'Provider, date & credential link ready to be filled in.',
  },
  {
    id: 'cybersecurity-simulation',
    title: 'Cybersecurity Job Simulation',
    issuer: null,
    issuerMonogram: 'CS',
    category: 'Job Simulation',
    completionDate: null,
    credentialUrl: null,
    certificateImage: null,
    notes: 'Provider, date & credential link ready to be filled in.',
  },
];
