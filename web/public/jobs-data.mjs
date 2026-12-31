import {december31Jobs} from './december-31-jobs.mjs';
import {december23Jobs} from './december-23-ai-jobs.mjs';
import {december14Jobs} from './december-14-ai-jobs.mjs';
import {expandedJobs} from './expanded-ai-jobs.mjs';
import {careerPicks} from './explore-data/careers.mjs';
// Curation date only. Do not treat checkedAt as the employer's posting date.
export const jobsEdition = '2026-12-31';

const checked = {checkedAt: '2026-12-21', status: 'Open when checked'};

const rawJobs = [
  ...december14Jobs,
  ...expandedJobs,
  ...careerPicks.filter(row=>row.kind==='opening').map(row=>({
    id:row.id,title:row.role,company:row.employer,category:row.category,workplace:row.workMode,
    location:row.location,locationNotes:row.locationNotes||row.location,employmentType:row.employmentType,
    description:row.description,preparation:true,whyItMatters:row.tryThis,requirements:row.requirements,
    salary:row.salary,checkedAt:row.date,status:'Open when checked',sourceUrl:row.sourceUrl,applicationUrl:row.url
  })),
  {
    ...checked, id: 'safari-ai-gtm-engineering-lead-5200856007',
    title: 'GTM Engineering Lead', company: 'Safari AI',
    location: 'Miami, Florida', workplace: 'On-site', employmentType: 'Not specified', category: 'Marketing & growth',
    description: 'Build agents and connected workflows for growth marketing, sales, client success and partnerships at a computer-vision AI company.',
    whyItMatters: 'A South Florida role combining hands-on AI development, business operations and go-to-market execution.',
    requirements: ['Miami candidates only; the role is in-office.', 'Experience deploying agents and integrating GTM tools.', 'Python or TypeScript, LLM APIs, SQL and cloud experience.'],
    sourceUrl: 'https://job-boards.greenhouse.io/safariai/jobs/5200856007',
    applicationUrl: 'https://job-boards.greenhouse.io/safariai/jobs/5200856007'
  },
  {
    ...checked, id: 'warp-product-designer-6237969004',
    title: 'Product Designer', company: 'Warp',
    location: 'United States or Canada', workplace: 'Remote', employmentType: 'Not specified', category: 'Design & UX',
    description: 'Design and prototype an agentic development environment, improve developer workflows and contribute to the product’s design system.',
    whyItMatters: 'A product-design opening focused on the interfaces people use to direct coding agents and review their work.',
    requirements: ['Must be based in the U.S. or Canada.', '3+ years working on AI, ML, developer tools, data or other technical products.', 'Strong interaction design, prototyping and engineering collaboration.'],
    salary: '$160,000–$215,000 USD base range; equity additional',
    sourceUrl: 'https://job-boards.greenhouse.io/warp/jobs/6237969004',
    applicationUrl: 'https://job-boards.greenhouse.io/warp/jobs/6237969004'
  },
  {
    ...checked, id: 'gather-ai-product-designer-5176171007',
    title: 'Product Designer', company: 'Gather AI',
    location: 'United States; Pittsburgh preferred', locationNotes: 'U.S.-based remote candidates considered; Pittsburgh preferred. About 20% travel, including customer sites and Pittsburgh.', workplace: 'Remote', employmentType: 'Not specified', category: 'Design & UX',
    description: 'Own design across warehouse interfaces, drone workflows and the Sage AI insights experience as the company’s first dedicated designer.',
    whyItMatters: 'An opportunity to connect AI insights with the practical needs of people working on warehouse floors.',
    requirements: ['Strong U.S.-based remote candidates considered; proximity to Pittsburgh preferred.', 'About 20% travel, including customer sites and Pittsburgh.', 'End-to-end design ownership, field research and working prototypes.'],
    sourceUrl: 'https://job-boards.greenhouse.io/gatherai/jobs/5176171007',
    applicationUrl: 'https://job-boards.greenhouse.io/gatherai/jobs/5176171007'
  },
  {
    ...checked, id: 'via-principal-product-designer-4470521009',
    title: 'Principal Product Designer', company: 'VIA', locationNotes: 'Remote within the U.S. The application asks about U.S. citizenship, clearance eligibility and work authorization; review these questions before applying.',
    location: 'United States', workplace: 'Remote', employmentType: 'Not specified', category: 'Design & UX',
    description: 'Lead UX and UI work for AI platforms, secure data exploration and agent workflows from research and problem definition through delivery.',
    whyItMatters: 'A senior design role where permissions, shared data and user trust are central parts of the product experience.',
    requirements: ['Remote within the U.S.', 'Experience designing complex technical products and translating requirements into prototypes.', 'Application asks about U.S. citizenship, clearance eligibility and work authorization.'],
    salary: '$160,000–$190,000 USD; experience-dependent',
    sourceUrl: 'https://job-boards.greenhouse.io/via99/jobs/4470521009',
    applicationUrl: 'https://job-boards.greenhouse.io/via99/jobs/4470521009'
  },
  {
    ...checked, id: 'arize-ai-product-manager-evals-6254817004',
    title: 'Senior AI Product Manager, Evals & Annotations', company: 'Arize AI',
    location: 'United States', workplace: 'Remote', employmentType: 'Not specified', category: 'Product management',
    description: 'Own the evaluation lifecycle, including creating and running evaluations, human review, annotation, analysis and iteration.',
    whyItMatters: 'A technical product role focused on how teams assess and improve the reliability of agents and AI applications.',
    requirements: ['Remote within the U.S.; optional offices in New York and the San Francisco Bay Area.', 'Technical product judgment and a strong point of view on UX.', 'Ability to explore workflows, prototype and collaborate with engineering.'],
    salary: '$200,000–$250,000 USD estimated annual salary; equity additional',
    sourceUrl: 'https://job-boards.greenhouse.io/arizeai/jobs/6254817004',
    applicationUrl: 'https://job-boards.greenhouse.io/arizeai/jobs/6254817004'
  },
  {
    ...checked, id: 'hone-health-product-manager-ai-5209898008',
    title: 'Product Manager, AI Experience', company: 'Hone Health',
    location: 'United States', workplace: 'Remote', employmentType: 'Not specified', category: 'Product management',
    description: 'Shape AI-generated insights, conversational experiences, memory and personalization across the patient journey.',
    whyItMatters: 'A consumer-product role connecting AI behavior with engagement and a measurable experience for patients.',
    requirements: ['Remote in the U.S. only.', '3+ years of product management experience.', 'Experience shipping AI-powered consumer features and using research and data to improve them.'],
    salary: '$130,000–$160,000 USD; location and experience-dependent',
    sourceUrl: 'https://job-boards.greenhouse.io/honehealth/jobs/5209898008',
    applicationUrl: 'https://job-boards.greenhouse.io/honehealth/jobs/5209898008'
  },
  {
    ...checked, id: 'prolific-senior-pmm-ai-5033481101',
    title: 'Senior Product Marketing Manager, AI — Frontier Labs & Enterprise', company: 'Prolific',
    location: 'United States', workplace: 'Remote', employmentType: 'Not specified', category: 'Marketing & growth',
    description: 'Develop positioning and go-to-market work for human data used by frontier AI labs and enterprise evaluation and training teams.',
    whyItMatters: 'An opportunity to explain how human expertise and verified feedback contribute to AI product development.',
    requirements: ['Remote within the U.S.', '6+ years in product marketing or a related go-to-market role at a technical B2B company.', 'Experience bringing an AI product to market and communicating with technical buyers.'],
    sourceUrl: 'https://job-boards.greenhouse.io/prolific/jobs/5033481101',
    applicationUrl: 'https://job-boards.greenhouse.io/prolific/jobs/5033481101'
  },
  {
    ...checked, id: 'syllo-senior-software-engineer-ai-4407264009',
    title: 'Senior Software Engineer, Applied AI', company: 'Syllo',
    location: 'United States', workplace: 'Remote', employmentType: 'Not specified', category: 'Engineering',
    description: 'Build production AI features for litigation software, including reliable model integrations, evaluation and resilient data processing.',
    whyItMatters: 'An applied engineering opening focused on making AI-powered features dependable in everyday use.',
    requirements: ['U.S. remote posting; application asks about U.S. work authorization.', 'Strong Python and production system-design experience.', 'Hands-on LLM integration, retrieval, agents or AI feature development.'],
    salary: '$160,000–$200,000 USD U.S. remote pay range',
    sourceUrl: 'https://job-boards.greenhouse.io/syllo/jobs/4407264009',
    applicationUrl: 'https://job-boards.greenhouse.io/syllo/jobs/4407264009'
  },
  {
    ...checked, id: 'securityscorecard-distinguished-engineer-ai-8324966',
    title: 'Distinguished Software Engineer, AI', company: 'SecurityScorecard',
    location: 'United States, Canada or Latin America', workplace: 'Remote', employmentType: 'Not specified', category: 'Engineering',
    description: 'Develop agentic coding workflows, evaluation and review practices, and the tools that help engineering teams ship dependable software.',
    whyItMatters: 'A senior engineering role centered on adopting AI across real production systems and measuring where it fails.',
    requirements: ['Hiring in the U.S., Canada and Latin America; no immigration sponsorship for this position.', 'Deep production backend and TypeScript or JavaScript experience.', 'Hands-on coding-agent use, LLM systems, cloud infrastructure and review practices.'],
    salary: '$350,000–$400,000 USD base for U.S. candidates; other countries have separate ranges',
    sourceUrl: 'https://job-boards.greenhouse.io/securityscorecard/jobs/8324966',
    applicationUrl: 'https://job-boards.greenhouse.io/securityscorecard/jobs/8324966'
  }
];

