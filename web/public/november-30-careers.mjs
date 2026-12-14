const checkedAt = '2026-12-14';
function opening(id, employer, role, category, location, workMode, employmentType, url, description, requirements, tryThis) {
  return {id, employer, role, title: role + ' · ' + employer, group: 'jobs', kind: 'opening',
    category, location, workMode, employmentType, url, sourceUrl: url, sourceLabel: employer + ' careers',
    description, requirements, tryThis, date: checkedAt, tags: [category, location, workMode]};
}

export const newOpenings = [
  opening('volo-health-ai-engineer', 'VOLO Health', 'AI Engineer', 'Engineering', 'Jupiter, Florida', 'On-site', 'Not specified',
    'https://job-boards.greenhouse.io/volohealth/jobs/4272392009',
    'Work alongside internal teams to identify a useful AI feature and carry it through deployment. The role includes monitoring quality and controlling model costs.',
    ['On-site work in Jupiter.', 'A four-year degree in computer science or a related field and practical engineering experience.'],
    'Take a fictional support workflow and show how you would catch a wrong answer before it reaches a colleague.'),
  opening('volo-health-design-manager', 'VOLO Health', 'Product Design Manager', 'Design & UX', 'Jupiter, Florida', 'On-site', 'Not specified',
    'https://job-boards.greenhouse.io/volohealth/jobs/4449097009',
    'Lead designers and contribute hands-on mobile product work at a health technology company. Bring examples of your own decisions and a designer you helped develop.',
    ['Seven or more years in UX or product design, including mobile.', 'At least two years managing or formally mentoring designers.'],
    'Annotate a mobile screen before and after a design review. Explain which feedback changed the outcome.'),
  opening('voloridge-quant-research-intern-2027', 'Voloridge Investment Management', 'Quantitative Research Intern 2027', 'Research & data', 'Jupiter, Florida', 'On-site', '10-week internship',
    'https://job-boards.greenhouse.io/voloridgeinvestmentmanagement/jobs/4226247009',
    'Use statistics and machine learning with a quantitative research team. This is a ten-week route into applied modeling for students with substantial math training.',
    ['At least three years completed in a relevant undergraduate or graduate degree program.', 'Able to work on-site in Jupiter.'],
    'Use an open time-series dataset and show how holding out the latest dates changes the apparent accuracy of a prediction.'),
  opening('safari-deployment-engineer-manager', 'Safari AI', 'AI Deployment Engineer/Manager', 'Engineering', 'United States, with customer-site travel', 'Remote', 'Not specified',
    'https://job-boards.greenhouse.io/safariai/jobs/5275469007',
    'Bring computer-vision installations online at customer locations. The job combines field work, networking, camera checks and coordination with local teams.',
    ['Regular travel, sometimes at short notice.', 'Hands-on experience bringing hardware and networks into service.'],
    'Outline a site acceptance test, including how an installer would notice that a camera is pointed at the wrong area.'),
  opening('openai-education-adoption', 'OpenAI', 'Customer Education Adoption Lead', 'AI adoption & learning', 'San Francisco or New York City', 'Location-based', 'Not specified',
    'https://openai.com/careers/customer-education-adoption-lead-san-francisco/',
    'Help customer-facing teams get workplace learning programs into customers’ hands. The role connects education with account planning, adoption and measurement.',
    ['Experience working with customer or account teams on adoption.', 'Ability to translate learning programs into a repeatable plan for a customer.'],
    'Write a one-page launch plan for a customer workshop. Define who should attend and what observable behavior would show the learning stuck.'),

  opening('elevenlabs-devex', 'ElevenLabs', 'Developer Experience Engineer', 'Engineering', 'Global remote', 'Remote', 'Not specified',
    'https://elevenlabs.io/careers/d16a7ad6-ffbd-4655-8716-4872263f99ce/developer-experience-engineer',
    'Improve the path from an API developer’s first visit to a working integration. Look for friction in examples, documentation and developer tooling.',
    ['Hands-on development and the ability to communicate technical details.', 'Employer describes the role as globally remote.'],
    'Walk through a public quickstart, record the first point of confusion, and write a clearer example with the expected output.'),


  opening('elevenlabs-technical-support', 'ElevenLabs', 'Technical Customer Support Specialist', 'Customer success', 'Remote; confirm geographic eligibility with the employer', 'Remote', 'Contract',
    'https://elevenlabs.io/careers/f2bf078d-d104-4a7b-96fd-5187a550f4a0/technical-customer-support-specialist',
    'Troubleshoot voice-agent integrations and explain the resolution to customers. Recurring tickets can become documentation improvements or product feedback.',
    ['Two to three years in technical support, including B2B or enterprise experience.', 'Comfort with APIs, Python or JavaScript, and English-language support.'],
    'Write a sample ticket response for a voice agent that drops a call. Separate what the logs establish from what needs a follow-up question.')
];

