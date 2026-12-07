const roleUrl = 'https://job-boards.greenhouse.io/togetherai/jobs/5271149007';
const previousExercise = '/guides/first-ai-job-portfolio-exercise';
const forecast = '/guides/ai-outlook-2027-2028#entry-level';
const leader = '/guides/ai-leaders-to-follow#chip-huyen';
const section = (id,title,body) => ({id,title,body});

const quickstartExercise = {
  id:'test-an-ai-api-quickstart',
  category:'JOB OF THE WEEK · PORTFOLIO PRACTICE',
  title:'Can a developer complete the task from your docs?',
  intro:'Try a 60-minute technical-writing exercise inspired by Together AI’s summer 2027 Developer Experience internship. Turn a fictional API note into a quickstart someone can run and verify.',
  description:'Explore a current technical-writing internship and build a tested API quickstart from fictional source material, with sample inputs, worked feedback, a time estimate and a 10-point rubric.',
  answer:'A useful technical-writing sample makes the source, assumptions and test evidence visible. Give the reader a copyable request, an expected response, one failure case and a short record of what you corrected.',
  readingTime:'7 minute read + 60 minutes of practice',
  datePublished:'2026-12-07',
  dateModified:'2026-12-07',
  tools:[],
  sections:[
    section('opening','This week’s role · Technical Writer Intern at Together AI',`<p>Together AI is hiring a Technical Writer Intern for its Developer Experience team in San Francisco. The employer describes a 12–14 week summer 2027 internship with cohort dates of May 17–August 6 or June 14–September 3. The estimated U.S. hourly rate is $41, with a housing stipend and benefits also listed. The application asks whether candidates can work four days per week in the San Francisco office.</p><p>Applicants must be enrolled in a bachelor’s or master’s program in computer science, technical communication or a related field and expect to graduate in December 2027 or later. The application requests one or two writing samples. Python or TypeScript, Git and interest in developer learning are relevant to the work.</p><p><a href="${roleUrl}" data-job-apply="togetherai-5271149007" target="_blank" rel="noopener noreferrer">Read the direct employer posting and apply ↗</a> · <a href="/jobs?stage=early">Browse early-career openings</a></p><p>This independent exercise was created for AI Superpower readers. Together AI sets its own application and hiring process.</p>`),
    section('source-note','Minutes 0–10 · Freeze the fictional source',`<p>Use this fictional endpoint. It is complete enough for the exercise and does not require an account.</p><pre class="article-prompt"><code>POST https://api.example.dev/v1/summaries
Headers:
  Authorization: Bearer $EXAMPLE_API_KEY
  Content-Type: application/json

JSON body:
  text        required string, maximum 5,000 characters
  max_words   optional integer, 10–100, default 40

200 response:
  {"summary":"...","word_count":37,"request_id":"req_demo_01"}

Errors:
  400 invalid input
  401 missing or invalid token
  429 rate limit reached</code></pre><p><strong>Flawed draft:</strong> “Send <code>{\"article\":\"your text\"}</code> to <code>/v1/summaries</code>. The API returns 201 when the summary is ready.”</p><p>Mark every claim that disagrees with the source. Keep a separate list of anything the source leaves unresolved.</p>`),
    section('write','Minutes 10–30 · Write a runnable quickstart',`<p>Write the smallest complete path from prerequisite to verified result. Use curl or Python. Include the base URL, authorization header, JSON content type, the required <code>text</code> field and an optional <code>max_words</code> value. Show the expected 200 response.</p><p><strong>Editorial reference request.</strong></p><pre class="article-prompt"><code>curl https://api.example.dev/v1/summaries \
  -X POST \
  -H "Authorization: Bearer $EXAMPLE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"A short fictional paragraph to summarize.","max_words":40}'</code></pre><p>Add one sentence explaining where the placeholder token comes from in a real product. Label this example endpoint and token as fictional.</p>`),
    section('review','Minutes 30–45 · Apply the worked feedback',`<p>Review your draft as a developer who has only this page.</p><ul><li><strong>Blocker:</strong> the flawed draft omits authorization, so the request would return 401.</li><li><strong>Blocker:</strong> <code>article</code> is unsupported. The required field is <code>text</code>.</li><li><strong>Incorrect result:</strong> success is 200, not 201.</li><li><strong>Missing verification:</strong> confirm that <code>summary</code>, <code>word_count</code> and <code>request_id</code> appear, and that the summary stays within the requested 40 words.</li><li><strong>Useful failure check:</strong> remove the token once and document the expected 401 response.</li></ul><p>Revise the quickstart and retain the before-and-after versions. Record any step you could not execute because the endpoint is fictional.</p>`),
    section('rubric','Minutes 45–55 · Score the evidence',`<div class="article-table" role="region" aria-label="Technical writing exercise rubric" tabindex="0"><table><caption>Ten-point rubric</caption><thead><tr><th scope="col">Criterion</th><th scope="col">Two-point evidence</th></tr></thead><tbody><tr><td>Accuracy</td><td>Method, path, field names, limits and 200 status match the source.</td></tr><tr><td>Completeness</td><td>Prerequisite, authorization, request, response and one error appear.</td></tr><tr><td>Runnable format</td><td>The example is copyable and placeholders are clearly named.</td></tr><tr><td>Verification</td><td>The reader can check the output fields, word limit and 401 failure.</td></tr><tr><td>Reader clarity</td><td>The sequence is easy to follow and unresolved details stay visible.</td></tr></tbody></table></div><p>Score each row from 0 to 2. A score of 8–10 is ready for a peer review. A lower score identifies the exact section to revise. The score measures this practice sample.</p>`),
    section('publish','Minutes 55–60 · Package the work sample',`<p>Use the <a href="/work-sample-builder">Work Sample Builder</a> to capture the audience, source note, flawed draft, corrected quickstart, review checks and one unresolved question. Export one page with a clear label: “Independent technical-writing practice using a fictional API.”</p><p><strong>Portfolio opener:</strong> “I turned an inconsistent API note into a copyable quickstart, identified three blockers and added checks for the success response and an authentication failure.” Describe only the checks you actually ran.</p><p><a href="${leader}">Read Chip Huyen on production AI engineering</a> · <a href="${forecast}">Follow the 2027 entry-level evidence watchlist</a> · <a href="${previousExercise}">Try the November 30 product-design exercise</a></p>`)
  ],
  faq:[
    ['Do I need an API key or paid model?','No. The endpoint and token are fictional. You can complete the writing and review exercise in a text editor.'],
    ['Does this exercise count as a Together AI application?','No. It is independent practice. Follow the employer’s application instructions and submit only work you can explain.'],
    ['Can I use Python instead of curl?','Yes. Preserve the same method, path, headers, body fields, expected response and failure check.']
  ],
  sources:[
    ['Together AI official internship posting',roleUrl],
    ['Together AI documentation', 'https://docs.together.ai/docs/introduction'],
    ['Chip Huyen: Building LLM applications for production','https://huyenchip.com/2023/04/11/llm-engineering.html']
  ],
  reviewNote:'Employer posting reviewed December 7, 2026. Pay, location, dates and eligibility come from the direct posting. The API, inputs, feedback and rubric are original fictional practice material.',
  nextTitle:'Turn the quickstart into a work sample.',
  next:'Bring the source note, corrected draft and checks you completed. Export a concise case study you can discuss.',
  nextHref:'/work-sample-builder',
  nextLabel:'Open the Work Sample Builder',
  nextNote:'Your draft stays in this browser.'
};

export const decemberCareerGuides = [quickstartExercise];