// Direct employer pages returned 404 on December 21, 2026. Keep the IDs here so
// the weekly audit is reviewable without leaving closed roles on the public board.
const retiredJobIds = new Set([
  'coreweave-4708357006',
  'coreweave-4738244006',
  'databricks-8824179002',
  'databricks-8933544002',
  'tribalscale-forward-deployed-engineer-fort-lauderdale-miami-4722069006',

  'gleanwork-4746981005',
  'scaleai-4745021005',
  'scaleai-4739727005',
  'scaleai-4729979005',
  'coreweave-4718129006',
  'databricks-8878948002',

  'scaleai-4759780005', 'assemblyai-4758154005', 'assemblyai-4751180005', 'databricks-8969769002',
  'scaleai-4730862005','togetherai-5311313007','labelbox-5158989007',
  'scaleai-4748330005','databricks-8971681002','anthropic-5504262008',
  'scaleai-4730306005','databricks-8910846002','safariai-5019966007',
  'togetherai-5271149007','anthropic-5454800008','scaleai-4534631005',
  'togetherai-5302781007','safariai-5024708007','safariai-4677712007',
  'assemblyai-4729671005','nebius-4875906101','databricks-8546367002',
  'databricks-8194599002','coherehealth-8203550003','gleanwork-4749825005',
  'safari-deployment-engineer-manager',
  'safari-ai-sales-development-representative-miami-candidates-only-5077155007',
  'extenteam-product-engineer-full-stack-shared-services-platform-5368794008',
  '10a-labs-technical-writer-instructional-designer-4467508009',
  'safari-ai-gtm-engineering-lead-5200856007',
  'hone-health-product-manager-ai-5209898008'
]);

export const jobs = [...december31Jobs, ...december23Jobs, ...rawJobs]
  .filter(job => !retiredJobIds.has(job.id))
  .map(job => ({...job, checkedAt: jobsEdition, status: 'Open when checked'}));
