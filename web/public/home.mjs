import {weeklyHome} from './launch-board.mjs';
import {fieldLinks} from './ai-field-guides.mjs';
import {jobsHome,museHome} from './jobs.mjs';
import {lovableTeaser} from './lovable-hub.mjs';
import {workIncomeHome} from './work-income.mjs';
import {eventsHome} from './learning-events.mjs';
import {rolePaths} from './role-paths.mjs';
import {newsletterSection} from './newsletter.mjs';
import {homeNews,newsDate} from './news.mjs';
import {newsStories} from './news-data.mjs';
import {escapeHTML as e} from './catalog.mjs';

const arrow='<svg class="studio-arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const startingPoints=[
 ['Tool directory','Browse tools by task','/directory'],
 ['Workflow demos','Follow a worked example','/workflow-demos'],
 ['Workshops','Learn with Ashley','/workshops']
];
export function refreshedHome(items,state,card){
 const picks=['otari-mozilla-ai','soduwork','finerd-split','pageindex'].map(id=>items.find(t=>t.id===id)).filter(Boolean);
 for(const t of items){if(picks.length===4)break;if(!picks.includes(t))picks.push(t);}
 const lead=newsStories[0];
 return `<div class="home-refresh studio-home">
 <section class="wrap home-front" aria-labelledby="front-title">
   <div class="home-intro">
     <p class="home-byline">Curated by Ashley Kays</p>
     <h1 id="front-title">Find the right AI tool <em>for your task.</em></h1>
     <p class="home-deck">Tell us what you’re working on. Explore tools for the job, compare their outputs and follow a workflow you can use.</p>
     <form id="task-search" class="home-search" action="/search" method="get" role="search" aria-label="Find an AI tool">
       <label class="sr-only" for="home-tool-query">Describe your task</label>
       <input id="home-tool-query" type="search" name="query" maxlength="300" placeholder="What do you want to do?">
       <button type="submit">Find tools <span aria-hidden="true">→</span></button>
     </form>
     <div class="home-examples"><span>Try</span><a href="/search?query=video">Edit a video</a><a href="/search?query=research">Research an idea</a></div>
   </div>
   <a class="home-cover" href="/guides/ten-ai-tools-comparison-field-guide">
     <img src="/assets/home-field-guide.webp" width="900" height="600" alt="" fetchpriority="high">
     <div class="home-cover-caption"><span class="home-kicker">Featured field guide</span><h2>Two tools. One task. <br>Which got the facts right?</h2><span class="home-cover-link">See the inputs and outputs ${arrow}</span></div>
   </a>
 </section>
 <div class="home-wire"><div class="wrap home-wire-inner"><span class="home-kicker">Latest brief <time datetime="${e(lead.date)}">${newsDate(lead.date)}</time></span><a class="home-wire-story" href="/news/${e(lead.id)}">${e(lead.title)}</a><a class="home-wire-all" href="/news">All news ${arrow}</a></div></div>
 <nav class="wrap home-paths" aria-label="Explore AI Superpower">${startingPoints.map(([label,description,href])=>`<a href="${href}"><span><strong>${label}</strong><small>${description}</small></span>${arrow}</a>`).join('')}</nav>
 ${weeklyHome(items)}
 <section class="wrap resource-home" aria-labelledby="weekly-feature-heading"><div><span class="eyebrow">JOB OF THE WEEK · DEC 21</span><h2 id="weekly-feature-heading">Can a new AI field engineer handle the customer’s hard question?</h2><p>Build a role-readiness lab, score a fictional customer recommendation and turn the missed boundary into worked coaching. The independent 70-minute exercise is inspired by Databricks’ U.S.-based Technical Enablement Specialist role.</p></div><div><a href="${fieldLinks.career}">Try the 70-minute portfolio exercise</a><a href="/jobs">Browse the current openings</a><a href="/jobs?q=Databricks">Explore Databricks roles</a><a href="${fieldLinks.forecast}#entry-level">Read the updated learning-at-work forecast</a></div></section>
 <section class="wrap section tool-discovery" aria-labelledby="tool-discovery-title"><div class="section-heading"><div><span class="eyebrow">From the directory</span><h2 id="tool-discovery-title">Tools worth a closer look</h2></div><p>Start with one of these four picks, or browse the full directory to build a shortlist for your task.</p></div>
 <div class="pick-heading"><h3>Try a first task</h3><a class="text-link" href="/product-hunt-picks#field-picks">Explore all 50 picks ${arrow}</a></div><div class="tool-grid">${picks.map(t=>card(t,{...state,editorialPick:true})).join('')}</div><div class="section-bottom"><span>Found a few contenders? Compare them on the same task.</span><a class="text-link" href="/tool-trial">Open the Tool Trial Lab ${arrow}</a></div></section>
 <section class="wrap resource-home"><div><h2>Inside the AI resource guide</h2><p>Pick an event, a voice to follow or a course for your next project.</p></div><div><a href="/explore-ai/events-and-conferences">Upcoming AI events in Florida and online</a><a href="${fieldLinks.outlook}">Farzad on AI, wages and ownership</a><a href="${fieldLinks.companies}">Who makes which AI models?</a><a href="${fieldLinks.forecast}">What to watch in 2027, 2028 and beyond</a><a href="${fieldLinks.startups}">Meet seven startups and try their tools</a><a href="${fieldLinks.people}">Thirteen AI leaders and what to read first</a><a href="/explore-ai/courses-and-bootcamps">Compare AI courses and bootcamps</a><a href="/tool-tests">Read tests with the original inputs and outputs</a><a href="/explore-ai">Browse all resource topics</a></div></section>
 <section class="work-band" aria-labelledby="work-heading"><div class="wrap section"><div class="section-heading"><div><span class="eyebrow">YOUR EXPERTISE. EXTRA POSSIBILITIES.</span><h2 id="work-heading">Your work.<br>A new way forward.</h2></div><div><p>Start with the work you know. Add a practical AI workflow you can use again.</p><a class="text-link" href="/ai-for-your-work">Explore all role guides ${arrow}</a></div></div><div class="role-link-grid">${rolePaths.map((r,i)=>`<a href="/guides/ai-superpower-for-${e(r.slug)}" class="role-link"><span class="role-index">0${i+1}</span><div><h3>${e(r.role)}</h3><p>${e(r.project)}</p></div>${arrow}</a>`).join('')}</div></div></section>
 <section class="wrap section make-it-section" aria-labelledby="make-heading"><div class="make-it-photo"><img src="/assets/claude-office/claude-office-team.webp" width="1400" height="788" alt="A team mapping a project beside a laptop and whiteboard" loading="lazy"><span class="photo-caption">BRING YOUR IDEAS. BUILD YOUR SKILLS.</span></div><div class="make-it-copy"><span class="eyebrow">FROM “WHAT IF?” TO “I MADE THIS.”</span><h2 id="make-heading">Learn it.<br>Try it.<br>Make it yours.</h2><p>You don’t need to learn everything at once. Pick one task, follow a worked example, and keep what helps.</p><ol class="make-it-steps"><li><span>01</span><div><h3>Choose a useful outcome.</h3><p>A better brief. A first prototype. A clearer plan.</p></div></li><li><span>02</span><div><h3>Follow a practical example.</h3><p>Use the prompts, source material and review steps.</p></div></li><li><span>03</span><div><h3>Build a repeatable way to work.</h3><p>Check the result and adapt it to your next project.</p></div></li></ol><a class="button" href="/watch-and-build">Start a free lesson ${arrow}</a></div></section>
 ${museHome()}
 ${lovableTeaser()}
 <section class="wrap fls-home"><h2>Try a free Launch Lab tool</h2><p>Building a product? <a href="/founder-launch-studio" data-studio-link="home">Draft your 60-second demo</a>. Running a service business? <a href="/guides/after-hours-hvac-ai-receptionist-test">Test an AI receptionist on four after-hours HVAC calls</a>.</p><a class="text-link" href="/launch-lab">See all Launch Lab tools ↗</a></section>
 ${workIncomeHome()}
 ${homeNews()}
 ${jobsHome()}
 ${eventsHome()}
 <section class="coaching-band" aria-labelledby="human-heading"><div class="wrap coaching-band-inner"><div><span class="eyebrow">A HUMAN IN YOUR CORNER</span><h2 id="human-heading">Your next step<br>can start together.</h2><p>Bring a real task to a working session with Ashley. Get focused help choosing tools, building a workflow, and reviewing what you make.</p><div class="flex-actions"><a class="button" href="/working-session">Explore the $350 working session ${arrow}</a><a class="hero-secondary" href="/workshops">Find a workshop ${arrow}</a></div></div><aside class="session-summary"><span class="eyebrow">ONE TASK. FOCUSED HELP.</span><h3>Leave with a way<br>to move forward.</h3><ul><li>A clear outcome to work toward</li><li>Guided practice on your task</li><li>A process you can use again</li></ul><a href="/work-with-us">See all ways to work together ${arrow}</a></aside></div></section>
 ${newsletterSection()}
 </div>`;
}



