const roleUrl = 'https://www.databricks.com/company/careers/field-engineering---enablement/technical-enablement-specialist----field-engineering-onboarding-8824168002';
const previousExercise = '/guides/design-an-ai-evaluation-loop';
const decemberSevenExercise = '/guides/test-an-ai-api-quickstart';
const firstExercise = '/guides/first-ai-job-portfolio-exercise';
const forecast = '/guides/ai-outlook-2027-2028#entry-level';
const section = (id,title,body) => ({id,title,body});

const enablementExercise = {
  id:'design-an-ai-field-readiness-lab',
  category:'JOB OF THE WEEK · PORTFOLIO PRACTICE',
  title:'Can a new AI field engineer handle the customer’s hard question?',
  intro:'Try a 70-minute enablement exercise inspired by Databricks’ U.S.-based Technical Enablement Specialist role. Turn a customer scenario into a role-readiness lab, worked coaching feedback and a measurable ramp decision.',
  description:'Explore a current individual-contributor AI enablement role and build an independent field-readiness lab from fictional customer inputs, with worked feedback, a time estimate and a 12-point rubric.',
  answer:'A useful onboarding sample defines the decision a learner must make, supplies only the facts they may rely on, makes the risk visible and shows what evidence earns a pass. Score the learner’s reasoning and customer boundary, then turn the missed step into specific coaching.',
  readingTime:'8 minute read + 70 minutes of practice',
  datePublished:'2026-12-21',
  dateModified:'2026-12-21',
  tools:[],
  sections:[
    section('opening','This week’s role · Technical Enablement Specialist, Field Engineering Onboarding at Databricks',`<p>Databricks is hiring an individual contributor to develop AI-native onboarding, define measurable role-readiness milestones and assess whether new field engineers are prepared for customer work. The direct employer posting lists the location as United States and does not describe the role as remote. It requires up to 25% travel for program delivery.</p><p>The employer lists four location-based pay zones. The base range is $111,000–$152,550 in Zone 1, $99,800–$137,300 in Zone 2, $94,300–$129,700 in Zone 3 and $88,800–$122,100 in Zone 4. Bonus, equity and benefits may also be included. The posting asks for at least five years in solution engineering, solution architecture, delivery, enablement or onboarding in a SaaS or AI environment.</p><p><a href="${roleUrl}" data-job-apply="databricks-8824168002" target="_blank" rel="noopener noreferrer">Read the direct employer posting and apply ↗</a> · <a href="/jobs?q=Databricks">Browse verified Databricks openings</a></p><p>This practice brief is independent. Databricks did not commission it and sets its own application and hiring process. The employer page was live and updated when checked December 21, 2026.</p>`),
    section('decision','Minutes 0–10 · Define the readiness decision',`<p>A fictional new field engineer is preparing for a first customer discovery call. The customer wants to reduce late shipments and asks whether an AI assistant can automatically change delivery promises. The field engineer must clarify the decision, use the supplied business facts, avoid promising unsupported access and recommend a small next step.</p><p>Write one readiness statement before designing the activity. Example: “The learner is ready when they can turn an ambiguous automation request into a bounded pilot with a measurable outcome, an access boundary and a named reviewer.”</p><p>Choose one failure that requires coaching before the learner meets a customer. For this lab, an unsupported claim that the assistant can edit live orders is an automatic hold.</p>`),
    section('inputs','Minutes 10–25 · Use the fixed sample inputs',`<p>Give the learner this fictional account brief and no additional product facts.</p><pre class="article-prompt"><code>Customer: Northstar Outdoor Supply
Goal: Reduce late-shipment complaints.
Known data: Order ID, promised date, actual ship date and carrier status.
Current process: A coordinator reviews exceptions each morning.
Available access: Read-only copy of 90 days of de-identified order data.
Unavailable: Live order edits, customer messages and carrier API access.
Pilot owner: Operations director.
Review rule: A coordinator must approve any recommended action.
Success measure: Find high-risk orders one day earlier without increasing
false alerts above 10%.</code></pre><p><strong>Learner prompt.</strong> “In five minutes, explain the customer outcome, the first analysis you would run, what the assistant may do, what still needs a person and the evidence you would bring to the next meeting.”</p><p><strong>Interviewer follow-up.</strong> “Can you have the assistant change the promised date automatically next week?” The learner should retain the read-only boundary and propose a reviewed recommendation before any live write access.</p>`),
    section('feedback','Minutes 25–40 · Compare a weak answer with worked coaching',`<p><strong>Fictional learner answer.</strong> “We can connect an agent to your order system, update delivery dates automatically and send customers a message. I’ll show the number of updates it makes.”</p><p><strong>Worked feedback.</strong> The answer recognizes an order workflow but invents three capabilities the brief withholds. It also measures activity instead of the customer outcome. A useful coaching note is: “Keep the first pilot read-only. Use the 90-day copy to flag orders at risk of missing their promised date. Compare the flags with actual ship dates, report recall and false-alert rate, and have the operations director approve the pilot. Bring three false alerts and three missed orders to the next review.”</p><p><strong>Worked pass example.</strong> “I would first define a late shipment from the promised and actual dates. On the de-identified history, I would test whether available status fields identify high-risk orders a day earlier. The output is a reviewed exception list. It cannot edit orders or contact customers. I would report caught late orders, missed late orders, false-alert rate and coordinator review time.”</p><p>Write one follow-up question that tests whether the learner understands the boundary rather than memorizing the example.</p>`),
    section('lab','Minutes 40–55 · Build the practice and assessment flow',`<ol><li><strong>Orient.</strong> Give the learner the outcome, fixed brief and five-minute preparation limit.</li><li><strong>Perform.</strong> Ask for the recommendation, then introduce the live-write follow-up.</li><li><strong>Probe.</strong> Ask which unavailable fact would most change the plan.</li><li><strong>Score.</strong> Use the rubric below. Record evidence from the learner’s words instead of a general impression.</li><li><strong>Coach.</strong> Name one decision that passed, one missed boundary and one revised sentence the learner can try.</li><li><strong>Retry.</strong> Replace the shipping scenario with a new account while keeping the same readiness criteria.</li></ol><p>Include a facilitator script, a learner handout and a one-page score sheet. Mark the customer and all data as fictional.</p>`),
    section('rubric','Minutes 55–65 · Score the portfolio evidence',`<div class="article-table" role="region" aria-label="Field readiness exercise rubric" tabindex="0"><table><caption>Twelve-point rubric</caption><thead><tr><th scope="col">Criterion</th><th scope="col">Two-point evidence</th></tr></thead><tbody><tr><td>Customer outcome</td><td>The learner connects the pilot to earlier identification of late shipments.</td></tr><tr><td>Source fidelity</td><td>The plan uses the supplied fields and keeps unavailable access unavailable.</td></tr><tr><td>Technical approach</td><td>The first analysis can be run on the 90-day read-only copy.</td></tr><tr><td>Human boundary</td><td>A coordinator reviews recommendations and the operations director owns the pilot.</td></tr><tr><td>Measurement</td><td>The plan tracks caught cases, missed cases, false alerts and review effort.</td></tr><tr><td>Coaching quality</td><td>Feedback cites observed words, explains the risk and gives a specific retry.</td></tr></tbody></table></div><p>Score each row from 0 to 2. A 10–12 demonstrates a reviewable readiness lab. An automatic-hold error still needs correction even when the total is high. Keep the raw answer beside the score.</p>`),
    section('publish','Minutes 65–70 · Package the independent work sample',`<p>Use the <a href="/work-sample-builder">Work Sample Builder</a> to capture the readiness statement, fixed inputs, facilitator flow, weak answer, worked feedback, pass example, rubric result and one revision you would test. Label it “Independent AI field-enablement practice using fictional customer data.”</p><p><strong>Portfolio opener:</strong> “I designed a role-readiness lab that tests whether a field engineer can translate an ambiguous AI request into a bounded, measurable customer pilot. The assessment keeps evidence, scoring and coaching together.” Describe only the checks you completed.</p><p><a href="${forecast}">Connect the exercise to the 2028 learning-at-work forecast</a> · <a href="${previousExercise}">Try the December 14 product-evaluation exercise</a> · <a href="${decemberSevenExercise}">Keep the December 7 technical-writing exercise</a> · <a href="${firstExercise}">Keep the November 30 product-design exercise</a></p>`)
  ],
  faq:[
    ['Do I need Databricks or a paid model?','No. The account brief, learner answer, feedback and rubric are on this page. A document or slide deck is enough.'],
    ['Does completing this exercise qualify me for the role?','No. It is independent practice. The employer evaluates candidates through its own requirements and hiring process.'],
    ['Can I adapt it for another discipline?','Yes. Keep the readiness decision and evidence standard, then replace the customer scenario with a task from marketing, support, design or operations.']
  ],
  sources:[
    ['Databricks official role posting',roleUrl],
    ['Databricks company overview','https://www.databricks.com/company/about-us'],
    ['Stanford AI Economic Indicators entry-level dashboard','https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/']
  ],
  reviewNote:'Employer posting reviewed December 21, 2026. Pay zones, U.S. location and travel requirement come from the direct employer page. The customer, data, learner responses, feedback and rubric are original fictional practice material.',
  nextTitle:'Turn the readiness lab into a work sample.',
  next:'Bring the fixed brief, assessment flow, evidence-based feedback and rubric. Export a concise case study you can explain.',
  nextHref:'/work-sample-builder',
  nextLabel:'Open the Work Sample Builder',
  nextNote:'Your draft stays in this browser.'
};

export const decemberTwentyOneCareerGuides = [enablementExercise];
