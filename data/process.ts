export interface ProcessStep {
  number: string
  title: string
  description: string
  deliverables: string[]
}

export const process: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We start by deeply understanding your goals, target audience, technical requirements, and competitive landscape.',
    deliverables: [
      'Project Goals & KPIs',
      'User Research & Personas',
      'Technical Requirements',
      'Competitor Analysis',
      'Strategy Document',
    ],
  },
  {
    number: '02',
    title: 'Design & Prototyping',
    description: 'Our design team creates wireframes, UI designs, design systems, and conducts user testing.',
    deliverables: [
      'Wireframes & User Flows',
      'High-Fidelity Designs',
      'Interactive Prototypes',
      'Design System & Guidelines',
      'User Testing Results',
    ],
  },
  {
    number: '03',
    title: 'Development',
    description: 'We build frontend and backend, integrate CMS, develop APIs, and ensure scalability.',
    deliverables: [
      'Frontend Development',
      'Backend & API Development',
      'Database Architecture',
      'CMS Integration',
      'Third-Party Integrations',
    ],
  },
  {
    number: '04',
    title: 'Testing & Launch',
    description: 'Comprehensive QA testing, cross-device validation, performance audits, and production launch.',
    deliverables: [
      'QA Testing & Bug Fixing',
      'Cross-Device Testing',
      'Performance Optimization',
      'Security Audit',
      'Production Deployment',
    ],
  },
  {
    number: '05',
    title: 'Support & Growth',
    description: 'Post-launch support, updates, SEO optimization, analytics, and feature expansion.',
    deliverables: [
      'Technical Support & Maintenance',
      'Performance Monitoring',
      'SEO Optimization',
      'Analytics Setup',
      'Feature Roadmap & Updates',
    ],
  },
]
