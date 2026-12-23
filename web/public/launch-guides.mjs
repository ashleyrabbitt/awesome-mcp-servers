import {strategyGuides} from './launch-strategy.mjs';
import {launchFinder,launchPlan,launchReference,setupLaunchFinder} from './launch-reference.mjs';
import {escapeHTML as e} from './catalog.mjs';

const base = '/where-to-launch';
const sources = {
  hunt: ['Product Hunt submission access', 'https://help.producthunt.com/en/articles/479557-how-to-post-a-product'],
  page: ['Product Hunt page requirements', 'https://help.producthunt.com/en/articles/17834537-4-build-your-product-page'],
  promoting: ['Product Hunt promotion rules', 'https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid'],
  relaunch: ['Product Hunt relaunch criteria', 'https://help.producthunt.com/en/articles/17734411-7-relaunch-your-product'],
  hn: ['Show HN eligibility', 'https://news.ycombinator.com/showhn.html'],
  hnRules: ['Hacker News guidelines', 'https://news.ycombinator.com/newsguidelines.html'],
  reddit: ['Reddit spam policy', 'https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam'],
  release: ['GitHub releases', 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository'],
  chrome: ['Chrome Web Store publishing', 'https://developer.chrome.com/docs/webstore/publish/'],
  apple: ['Apple TestFlight', 'https://developer.apple.com/testflight/'],
  google: ['Google Play testing tracks', 'https://support.google.com/googleplay/android-developer/answer/9845334?hl=en'],
  beta: ['BetaList startup submissions', 'https://betalist.com/submissions/new'],
  next: ['Launching Next submissions', 'https://www.launchingnext.com/submit/'],
  links: ['Google Search policies on links', 'https://developers.google.com/search/docs/essentials/spam-policies#link-spam'],
  analytics: ['Google Analytics campaign URLs', 'https://support.google.com/analytics/answer/10917952?hl=en'],
  forms: ['Mailchimp signup forms', 'https://mailchimp.com/help/about-signup-form-options/'],
  sandbox: ['Stripe payment testing', 'https://docs.stripe.com/testing']
};

// Each guide pairs a distribution decision with a specific, observable outcome.
const guides = [
  ...strategyGuides,
  {
    id:'ai-tools', group:'Product', name:'AI tools and agents',
    title:'Launch an AI tool with a test anyone can repeat',
    description:'Give first users a sample, an answer key and a difficult case. Show what a person still needs to check before putting the tool to work.',
    steps:[
      ['Choose the person who can spot a mistake.', 'Start with practitioners who already do the task. For a meeting assistant, ask a project lead to try your sample before you submit it to an AI directory. Show the starting transcript and the resulting task list together.'],
      ['Set up three small trials.', 'Write one clear request, one with missing details and one that contradicts itself. Save the expected result for each. Record the version, settings and time spent fixing mistakes so another person can repeat the trial.'],
      ['Mark the handoff.', 'Show what the tool can read, what it can change and who approves the change. Use a preview or sandbox for the public example. Provide a reset link so the next person starts with the same sample.']
    ],
    example:'Sam says “I might call Friday.” Priya agrees to send the estimate by Thursday. A useful task list assigns the estimate to Priya and leaves Sam’s call unconfirmed. It sends nothing.',
    measure:'Count trials that produce the right tasks without an invented owner or deadline. If one fails, make that failure visible in the demo and review the instructions before inviting more users.',
    action:['Plan five agent tests','/agent-launch-planner'], links:['/ai-tasks/evaluate-model-outputs','/tool-tests']
  },
  {
    id:'developer-tools', group:'Product', name:'Developer tools',
    title:'Get a developer from a clean install to a result',
    description:'Use a reproducible GitHub release, a tiny example and a recovery step to find the exact point where developers get stuck.',
    steps:[
      ['Start with a release people can identify.', 'If your project lives on GitHub, tag the version and draft release notes that explain supported runtimes, changes and migration steps. Link to that version from the announcement.'],
      ['Run from a clean environment.', 'Start without your local settings or saved credentials. Include a tiny input file, the command to run and a short expected output. If a service key is required, explain how to use a test environment and what it costs.'],
      ['Choose the next audience.', 'Give a few maintainers the quickstart. Watch where they leave the page to search for help. Fix the most common interruption before posting a working project to Show HN.']
    ],
    example:'A calendar importer ships with three fictional events. Two share the same ID. The quickstart shows two imported events, one duplicate skipped and a command to remove both test events.',
    measure:'Record the time from opening the instructions to reproducing the output. Separate installation failures from unexpected results so the next fix has an owner.',
    action:['Check Show HN fit',base+'/show-hn'], sources:['release','hn']
  },
  {
    id:'mobile-apps', group:'Product', name:'Mobile apps',
    title:'Test a mobile app before its store debut',
    description:'Recruit a small beta through TestFlight or Google Play, observe the first session and test what happens when someone returns.',
    steps:[
      ['Choose the right test group.', 'Use TestFlight for an Apple beta or a suitable Google Play test track for Android. Check the current review and account requirements before promising a date. Ask testers to include their phone model, OS and build number with feedback.'],
      ['Give testers a goal, then put the phone down.', 'Watch someone install the app, decline an optional permission and finish a task. Avoid describing the taps. Note any point where a person needs help to continue.'],
      ['Come back tomorrow.', 'Ask the tester to leave the app, reopen it later and find the item they made. Repeat on a slow connection. Use the successful flow to choose the screenshots on your store page.']
    ],
    example:'For a pantry app, add oats without using the camera. Close the app. The next morning, find the oats and update the quantity. Can the tester do both without starting over?',
    measure:'Compare successful installs, first tasks and return visits by build. Investigate a crash or lost entry before inviting a larger group.',
    action:['Plan the release',base+'/checklist'], sources:['apple','google']
  },
  {
    id:'saas', group:'Product', name:'SaaS products',
    title:'Launch a SaaS trial people can finish',
    description:'Help a small team reach a useful result during its first session, then check the path from that result to a paid account.',
    steps:[
      ['Recruit a pair with different jobs.', 'For a team product, invite a person who does the work and one who reviews it. Ask each to describe the last handoff that stalled. Build the demo around one of those handoffs with fictional data.'],
      ['Give the user something to take away.', 'Create a sample workspace with a near-finished task. Let a visitor edit and export a result before asking them to import a full contact list or invite their entire team.'],
      ['Rehearse the billing decision.', 'Show the trial end date, price, billing period and cancellation path before a paid step. In a payment sandbox, check success, decline, retry, cancellation and the access that remains afterward.']
    ],
    example:'A proposal tool opens on a draft for an example client. The estimator changes a quantity and previews the PDF. The reviewer checks the new total and sends back a note in the sample workspace.',
    measure:'Count how many new workspaces reach a reviewed proposal. If people export but never invite a reviewer, check whether they understand the permissions and cost of adding a seat.',
    action:['Compare proposal tools','/ai-tasks/build-a-sales-proposal'], sources:['sandbox']
  },
  {
    id:'chrome-extensions', group:'Product', name:'Chrome extensions',
    title:'Explain a Chrome extension at the point of use',
    description:'Prepare a Chrome Web Store submission that shows what changes on a page, why permissions matter and how to undo an action.',
    steps:[
      ['Choose a page you can show publicly.', 'Use a sample page you control. Capture the same browser window before and after the extension runs. Crop out private bookmarks, profile icons and unrelated tabs.'],
      ['Walk through the permissions.', 'Check each requested permission against the feature that needs it. Remove unused access. Explain what leaves the browser, where data goes and how a user can clear it. Match that explanation to your privacy disclosures.'],
      ['Rehearse the store handoff.', 'Upload your package in the Chrome Developer Dashboard. Complete the listing, privacy and distribution sections. Test a new browser profile and a page where the feature cannot run. Leave time for review.']
    ],
    example:'A reading aid highlights long sentences on a sample article. A second click clears the marks. A third image shows how to pause the feature for one site.',
    measure:'Ask testers to enable the feature and undo it unaided. If the first action works but the second fails, improve the control before recording more promotional footage.',
    action:['Write the demo script','/founder-launch-studio'], sources:['chrome']
  },
  {
    id:'side-projects', group:'Product', name:'Side projects',
    title:'Give a weekend project its first small audience',
    description:'Choose a community you can support, bound the first release and make a decision about the next weekend of work.',
    steps:[
      ['Pick one recurring annoyance.', 'Ask someone to show how they solved it last time. Note the workaround and the part they would gladly skip. Keep the smallest version that removes that step.'],
      ['Set a support boundary.', 'Choose an audience you can respond to this week. Publish the supported inputs, limits and a way to report trouble. If hosting or model calls cost money, set a usage cap and test what happens at the limit.'],
      ['Invite the right kind of feedback.', 'Start with people who asked to try it. For a wider audience, check a relevant directory or a community thread that welcomes projects. Ask whether people would use it for the same task next week.']
    ],
    example:'A volunteer coordinator pastes a fictional roster and gets a printable sign-in sheet. The tool supports one event at a time. Someone asks for a second page when the roster exceeds 25 people.',
    measure:'Find out who came back with a second roster. If repeat users keep asking for a longer sheet, add that before building accounts or calendars.',
    action:['Choose a directory',base+'/directories'], sources:['reddit','next']
  },
  {
    id:'product-hunt', group:'Channel', name:'Product Hunt',
    title:'Build a Product Hunt page around a visible result',
    description:'Prepare a direct link, gallery and first comment. Invite people to test a real feature and leave useful feedback.',
    steps:[
      ['Check posting access early.', 'Use a personal account and check your access before announcing a date. Product Hunt allows makers to submit their own products. Open a draft with a direct link to a page where someone can use or download the product.'],
      ['Give each image a job.', 'Prepare the product name, tagline, description, logo, launch tags and your role. Include at least one gallery image. Try a sequence showing the result, the starting material and the editing step. Preview it at phone size.'],
      ['Stay for the conversation.', 'In your first comment, explain what you built and where feedback would help. Invite interested people to try the demo. Product Hunt prohibits soliciting or rewarding votes. Respond to questions and add recurring answers to your own page.']
    ],
    example:'For a tool that turns support notes into release notes, show the final announcement first. Then show three fictional tickets and the edit that keeps a private detail out of the published draft.',
    measure:'Track how many visitors finish the sample. If people ask what the product does after seeing the gallery, change the opening image and tagline.',
    action:['Browse Product Hunt picks','/product-hunt-picks'], sources:['hunt','page','promoting']
  },
  {
    id:'show-hn', group:'Channel', name:'Show HN',
    title:'Decide whether your project belongs on Show HN',
    description:'Check whether people can try your work, learn from your technical choices and ask you questions directly.',
    steps:[
      ['Check the format.', 'Show HN is for substantial work you made yourself that people can try. A signup page or newsletter alone does not qualify. If the product is still a waitlist, return when the core experience works.'],
      ['Remove a barrier.', 'Open the link in a clean browser. Offer a sample file, a live sandbox or a short local setup path. Make it clear which parts need credentials, a paid account or special hardware.'],
      ['Write the post yourself.', 'Use the Show HN prefix and describe what someone can try. Hacker News asks people to write their own posts and comments, and prohibits automated posting. Discuss a decision or limitation in your own words. Never coordinate votes or comments.']
    ],
    example:'A useful demo for a visual diff tool could ship with two small reports. One contains a shifted chart and a changed total. A reader can inspect both differences without uploading a file.',
    measure:'Look for independent reproductions and precise failure reports. When an issue is fixed, explain the change in the relevant thread and add the case to your tests.',
    action:['Prepare a reproducible release',base+'/developer-tools'], sources:['hn','hnRules']
  },
  {
    id:'reddit', group:'Channel', name:'Reddit communities',
    title:'Find out if a Reddit community welcomes your project',
    description:'Read local rules, recognize when to skip a post and ask a question that members can answer without leaving the conversation.',
    steps:[
      ['Start with the community rules.', 'Read the sidebar, pinned threads and recent moderator guidance. Look for restrictions on promotion, surveys, links and AI-generated material. If promotion is prohibited, skip it. Ask moderators first if the rules are unclear.'],
      ['Make the lesson useful on its own.', 'Where sharing is welcome, explain your connection to the product. Describe the problem, one attempt that failed and what you changed. Include enough detail for members to use the lesson without clicking a link.'],
      ['Keep participation voluntary.', 'Avoid mass cross-posting, unsolicited messages and requests for votes. Respect a removal. Reply to questions where they were asked and invite a private conversation only when the other person wants one.']
    ],
    example:'In an approved feedback thread for teachers, a timetable maker could show how a half-day schedule broke an import. Ask which other calendar exceptions to include. Keep student records out of the example.',
    measure:'Write down specific tasks or missing cases that members identify. Use those ideas to improve the next test without turning commenters into a mailing list.',
    action:['Turn feedback into themes','/ai-tasks/categorize-customer-feedback'], sources:['reddit']
  },
  {
    id:'directories', group:'Channel', name:'Write a directory listing',
    title:'Choose a launch directory by the people it serves',
    description:'Compare AI Superpower, BetaList and Launching Next. Prepare a clear listing and check which sources send people who use the product.',
    steps:[
      ['Look at the last ten listings.', 'On each site, count how many products serve a similar buyer. For AI tools, agents or MCP servers, try AI Superpower’s free review queue. Explore BetaList for early adopters or Launching Next for a general startup audience. Launching Next offers free submission and optional paid consideration. Check current terms before committing.'],
      ['Write one specific listing.', 'Name the user, the input and the visible result. Link directly to the product. Show a sample with permission, explain pricing and acknowledge a limitation. Save the public URL and receipt so you can correct the listing later.'],
      ['Review the value of the placement.', 'Distinguish a free submission, paid visibility and an editorial recommendation. Avoid bulk backlink packages. Google flags low-quality directory links and excessive exchanges intended to influence rankings.']
    ],
    example:'A studio manager drops in a fictional booking sheet, finds double bookings and exports a conflict report. The calendar stays untouched until the manager resolves each conflict.',
    measure:'For each directory, record the publication date, referred visitors and completed sample tasks over the same interval. Compare cost per completed task where there was a fee.',
    action:['Submit a free listing','/submit'], links:['/listing-policy','/maker'], sources:['beta','next','links']
  },
  {
    id:'waitlist', group:'Timing', name:'Build a waitlist',
    title:'Turn a waitlist into a small pilot',
    description:'Test the promise on your signup page, invite the first group and learn whether those people can actually use the product.',
    steps:[
      ['Offer a specific invitation.', 'State who the beta is for, the task it supports and when people can expect to hear from you. Ask for an email address and one optional question about their current workaround. Keep newsletter signup a separate choice.'],
      ['Test the whole signup.', 'Join from a phone with your own address. Check that the confirmation explains what happens next and how to leave. Submit twice and make sure the same person will receive only one invitation.'],
      ['Choose a manageable first group.', 'Decide how many people you can help personally this week. Invite a small mix of users with different workarounds. Give each the same sample and one way to report where they got stuck.']
    ],
    example:'“Join the first test for freelance designers who quote revisions. We’ll send one invitation on Friday with a fictional brief. You’ll need about ten minutes to turn it into a change order.”',
    measure:'Compare invitations delivered, first attempts and completed drafts. If invitations convert to starts but drafts stall, fix the first session before opening the next group.',
    action:['Make a quick demo','/founder-launch-studio'], sources:['forms','beta']
  },
  {
    id:'demo', group:'Timing', name:'A one-minute demo',
    title:'Record the minute that answers a buyer’s question',
    description:'Plan five shots, show an honest before and after, add readable captions and test the final handoff to your sample.',
    steps:[
      ['Open on a decision.', 'Use the first seven seconds to ask a real customer question over the finished result. Spend the next nine showing the starting material. Use sample data, hide notifications and close unrelated windows.'],
      ['Show the action in context.', 'Spend about 23 seconds performing one change and 13 seconds checking the outcome. Leave the cursor still at the moment that matters. Disclose edits that shorten processing time and show where a person corrects an error.'],
      ['Leave time for the next step.', 'Use the final eight seconds to point to the same sample. Correct captions, replay the video muted on a phone and test the destination signed out. Keep the original recording so you can update just the changed step later.']
    ],
    example:'“Which three orders missed pickup?” Open a fictional dispatch log, filter by overdue pickup, and check that a cancelled order stays out of the result. End with a link to try the same log.',
    measure:'Ask a new viewer to repeat the action without opening the video a second time. If they hesitate at the filter, replace that shot before extending the whole recording.',
    action:['Build the five-shot script','/founder-launch-studio'], links:['/comparisons/product-demo-tools','/ai-tasks/make-content-accessible']
  },
  {
    id:'onboarding', group:'Timing', name:'The first follow-up',
    title:'Write the next email around the step someone missed',
    description:'Design a small onboarding sequence for people who requested it, with a different message after the first task is complete.',
    steps:[
      ['Separate two audiences.', 'Use a clear event such as exporting a first draft. In your email tool, distinguish people who deliberately joined and have yet to export from those who finished. Check for unsubscribes and test accounts before each send.'],
      ['Give each group one action.', 'For someone who stalled, reopen the sample at the next step and name the time it should take. For someone who finished, explain how to reuse their saved work. Let the person reply to a monitored inbox.'],
      ['Test the exit.', 'Run your own test accounts along both paths. Finish the sample just before the reminder is due. Check that the reminder stops, the right email arrives and the link works after the session expires.']
    ],
    example:'A person who has a draft might read “Your sample estimate is ready. Open Preview and check the total before exporting.” Someone who already exported might read “Duplicate your sample to price a second project.”',
    measure:'Track the next completed action among recipients of each message. If the links receive clicks but the action stalls, follow the link on a phone from a signed-out state.',
    action:['Plan an automated handoff','/comparisons/automation-platforms'], links:['/workflow-lab']
  },
  {
    id:'measurement', group:'Timing', name:'Launch results',
    title:'Find the launch channel that brings people back',
    description:'Compare referrals, completed tasks and repeat use with a worked example. Decide which channel deserves a second test.',
    steps:[
      ['Define a useful visit first.', 'Choose an event that reflects value, such as saving a checked draft. Decide how you will count each person once. Use the same time window for each channel and separate internal tests from public visits.'],
      ['Label links you control.', 'For an email, you could add ?utm_source=beta_list&utm_medium=email&utm_campaign=first_release to a clean landing page URL. Use consistent spelling. Keep personal data out of URLs. Where a platform requires a direct link, use available referral data instead.'],
      ['Compare like with like.', 'Divide people completing the task by unique visitors for that channel. Check how many completers come back within seven days. Mark unattributed visits separately and wait until every group has had the same seven-day opportunity.']
    ],
    example:'In a fictional week, a directory sends 80 visitors and 8 finish a draft. Email sends 20 and 6 finish. The directory contributes more finished drafts. The email group has the higher completion rate, 30% versus 10%.',
    measure:'See which group returns. With small samples, repeat the test before moving money. If you have no reliable visitor count, report completed tasks and leave the rate unknown.',
    action:['Compare chart tools','/ai-tasks/turn-a-spreadsheet-into-a-chart'], links:['/maker'], sources:['analytics']
  },
  {
    id:'relaunch', group:'Timing', name:'Relaunch a product',
    title:'Decide when an update deserves another launch',
    description:'Use the last round of feedback to show what users can do now, reconnect with early testers and update your listing.',
    steps:[
      ['Locate a previously blocked task.', 'Choose a problem that stopped an early user. Run the same sample through both versions. Record the old limitation and the new outcome. Save the exact build numbers and settings.'],
      ['Pick the right announcement.', 'A substantial new capability or platform may fit another Product Hunt launch. Its relaunch review depends on the timing and scope of the change. Check the current criteria and use the existing product URL. A small fix can go in the release notes.'],
      ['Close the loop with testers.', 'Invite people who asked for an update to retry the original task. Correct outdated screenshots, access requirements and pricing on existing listings. Include migration steps if the new version changes saved work.']
    ],
    example:'The first version exported only the current month. The new version combines twelve months into a single report. A side-by-side demo shows that the annual total matches the twelve originals.',
    measure:'Count how many returning testers finish the formerly blocked task. If exports succeed but formulas disappear, document the limitation and make preserving formulas the next test.',
    action:['Update a listing in Maker Desk','/maker'], links:['/launches'], sources:['relaunch','release']
  }
];

// Keep the original 1–13 identifiers stable when inserting new phases.
const checkGroups = [
  ['Two to four weeks before', 14, [
    'Draft a tagline of 60 characters or fewer and ask a tester to explain it back.',
    'Match each of three customer benefits to a screenshot, measured result or approved quote.',
    'Describe the real problem that led you to build the product.',
    'Check account access, moderation rules, queue dates and any required badge.',
    'Choose a weekly listing or community and a separate demo day you can support.'
  ]],
  ['Before you announce', 1, [
    'State who the product helps and what they can finish in one visit.',
    'Open the public link signed out on a phone and a computer.',
    'Complete the sample using a keyboard and check the labels on every step.',
    'Confirm pricing, trial limits, permissions and a working support address.',
    'Replace real customer information in the sample, screenshots and video.',
    'Check that a failed attempt can be retried without duplicate work or charges.'
  ]],
  ['Test your product and media', 19, [
    'Time a fresh signup and the first result. Try for one minute to join and five to finish the sample.',
    'Confirm your analytics goal, error alerts, usage limits and response to a traffic spike.',
    'Export several logo sizes, a favicon and four to six screenshots showing outcomes.',
    'Play the 30–90 second demo muted and verify that its captions explain the action.',
    'Give the landing page one main action and test the confirmation or invitation email.'
  ]],
  ['Invite your audience', 24, [
    'Share the confirmed time with people who opted in and preview any launch offer and expiry.',
    'Prepare a short request for feedback. Remove requests for votes and incentives for reviews.',
    'Prepare your own channel-specific remarks, including a maker comment for Product Hunt if relevant.'
  ]],
  ['On launch day', 7, [
    'Read the channel rules and confirm that the submission fits.',
    'Preview the listing, including the first image and the destination link.',
    'Record the publication URL, date and first task you want to measure.',
    'Assign a person to answer questions and document unexpected behavior.'
  ]],
  ['Within 48 hours', 27, [
    'Check the support inbox and public threads. Aim to respond within an hour during staffed periods.',
    'Ask new users who requested follow-up what almost stopped them from finishing.',
    'Ask for permission before using feedback publicly. Correct any outdated directory listings.',
    'Schedule a short account of what you learned and one change you will test next week.'
  ]],
  ['After one week', 11, [
    'Count completed tasks and repeat visits by source, keeping unknowns separate.',
    'Group the questions by where people got stuck. Reproduce the most common problem.',
    'Test one improvement with the same input. Update the demo and close the loop with testers.'
  ]]
];
const totalChecks = checkGroups.reduce((sum,[,,rows])=>sum+rows.length,0);
const kit = [
  ['Build the first version','Base44 and Lovable','Create the same client portal and check what a second client can see.','/comparisons/app-builders'],
  ['Check an agent’s answers','Braintrust, LangSmith, DeepEval and Ragas','Try a case with a known answer and another with missing evidence. Can a reviewer trace an error?','/ai-tasks/evaluate-model-outputs'],
  ['Explain the product','Screen Studio, Descript and Guidde','Change one step after recording. Time how long it takes to publish the corrected demo.','/comparisons/product-demo-tools'],
  ['Prepare the campaign','Canva and Adobe Firefly','Adapt one approved graphic for a phone and a desktop. Check the product name and legibility.','/comparisons/campaign-visuals'],
  ['Schedule launch posts','SocialBee, ContentStudio, Publer and CoSchedule','Move a release back a day. Check the new times and approvals across every scheduled channel.','/ai-tasks/plan-a-social-campaign'],
  ['Handle a new signup','Tines, n8n and Make','Submit a sample request twice. Check that the team sees one handoff and can trace any retry.','/comparisons/team-automation'],
  ['Learn from feedback','Chattermill, Thematic, Canny and Enterpret','Give each tool the same notes. Can you trace a suggested fix to the relevant customer comment?','/ai-tasks/categorize-customer-feedback'],
  ['Report the result','LivelyChart, Graphy, ChartPixel and Infogram','Build a chart comparing visits with completed tasks. Check the denominator behind each percentage.','/ai-tasks/turn-a-spreadsheet-into-a-chart']
];
const workshopPath=base+'/product-photo-workshop';
const pages = new Map([
  [workshopPath,{title:'Launch a product photo workshop with five tools',description:'Build a sample photo, signup form, landing page and social invitation. Use the calculator to measure signups and attendance for a small online workshop.'}],
  [base,{title:'Where to launch your product',description:'Find a launch channel for your audience. Get practical guides for AI tools, mobile apps, developer products and more, plus a free launch checklist.'}],
  [base+'/checklist',{title:'Product launch checklist',description:`Track ${totalChecks} checks from first demo through launch week. Test the public experience, prepare your listing and follow up on early feedback.`}],
  ['/best',{title:'Best tools for a product launch',description:'Compare tools for building, testing and promoting a product. Use the same task to judge each option and find alternatives to your current setup.'}],
  ...guides.map(g=>[base+'/'+g.id,g])
]);
export const launchGuideRoutes = [...pages.keys()];
export function launchGuideMeta(path) {
  const page = pages.get(path);
  return page ? {title:page.title,description:page.description} : null;
}

const names = {
  '/ai-tasks/evaluate-model-outputs':'Evaluate model outputs','/tool-tests':'See completed tests',
  '/listing-policy':'Read the listing policy','/maker':'Open Maker Desk','/comparisons/product-demo-tools':'Compare demo tools',
  '/ai-tasks/make-content-accessible':'Make content accessible','/workflow-lab':'Plan a workflow','/launches':'Browse launches'
};
const link = (href,label) => '<a href="'+e(href)+'">'+e(label)+'</a>';
const button = (href,label) => '<a class="button" href="'+e(href)+'">'+e(label)+'</a>';
const kitNav = () => `<nav class="lg-nav" aria-label="Launch resources">${link('/launches','Explore launches')}${link(base,'Where to launch')}${link(base+'/checklist','Launch checklist')}${link('/best','Best tools')}${link('/launch-lab','Launch Lab')}${link('/submit','Submit a tool')}</nav>`;
const workshopLink=()=>`<p class="lg-project-link">Try a complete project. ${link(workshopPath,'Launch a product photo workshop with five tools')}</p>`;
function hub() {
  const guideLink=g=>link(base+'/'+g.id,g.name);
  return `<div class="lg-intro"><div><h1>Where to launch your product</h1><p>Find an audience for your first release, compare costs and save a shortlist of places to share your work.</p>
    <div class="lg-options">${button(base+'#platforms','Compare launch sites') }${link(base+'#launch-tools','Explore launch tools')}</div></div>
    <aside><h2>Ready to go live?</h2><p>Run ${totalChecks} checks before, during and after launch. Keep your progress or print a copy.</p>${button(base+'/checklist','Open the checklist')}</aside></div>
    <div class="lg-start">${strategyGuides.map((g,i)=>`<div><span>0${i+1}</span>${guideLink(g)}</div>`).join('')}</div>
    <div class="lg-index">${[['Product','What are you building?'],['Channel','Where will you share it?'],['Timing','What comes next?']].map(([group,title])=>
      `<section><h2>${title}</h2><ul>${guides.filter(g=>g.group===group).map(g=>`<li>${guideLink(g)}</li>`).join('')}${group==='Channel'?`<li>${link('/launches','This week on AI Superpower')}</li><li>${link('/best','Best tools for a launch')}</li>`:''}${group==='Timing'?`<li>${link(base+'/checklist','Launch checklist')}</li>`:''}</ul></section>`
    ).join('')}</div>
    ${launchFinder()}
    <section class="lg-band"><div><h2>Start with one short demo</h2><p>Turn a customer question into five shots and a launch email in Founder Launch Studio.</p></div>${button('/founder-launch-studio','Write a free script')}</section>
    <div class="lg-example-link">${workshopLink()}</div>
    <section class="lg-example-link"><h2>Can a buyer see the result you promise?</h2><p>Show the input, the result and one limitation. The Maker Launch Evidence Kit includes editable listings, a demo storyboard and a workbook to track first use. Purchasing has no effect on directory acceptance or ranking.</p><p>${link('https://wealthexperiment.live/kits/maker-launch-evidence/?utm_source=aisuperpower&utm_medium=referral&utm_campaign=fieldkits','Preview the Maker Launch Evidence Kit · $29 once →')}</p></section>`;
}

function guide(g) {
  const plan=launchPlan(g.id);
  const resourceLinks=(g.sources||[]).map(key=>sources[key]);
  return `<article><div class="lg-lead"><h1>${e(g.title)}</h1><p>${e(g.description)}</p>
    ${plan?`<div class="lg-options">${link(base+'/'+g.id+'#launch-plan','Jump to the plan') }${link(base+'/'+g.id+'#platforms','Compare platforms') }${link(base+'/'+g.id+'#questions','FAQs')}</div>`:''}</div>
    <div class="lg-split"><div><ol class="lg-steps">${g.steps.map(([title,body])=>`<li><h2>${e(title)}</h2><p>${e(body)}</p></li>`).join('')}</ol></div>
    <aside><h2>Try this example</h2><p>${e(g.example)}</p><h2>What to measure</h2><p>${e(g.measure)}</p>
    ${button(g.action[1],g.action[0])}${(g.links||[]).map(path=>link(path,names[path])).join('')}</aside></div>
    ${plan}${launchReference(g.id,resourceLinks)}</article>`;
}
function best() {
  return `<div class="lg-lead"><h1>Best tools for a product launch</h1><p>Pick the job that takes the most time. Use these editorial shortlists to test two options with the same input. Keep the one that gets you to a result you can approve within budget.</p>
    <div class="lg-options">${link('/alternatives','Find alternatives')}${link('/comparisons','Compare tools')}${link('/ai-tasks','Browse all tasks')}</div></div>
    ${workshopLink()}
    <div class="lg-kit">${kit.map(([title,tools,trial,path])=>`<section><div><h2>${link(path,title)}</h2><strong>${e(tools)}</strong></div><p>${e(trial)}</p></section>`).join('')}</div>
    <section class="lg-band"><div><h2>Which one earned its place?</h2><p>Record the usable output, corrections, cost and review time. Save your decision as a download.</p></div>${button('/tool-trial','Open Tool Trial Lab')}</section>`;
}
const workshopFields=[['Unique page visitors',60],['Unique requests',12],['Confirmed seats',8],['Attendees',6]];
export function workshopResults(values) {
  if(values.length!==4 || values.some(v=>!Number.isSafeInteger(v)||v<0))return 'Enter four whole numbers of zero or more.';
  const [visitors,requests,confirmed,attendees]=values;
  if(requests>visitors || confirmed>requests || attendees>confirmed)return 'Use one group for all four counts. Each step can have at most as many people as the step before it.';
  const rate=(n,total)=>total?Number((n*100/total).toFixed(1))+'%':'unavailable';
  return 'Request rate '+rate(requests,visitors)+' · Attendance among confirmed guests '+rate(attendees,confirmed)+' · Visitors who attended '+rate(attendees,visitors);
}
function workshop() {
  const sample=workshopFields.map(([,n])=>n);
  return `<article><div class="lg-lead"><h1>Launch a product photo workshop with five tools</h1>
    <p>Can a seller give a mug a new backdrop without changing its glaze? Turn that question into a free, eight-seat online class. Build the signup path and check whether the right people show up.</p></div>
    <div class="lg-split"><div><ol class="lg-steps">
      <li><h2>Make one honest before-and-after.</h2>
        <p>Photograph a mug you own on a plain table. Use ${link('/tools/productshot-ai','ProductShot AI')} to stage a second scene. Try “Put the mug on a pale wooden shelf in soft window light. Keep the blue glaze, white rim and single handle unchanged.”</p>
        <p>Place the original and generated image side by side. Zoom in on the rim and handle. Reject any change to the actual product. Label the new backdrop as AI-generated. If the glaze changes, save that version as a teaching example of what to reject.</p></li>
      <li><h2>Invite requests without overbooking.</h2>
        <p>In ${link('/tools/crispforms','CrispForms')}, ask for an email for workshop updates and one optional question about the item the guest sells. End with “Request received. Check your inbox for a seat or waitlist update.” Keep a private roster and send confirmations manually to the first eight distinct eligible requests.</p>
        <p>Use ${link('/tools/unicorn-platform','Unicorn Platform')} to create one page. Put the two images above the date, time zone, price and “Request a seat” link. Point the button to the form. Tell people what to bring, when to expect a reply and how to cancel.</p>
        <p><strong>Test the handoff.</strong> Use your own test inbox and submit twice. Count the duplicate once. Rehearse a ninth request against a full sample roster. Verify that the ninth person gets a waitlist message and no meeting link. Clear test entries before going live.</p></li>
      <li><h2>Check the invitation on a phone.</h2>
        <p>Make a simple flyer using the approved images, schedule and signup instruction. Try ${link('/tools/freyavideo','FreyaVideo')} to animate the background. Pause the clip at the start, middle and end. Use the still flyer if the date changes or the product distorts. Repeat the details in the caption for people who skip the clip.</p>
        <p>Put “Free product photo workshop” first on your ${link('/tools/litap','Litap')} profile and link it to the landing page. Open that profile signed out, follow the link and finish the form on a phone. Replace the link when registration closes.</p></li>
    </ol>
    <section class="lg-source"><h2>What to measure</h2>
      <p>Suppose 60 people visit the page and 15 requests arrive, including three duplicates. That leaves 12 unique requests. Confirm eight, waitlist four and record six attendees. The request rate is 12 ÷ 60, or 20%. Attendance among confirmed guests is 6 ÷ 8, or 75%.</p>
      <p>Use counts for the same group and time period. Count landing-page visitors once each. A tap on a profile link alone does not establish a visit.</p>
      <div class="lg-workshop" data-lg-workshop>
        <fieldset><legend>Try your own numbers</legend>${workshopFields.map(([label,n])=>`<label>${label}<input type="number" inputmode="numeric" min="0" step="1" required value="${n}"></label>`).join('')}</fieldset>
        <output aria-live="polite">${workshopResults(sample)}</output>
        <p>Use counts only. This calculation runs in your browser.</p>
      </div>
      <p>In this example four people are waiting and two confirmed places go unused. Try a reminder with an easy cancellation link so you can offer released places to the waitlist. Compare attendance at the next class.</p>
    </section></div>
    <aside><h2>Try this example</h2>
      <p>This is a fictional launch plan. The product links lead to directory profiles. Check current plan limits and file permissions before using each service. Move the files and links between tools yourself.</p>
      <h2>Sample invitation</h2>
      <p>For someone who asked about a class, adapt this note and replace the date and link.</p>
      <blockquote>Hi Jo, you asked how to brighten a product shot without changing the color buyers see. On February 10, 2027, from noon to 12:30 p.m. Eastern, we’ll test two backdrops on one blue mug and check the glaze together. Bring a photo you own or use my sample. It’s free, with eight places. Request a seat at [workshop link]. I’ll reply within a day.</blockquote>
      <h2>Protect the guest list</h2>
      <p>Keep addresses and meeting links out of public pages, image tools and social posts. Tell guests who can access the roster and when you will delete it. Ask separately before sending marketing emails.</p>
      ${button(base+'/checklist','Run the launch checklist')}${link(base+'/measurement','Compare referral sources')}
    </aside></div></article>`;
}
function checklist() {
  return `<div class="lg-lead"><h1>Product launch checklist</h1><p>Use this list during a rehearsal, then check back after the first week. You can also print the page or save it as a PDF from your browser.</p></div>
    <div class="lg-split" data-lg-list><div>${checkGroups.map(([title,first,checks])=>`<fieldset><legend>${title}</legend>${checks.map((line,index)=>`<label><input type="checkbox" data-lg-check="${first+index}"><span>${e(line)}</span></label>`).join('')}</fieldset>`).join('')}</div>
    <aside><h2>Your progress</h2><div hidden data-lg-live><output aria-live="polite"></output><progress max="${totalChecks}" aria-label="Completed launch checks" value="0"></progress><p data-lg-note></p><button type="button" class="button light" data-lg-clear>Clear checks</button></div>
    ${link(base+'/demo','Plan the demo')}${link(base+'/measurement','Measure the first week')}${link('/submit','Submit a listing')}</aside></div>
    <p class="lg-project-link">Want a worked example for your launch? ${link('https://wealthexperiment.live/kits/maker-launch-evidence/?utm_source=aisuperpower&utm_medium=referral&utm_campaign=fieldkits','Preview the Maker Launch Evidence Kit · $29 one-time download')} for a listing template, claim audit and demo storyboard.</p>`;
}
export function launchGuidePage(path) {
  const g = pages.get(path);
  if(!g)return '';
  const body = path===base ? hub() : path==='/best' ? best() : path===workshopPath ? workshop() : g.id ? guide(g) : checklist()+launchPlan('checklist')+launchReference('checklist');
  return `<div class="wrap launch-guides">${kitNav()}${body}</div>`;
}

const storageKey='aisp-launch-checks-v1';
function enhanceChecklist(){
  const list=document.querySelector('[data-lg-list]');
  if(!list || list.dataset.ready)return;
  list.dataset.ready='true';
  const boxes=[...list.querySelectorAll('[data-lg-check]')];
  let saved = [], available = true;
  try {
    const data = JSON.parse(localStorage.getItem(storageKey)||'[]');
    if(Array.isArray(data))saved=data;
  } catch { available=false; }
  for(const box of boxes)box.checked=saved.includes(box.dataset.lgCheck);
  function update(write=false){
    const checked=boxes.filter(box=>box.checked).map(box=>box.dataset.lgCheck);
    if(write){
      try{ localStorage.setItem(storageKey,JSON.stringify(checked));available=true; }
      catch{ available=false; }
    }
    list.querySelector('output').textContent=checked.length+' of '+boxes.length+' complete';
    list.querySelector('progress').value=checked.length;
    list.querySelector('[data-lg-note]').textContent=available?'Checks stay in this browser only.':'Storage is unavailable. Print your progress before leaving this page.';
    list.querySelector('[data-lg-clear]').disabled=checked.length===0;
  }
  list.addEventListener('change',()=>update(true));
  list.querySelector('[data-lg-clear]').addEventListener('click',()=>{
    if(!window.confirm('Clear all launch checks in this browser?'))return;
    for(const box of boxes)box.checked=false;
    update(true);
    boxes[0].focus();
  });
  update();
  list.querySelector('[data-lg-live]').hidden=false;
}
if(typeof document!=='undefined' && document.addEventListener){
  document.addEventListener('input',event=>{
    const box=event.target.closest?.('[data-lg-workshop]');
    if(box)box.querySelector('output').textContent=workshopResults([...box.querySelectorAll('input')].map(el=>el.valueAsNumber));
  });
  document.addEventListener('site:navigate',setupLaunchFinder);
  document.addEventListener('DOMContentLoaded',setupLaunchFinder);
  document.addEventListener('site:navigate',enhanceChecklist);
  document.addEventListener('DOMContentLoaded',enhanceChecklist);
}
