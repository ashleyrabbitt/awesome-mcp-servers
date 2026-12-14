export const december14News = [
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
