type CommercialProject = {
  id: string
  name: string
  category: string
  summary: string
  contributions: string[]
}

export const commercialWork: CommercialProject[] = [
  {
    id: 'akixi-cx-suite',
    name: 'Akixi CX Suite',
    category: 'AKIXI / CONTACT-CENTRE SOFTWARE',
    summary:
      'Worked across call analytics, interaction scoring, recording and enterprise integrations. The software served 100,000+ users in a client environment.',
    contributions: [
      'Built an AWS-hosted Microsoft Teams app in Node.js that displays the relevant CRM record when a call arrives, with federated sign-in through Microsoft Entra ID.',
      'Worked on asynchronous Node.js and Python integrations and API contracts. Profiled event and API latency, database queries, Redis caching and browser rendering to address bottlenecks.',
      'Led a distributed team through sprint delivery, design and code reviews, deployment and release-readiness checks.',
    ],
  },
  {
    id: 'cpl-genesis',
    name: 'CPL Genesis',
    category: 'QUINNOX / CPL AROMAS / FORMULATION SOFTWARE',
    summary:
      'Built chemical and fragrance formulation workflows with React, Mantine, React Query and Node.js.',
    contributions: [
      'Used server-side rendering and reusable, accessible components, defined shared API patterns, and integrated third-party systems through REST, GraphQL and event-driven webhooks.',
      'Led technical discovery, design reviews, build optimisation and mentoring; contributed to AI-assisted search and analytics.',
    ],
  },
  {
    id: 'caci-care',
    name: 'Certa and Cygnum',
    category: 'CACI / HEALTH AND SOCIAL CARE',
    summary:
      'Delivered care-management and administration workflows for planning, scheduling and evidencing services.',
    contributions: [
      'Worked across React, Next.js and Node.js with role-based access, data protection, accessibility and PRSB-aligned care records.',
      'Built reusable component patterns and supported sprint delivery through testing, accessibility reviews and release-readiness checks.',
    ],
  },
  {
    id: 'bmw',
    name: 'BMW',
    category: 'CACI / AUTOMOTIVE',
    summary:
      'Contributed to enterprise application delivery for BMW during a CACI client engagement.',
    contributions: [
      'Worked on reusable UI components and shared engineering patterns that could be applied across CACI client engagements.',
    ],
  },
  {
    id: 'quinnox-calypso',
    name: 'Calypso',
    category: 'QUINNOX / FINANCIAL SERVICES',
    summary:
      'Supported production processing and reconciliation across derivatives, fixed income and foreign exchange.',
    contributions: [
      'Investigated L2/L3 issues, monitored scheduled jobs, and supported operational reporting, regression testing, patches and controlled upgrades.',
    ],
  },
  {
    id: 'phenom-careers',
    name: 'Enterprise careers portals',
    category: 'PHENOM / RECRUITMENT SOFTWARE',
    summary:
      'Built white-label careers portals for Microsoft and Centene and contributed to the Angular-to-React migration.',
    contributions: [
      'Implemented CI/CD and analytics instrumentation across branded portals, with Microsoft Azure on selected projects.',
    ],
  },
]

export const work = [
  {
    id: 'visiongrid',
    name: 'VisionGrid Studio',
    category: 'APPLIED AI / INDEPENDENT VENTURE',
    description: 'Making AI annotation feel human.',
    detail:
      'Real-time collaborative review, SAM-assisted segmentation and queue-backed model inference. Built across React, TypeScript, Python, GraphQL, PostgreSQL and AWS.',
    kind: 'vision',
    href: '/annotation',
    action: 'Explore the annotation demo',
  },
  {
    id: 'drive',
    name: 'SlayDrive',
    category: 'INTERACTIVE / PERSONAL PROJECT',
    description: 'A new perspective on learning to drive.',
    detail:
      'An interactive driving practice experience with Cambridge areas, parking practice and observation controls. A simulation for exploration, not a substitute for driving instruction.',
    kind: 'drive',
    href: 'https://slaydrive.com',
    action: 'Launch driving experience',
  },
  {
    id: 'clinicflow',
    name: 'ClinicFlow UK',
    category: 'HEALTHCARE / INDEPENDENT PROJECT',
    description: 'Less friction. More room for care.',
    detail:
      'A multi-tenant healthcare MVP covering appointments, referrals, consultations and invoicing. Built with Next.js, PostgreSQL, Stripe and on-device speech-to-text.',
    kind: 'care',
  },
  {
    id: 'deepedge',
    name: 'DeepEdge AI platform',
    category: 'COMPUTER VISION / DEEPEDGE',
    description: 'Powerful visual tools for curious minds.',
    detail:
      'Built modular HTML Canvas interactions in React and Redux for reviewing large image collections. Improved rendering and worked with Node.js service APIs on payload optimisation and data streaming.',
    kind: 'edge',
    href: 'https://deepedge.ai/',
    action: 'Visit DeepEdge',
  },
]
