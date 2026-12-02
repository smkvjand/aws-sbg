export type CharmShape =
  | 'hourglass'
  | 'quarterArc'
  | 'doublePill'
  | 'barbell'
  | 'circle'
  | 'splitCurves'
  | 'fiveDots'
  | 'clover'
  | 'waveBrackets'
  | 'halfCircle';

export type CharmColor = 'orange' | 'purple' | 'blue' | 'green' | 'pink';

export interface BuilderPillar {
  id: string;
  title: string;
  description: string;
  charmColor: CharmColor;
  charmShape: CharmShape;
  tracks: string[];
  format: string;
}

export const COMMUNITY_LINKS = {
  siteUrl: 'https://aws-sbg-iiitm.vercel.app',
  meetup:
    'https://www.meetup.com/aws-sbg-at-abv-indian-inst-of-information-tech-mgmt-gwalior/',
  whatsapp: 'https://chat.whatsapp.com/HsNBGkbJgXCJvLY9jpHi0I',
  email: 'awssbg@iiitm.ac.in',
} as const;

export const BUILDER_PILLARS: BuilderPillar[] = [
  {
    id: 'workshops',
    title: 'Technical Workshops',
    description:
      'Terminal-first sessions on serverless APIs, cloud architecture, and container workflows—built live on stage.',
    charmColor: 'orange',
    charmShape: 'hourglass',
    format: 'Hands-on terminal labs',
    tracks: [
      'Serverless APIs with AWS Lambda, API Gateway & DynamoDB',
      'Containerizing full-stack services with Docker & ECS',
      'Infrastructure as Code with AWS CDK & CloudFormation',
    ],
  },
  {
    id: 'genai',
    title: 'AI & GenAI Exploration',
    description:
      'Deep exploration of foundation models, RAG pipelines, and applied machine learning systems.',
    charmColor: 'blue',
    charmShape: 'fiveDots',
    format: 'Applied AI build studios',
    tracks: [
      'Building grounded RAG workflows with vector embeddings',
      'Foundation model evaluation & structured tool calling',
      'Deploying low-latency inference endpoints in the cloud',
    ],
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Build Jams',
    description:
      'Focused weekend build sprints turning campus ideas into working cloud deployments.',
    charmColor: 'pink',
    charmShape: 'splitCurves',
    format: 'Campus build sprints',
    tracks: [
      'Rapid prototyping from architecture sketch to live URL',
      'Peer code reviews and cloud cost-guardrail clinics',
      'Live demo day showcases across campus batches',
    ],
  },
  {
    id: 'collaboration',
    title: 'Community Collaboration',
    description:
      'Peer study circles and architecture clinics connecting student developers across batches.',
    charmColor: 'green',
    charmShape: 'circle',
    format: 'Peer study circles',
    tracks: [
      'Cloud Practitioner & Solutions Architect study cohorts',
      'Architecture feedback & project review clinics',
      'Cross-batch mentorship pairing senior & freshman builders',
    ],
  },
];
