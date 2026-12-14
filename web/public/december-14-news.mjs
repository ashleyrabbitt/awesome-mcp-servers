export const december14News = [
  {
    "id": "copilot-decision-models-support-ticket-routing",
    "date": "2026-12-12",
    "datePublished": "2026-12-14",
    "dateModified": "2026-12-14",
    "topic": "Agents",
    "publisher": "GitHub",
    "art": "agents",
    "title": "Copilot adds a decision call for routing work",
    "description": "A preview in the CLI and SDK can classify work into a fixed set of answers. Try it on labeled examples before connecting it to a queue.",
    "summary": "GitHub added a programmatic way to give Copilot a bounded question, such as which team should receive a ticket. The response can include a probability for each possible answer. The SDK can group up to 32 questions that refer to the same input.",
    "takeaway": "For a support lead, a routing decision is easier to review when the available choices are explicit. A confidence score still needs to be checked against decisions made by the people who handle the tickets.",
    "action": "Write three fictional tickets: a duplicate charge, a broken link and a request that mentions both. Label them billing, technical or needs review before running them through the preview. Record which answers disagree before anyone changes the live queue.",
    "caveat": "GitHub lists this as a public preview for programmatic and headless use across Copilot plans. The interactive model picker does not offer these models.",
    "sourceTitle": "GitHub Changelog, December 12",
    "sourceUrl": "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/",
    "next": [
      "/guides/design-an-ai-evaluation-loop",
      "Build a small evaluation set"
    ]
  },
  {
    "id": "copilot-code-review-reporting-count-change",
    "date": "2026-12-11",
    "datePublished": "2026-12-14",
    "dateModified": "2026-12-14",
    "topic": "Productivity",
    "publisher": "GitHub",
    "art": "data",
    "title": "A drop in Copilot review counts may come from a reporting fix",
    "description": "GitHub changed two counters. Mark December 10 on a usage chart before interpreting a drop in code reviews or cloud-agent work.",
    "summary": "GitHub corrected an overlap that assigned code review activity to its cloud agent. It also changed review-session counting so that a review contributes once. GitHub says the corrections apply starting with reports for December 10.",
    "takeaway": "A team comparing weeks across the change could mistake a counting correction for a change in how developers work. Mark the boundary before using those figures in an adoption report.",
    "action": "Put the December 9 and December 10 exports side by side. Keep the original totals, label the counting change, and use a later pair of days if the question is whether usage rose under the same definition.",
    "caveat": "These changes concern the affected usage metrics. The size of a drop will depend on the team’s activity. The announcement does not quantify a correction for an individual organization.",
    "sourceTitle": "GitHub Changelog, December 11",
    "sourceUrl": "https://blog.github.com/changelog/2026-12-11-two-fixes-to-copilot-usage-reporting-ga/",
    "next": [
      "/news",
      "Read more AI product updates"
    ]
  },
  {
    id: 'ibm-aws-agents-enterprise-pilot',
    date: '2026-12-09', datePublished: '2026-12-14', dateModified: '2026-12-14',
    topic: 'Industry', publisher: 'IBM and AWS', art: 'agents',
    title: 'IBM and AWS plan certified agents for enterprise workflows',
    description: 'The partners announced a transformation group and plans for Marketplace agents. Here is one question to take to a vendor demonstration.',
    summary: 'On December 9, IBM and AWS announced a joint group pairing consulting and engineering teams with companies connecting AI agents to existing business systems. The partners say IBM-certified agents will be offered through AWS Marketplace and are being designed with auditability in mind.',
    takeaway: 'A purchasing team can ask for a demonstration of one ordinary exception. If an invoice is received twice, can a reviewer see both inputs, the proposed action and who approved it?',
    action: 'Bring two fictional copies of an invoice to the demo. Ask the vendor to flag the duplicate, hold the payment and show the reviewer what happened. Record the steps a person must still perform.',
    caveat: 'The announcement describes a partnership and planned offerings. Availability, price and demonstrated results depend on the specific agent and customer environment.',
    sourceTitle: 'Amazon and IBM announcement, December 9',
    sourceUrl: 'https://press.aboutamazon.com/aws/2026/12/ibm-and-aws-launch-new-transformation-group-to-help-enterprises-scale-certified-ai-agents-and-prepare-for-quantum-risks',
    next: ['/guides/design-an-ai-evaluation-loop','Build a three-case evaluation for an agent']
  },
  {
    id: 'cohere-transcribe-2-customer-calls',
    date: '2026-12-07', datePublished: '2026-12-14', dateModified: '2026-12-14',
    topic: 'Design & tech', publisher: 'Cohere', art: 'files',
    title: 'Cohere adds word timestamps to two open speech models',
    description: 'Transcribe 2 and its smaller Nano sibling let reviewers jump to the word that changed an order or appointment.',
    summary: 'Cohere released Transcribe 2 and Transcribe 2 Nano on December 7. Both offer timestamps for individual words and automatic language detection. Nano has 450 million parameters, making it an option worth testing where memory is limited.',
    takeaway: 'For a booking desk, the most useful improvement may be how quickly a reviewer can find a correction. A low average error rate can still hide the one wrong time that sends a customer to a closed office.',
    action: 'Record a fictional caller changing Tuesday at four to Thursday at four thirty. Check the final day and time, jump to the correction using the timestamp, and time how long verification takes on the target device.',
    caveat: 'Cohere reports benchmark results for its own evaluation. AI Superpower has not measured transcription accuracy, memory use or latency on the reader’s device.',
    sourceTitle: 'Cohere Transcribe 2 release notes, December 7',
    sourceUrl: 'https://docs.cohere.com/changelog/transcribe-2',
    next: ['/guides/startups-building-ai-tools','Try the voicemail and five-field answer key']
  }
];
