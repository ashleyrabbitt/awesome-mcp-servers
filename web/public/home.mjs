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
 ['01','Find your tools.','Explore tools by task. Save a shortlist and compare your options.','/directory','Browse the directory','mint'],
 ['02','Make something useful.','Follow a practical workflow, with prompts and examples to get you started.','/workflow-demos','Choose a workflow','lilac'],
 ['03','Build your confidence.','Learn at your pace or bring a real task to a workshop with Ashley.','/workshops','Explore workshops','apricot']
];
export function refreshedHome(items,state,card){
 const picks=['pageindex','onepin','ferndesk','trusty-csv'].map(id=>items.find(t=>t.id===id)).filter(Boolean);
 for(const t of items){if(picks.length===4)break;if(!picks.includes(t))picks.push(t);}
 const lead=newsStories[0];
 return `<div class="home-refresh studio-home">
 <section class="power-hero" aria-labelledby="power-title">
 <img class="power-hero-photo" src="/assets/editorial-work.jpg" width="1920" height="1280" alt="Creative colleagues exploring ideas together around a laptop" fetchpriority="high">
 <div class="wrap power-hero-inner"><div class="power-hero-copy"><span class="eyebrow">A LITTLE CURIOSITY. A LOT OF POSSIBILITY.</span><h1 id="power-title">Make AI<br>your next<br><em>superpower.</em></h1><p>Find tools that fit your work.<br>Learn how to use them. Make something that matters.</p><div class="flex-actions"><a class="button" href="/directory">Find your AI tools ${arrow}</a><a class="hero-secondary" href="/workflow-demos">Try a free workflow ${arrow}</a></div><div class="hero-curator"><span aria-hidden="true">✳</span> Curated by Ashley Kays. Built for curious people.</div></div><a class="hero-dispatch" href="/news/${e(lead.id)}"><span class="eyebrow">THE LATEST EDIT · ${newsDate(lead.date)}</span><strong>${e(lead.title)}</strong><span>What it means for your work ${arrow}</span></a></div>
 </section>
 <section class="wrap resource-home" aria-labelledby="weekly-feature-heading"><div><span class="eyebrow">JOB OF THE WEEK · NOV 30</span><h2 id="weekly-feature-heading">If AI does the first draft, how do you get your first AI job?</h2><p>Catch the mistake in a tutor’s answer. Turn your revision into a work sample inspired by a real design opening at CodePath.</p></div><div><a href="${fieldLinks.career}">Try the 45-minute portfolio exercise</a><a href="/jobs">See the hiring board</a><a href="/jobs?stage=early">Find internships, fellowships and new-graduate roles</a><a href="${fieldLinks.outlook}">Explore the evidence about entry-level work</a></div></section>
 <section class="wrap start-grid" aria-label="Choose your starting point">${startingPoints.map(([n,title,desc,href,label,color])=>`<a class="start-card ${color}" href="${href}"><span class="start-number">${n}${arrow}</span><h2>${title}</h2><p>${desc}</p><span class="start-link">${label}</span></a>`).join('')}</section>
 <section class="wrap section tool-discovery" aria-labelledby="tool-discovery-title"><div class="section-heading"><div><span class="eyebrow">LESS SEARCHING. MORE DOING.</span><h2 id="tool-discovery-title">There’s a tool<br>for your next idea.</h2></div><p>From the first draft to a finished project, find a useful place to start. Explore ${items.length} tools, then try a few on your own task.</p></div>
 <form id="task-search" class="discovery-search" action="/search" method="get" role="search" aria-label="Find an AI tool"><label for="home-tool-query" class="sr-only">What would you like to do?</label><span aria-hidden="true">⌕</span><input id="home-tool-query" name="query" maxlength="300" placeholder="What would you like to do?" type="search"><button class="button" type="submit">Find tools <span aria-hidden="true">→</span></button></form>
 <div class="discovery-tags"><span>Start with:</span><a href="/ai-tasks">Compare tools for your task ${arrow}</a><a href="/explore-ai">Explore the AI resource guide ${arrow}</a><a href="/search?query=video">Create a video ${arrow}</a><a href="/search?query=research">Research an idea ${arrow}</a><a href="/search?query=design">Design something ${arrow}</a><a href="/search?query=automation">Automate a task ${arrow}</a></div>
 <div class="pick-heading"><h3>Four tools with a first task you can check</h3><a class="text-link" href="/product-hunt-picks#field-picks">Explore all 50 picks ${arrow}</a></div><div class="tool-grid">${picks.map(t=>card(t,{...state,editorialPick:true})).join('')}</div><div class="section-bottom"><span>Found a few contenders? Compare them on the same task.</span><a class="text-link" href="/tool-trial">Open the Tool Trial Lab ${arrow}</a></div></section>
 <section class="wrap resource-home"><div><h2>Inside the AI resource guide</h2><p>Pick an event, a voice to follow or a course for your next project.</p></div><div><a href="/explore-ai/events-and-conferences">Upcoming AI events in Florida and online</a><a href="${fieldLinks.outlook}">Farzad on AI, wages and ownership</a><a href="${fieldLinks.companies}">Who makes which AI models?</a><a href="${fieldLinks.forecast}">What to watch in 2027, 2028 and beyond</a><a href="${fieldLinks.startups}">Meet five startups and try their tools</a><a href="${fieldLinks.people}">Eleven AI leaders and what to read first</a><a href="/explore-ai/courses-and-bootcamps">Compare AI courses and bootcamps</a><a href="/tool-tests">Read tests with the original inputs and outputs</a><a href="/explore-ai">Browse all resource topics</a></div></section>
 <section class="work-band" aria-labelledby="work-heading"><div class="wrap section"><div class="section-heading"><div><span class="eyebrow">YOUR EXPERTISE. EXTRA POSSIBILITIES.</span><h2 id="work-heading">Your work.<br>A new way forward.</h2></div><div><p>Start with the work you know. Add a practical AI workflow you can use again.</p><a class="text-link" href="/ai-for-your-work">Explore all role guides ${arrow}</a></div></div><div class="role-link-grid">${rolePaths.map((r,i)=>`<a href="/guides/ai-superpower-for-${e(r.slug)}" class="role-link"><span class="role-index">0${i+1}</span><div><h3>${e(r.role)}</h3><p>${e(r.project)}</p></div>${arrow}</a>`).join('')}</div></div></section>
 <section class="wrap section make-it-section" aria-labelledby="make-heading"><div class="make-it-photo"><img src="/assets/claude-office/claude-office-team.webp" width="1400" height="788" alt="A team mapping a project beside a laptop and whiteboard" loading="lazy"><span class="photo-caption">BRING YOUR IDEAS. BUILD YOUR SKILLS.</span></div><div class="make-it-copy"><span class="eyebrow">FROM “WHAT IF?” TO “I MADE THIS.”</span><h2 id="make-heading">Learn it.<br>Try it.<br>Make it yours.</h2><p>You don’t need to learn everything at once. Pick one task, follow a worked example, and keep what helps.</p><ol class="make-it-steps"><li><span>01</span><div><h3>Choose a useful outcome.</h3><p>A better brief. A first prototype. A clearer plan.</p></div></li><li><span>02</span><div><h3>Follow a practical example.</h3><p>Use the prompts, source material and review steps.</p></div></li><li><span>03</span><div><h3>Build a repeatable way to work.</h3><p>Check the result and adapt it to your next project.</p></div></li></ol><a class="button" href="/watch-and-build">Start a free lesson ${arrow}</a></div></section>
 ${museHome()}
 ${lovableTeaser()}
 ${workIncomeHome()}
 ${homeNews()}
 ${jobsHome()}
 ${eventsHome()}
 <section class="coaching-band" aria-labelledby="human-heading"><div class="wrap coaching-band-inner"><div><span class="eyebrow">A HUMAN IN YOUR CORNER</span><h2 id="human-heading">Your next step<br>can start together.</h2><p>Bring a real task to a working session with Ashley. Get focused help choosing tools, building a workflow, and reviewing what you make.</p><div class="flex-actions"><a class="button" href="/working-session">Explore the $350 working session ${arrow}</a><a class="hero-secondary" href="/workshops">Find a workshop ${arrow}</a></div></div><aside class="session-summary"><span class="eyebrow">ONE TASK. FOCUSED HELP.</span><h3>Leave with a way<br>to move forward.</h3><ul><li>A clear outcome to work toward</li><li>Guided practice on your task</li><li>A process you can use again</li></ul><a href="/work-with-us">See all ways to work together ${arrow}</a></aside></div></section>
 ${newsletterSection()}
 </div>`;
}

