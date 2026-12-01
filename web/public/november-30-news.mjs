const date = '2026-11-30';
const story = (id, topic, publisher, art, title, description, summary, takeaway, action, caveat, sourceTitle, sourceUrl, next) =>
  ({id, date, datePublished:date, dateModified:date, topic, publisher, art, title, description, summary, takeaway, action, caveat, sourceTitle, sourceUrl, next});
export const november30News = [
  story('google-cloud-tpu-capacity-for-ai-jobs','Design & tech','Google Cloud','review',
    'How Google Cloud can rearrange chips for an AI job',
    'Google’s November infrastructure update describes a new way to group TPU capacity while a cluster is running.',
    'Google Cloud reports that dynamic slicing for TPUs on GKE is generally available. Optical switches let the system assemble groups of chips for a workload without tying each group permanently to the machines provisioned together.',
    'An AI team can have enough chips in total and still wait for a suitable group. How quickly the platform can assemble that group or recover it after an interruption affects the usefulness of the capacity it bought.',
    'When comparing infrastructure for a recurring training job, ask for queue time, recovery time and billed hours on a workload shaped like yours. Keep model accuracy as a separate comparison.',
    'The update aggregates announcements from November. Google’s speedups are vendor measurements under particular configurations.',
    'Google Cloud’s November AI infrastructure roundup','https://cloud.google.com/blog/topics/ai-infrastructure/whats-new-in-ai-infrastructure-this-month',
    ['/guides/farzad-ai-economy-outlook#november-30','Watch Farzad explain Google’s chips']),
  story('pwc-aws-agentic-ai-business-operations','Industry','PwC and AWS','review',
    'What an AI services buyer can ask of the new PwC–AWS group',
    'A three-year agreement brings consulting, cloud engineering and ongoing operations into one offer.',
    'PwC announced a three-year collaboration with AWS and plans for an Intelligent Cloud Group. Its remit extends from identifying a business process to implementing AI and operating the service after launch.',
    'For the buyer, the revealing question comes after the demo. Who owns a stalled case on Monday morning, and what will show that customers received better service?',
    'Pick one process. Write down the present completion rate, cost per accepted result, exception owner and review date. Ask a vendor to quote implementation and ongoing operation separately.',
    'This announcement describes a partnership and intended services. It does not establish savings for a particular customer.',
    'PwC and AWS collaboration announcement','https://press.aboutamazon.com/aws/2026/11/pwc-and-aws-to-accelerate-enterprise-scale-agentic-ai-in-largest-collaboration-to-date',
    ['/guides/who-makes-ai-models#infrastructure','Find AWS in the AI supply chain']),
  story('aws-transform-mainframe-build-preview','Agents','AWS','review',
    'AWS previews an agent for rebuilding mainframe applications',
    'An architect reviews the proposed system before a build agent turns approved requirements into services.',
    'AWS describes a preview in its Transform service for mainframes. The build agent takes approved requirements and proposes an architecture, technology stack and service boundaries for an architect to review. AWS also describes tracing extracted requirements back to existing code.',
    'A migrated application can look right while treating an old exception differently. A trace from the original rule to an acceptance test gives a reviewer somewhere to start.',
    'Take a fictional discount policy with one exception. Write the expected result for the ordinary and exceptional cases before asking any assistant to rewrite the rule.',
    'The build agent is in preview. Availability and the amount of review a particular migration needs depend on the workload.',
    'AWS migration and modernization announcement','https://aws.amazon.com/blogs/migration-and-modernization/get-modern-stay-modern-with-aws-transform/',
    ['/work-sample-builder','Document a before-and-after test'])
];
