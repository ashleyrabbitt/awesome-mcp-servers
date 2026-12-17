import {decemberLaunches} from './december-16-collection.mjs';
import {escapeHTML as e} from './catalog.mjs';
import {fieldPicks} from './product-hunt-field-picks.mjs';
import {december4Picks} from './product-hunt-december-4.mjs';
import {december3Picks} from './product-hunt-december-3.mjs';
import {december2Picks} from './product-hunt-december-2.mjs';
import {november29Picks} from './product-hunt-november-29.mjs';
import {november28Picks} from './product-hunt-november-28.mjs';
import {catalogAdditions} from './explore-data/catalog-additions.mjs';
import {productHuntNovemberTwenty} from './product-hunt-november-20.mjs';
import {expandedNovemberPicks} from './november-discoveries.mjs';
import {novemberLeaders} from './november-leaderboard.mjs';
import {productHuntFollowup} from './product-hunt-followup.mjs';
import {productHuntNovemberEleven} from './product-hunt-november-11.mjs';
import {productHuntExpansion} from './product-hunt-expansion.mjs';
import {productHuntNovemberPicks} from './product-hunt-november.mjs';
const creative=['Designers','Marketers'],business=['Marketers','Product managers'],all=['Designers','Marketers','Product managers','Developers'];
const pick=(id,name,type,category,roles,description,url,discoveryUrl,bestFor,limitation,firstTry,checkpoint,permissions,hosting='Hosted app',level='Guided setup')=>({id,name,publisher:name,type,category,roles,description,url,sourceUrl:url,discoveryUrl,bestFor,limitation,firstTry,checkpoint,permissions,hosting,level,tag:'A practical Product Hunt find',status:'Documentation reviewed',date:'2026-10-09',pricing:'Check provider',tested:false});
const earlierHuntPicks=[
pick('julius-ai','Julius AI','AI apps','Analytics',business,'Ask questions about datasets and explore generated analysis, tables and charts.','https://julius.ai/product/chat-with-your-data','https://www.producthunt.com/products/julius-2','Exploring a small dataset before preparing a report.','A plausible chart can still use the wrong filter, unit or denominator.','Upload a synthetic campaign CSV and compare total spend and conversion rate with a manual calculation.','Inspect the underlying calculation, missing values and sample size. Separate correlation from causation.','Uploaded files and connected data sources can expose business information. Start with synthetic data and read-only access.'),
pick('scribe','Scribe','AI apps','Documentation',all,'Capture a process and create step-by-step documentation for repeatable work.','https://scribe.com/','https://www.producthunt.com/products/scribe','Documenting onboarding and recurring software tasks.','Captured steps do not explain every exception or prove that a process is correct.','Document a five-step task in a fictional account and ask a colleague to follow the guide.','Remove private screen details, correct missing steps and test the guide with a new reader.','Capture may include screens, URLs and account information. Review recording scope, redaction and document sharing.'),
pick('gumloop','Gumloop','Agents','Automation',business,'Build AI-assisted automations and agents that connect repeatable tasks and business tools.','https://www.gumloop.com/','https://www.producthunt.com/products/gumloop','Prototyping a bounded process with connected steps.','A visual builder still requires error handling, permission design and cost checks.','Classify five fictional requests and route the suggested categories into a draft table.','Test missing inputs, duplicates and wrong classifications. Require human approval before external actions.','Connected apps and model calls can read information or change external systems. Limit credentials and test with sample records.'),
pick('retool-ai','Retool AI','AI apps','Development',['Developers','Product managers'],'Build internal applications and AI-assisted workflows around connected business data.','https://retool.com/ai','https://www.producthunt.com/products/retool','Teams building an internal review or operations interface.','Production use needs technical ownership, permission testing and maintenance.','Prototype a read-only review dashboard with a synthetic support-ticket dataset.','Test role access, query scope and failure states before enabling writes.','Database resources and integrations can expose or modify business records. Use scoped test connections and inspect generated queries.','Hosted / self-hosted options','Technical setup'),
pick('ideogram','Ideogram','AI apps','Design',creative,'Generate and edit visual concepts, including images that incorporate typography.','https://ideogram.ai/','https://www.producthunt.com/products/ideogram','Exploring poster and campaign visual directions.','Rendered text, layout details and rights still need manual review.','Create three fictional workshop poster concepts using the same short headline.','Check every letter, contrast, composition and permission to use references.','Prompts and reference images are processed by the service. Check generation visibility and applicable output terms.'),
pick('krea','Krea','AI apps','Design',creative,'Explore image and video generation, editing and enhancement in a creative workspace.','https://www.krea.ai/','https://www.producthunt.com/products/krea','Trying visual directions and improving draft creative assets.','Enhancement can introduce invented detail; model and plan choices affect results.','Generate a moodboard from an original brief and compare three directions against the audience and brand.','Check image artifacts, consistency and source rights before production use.','Uploaded images and training references may contain private or licensed material. Review model-specific terms and workspace settings.'),
pick('wispr-flow','Wispr Flow','AI apps','Productivity',all,'Turn spoken ideas into editable text for writing in everyday applications.','https://wisprflow.ai/','https://www.producthunt.com/products/wisprflow','People who prefer speaking a first draft to typing it.','Names, numbers and intended meaning need review after transcription or rewriting.','Dictate a fictional project update, then check names, dates and commitments against your outline.','Read the full draft before sending; confirm that edits preserved your meaning.','Microphone and application access can expose spoken or on-screen information. Review permissions and avoid confidential dictation until approved.','Desktop / mobile app'),
pick('surfer','Surfer','AI apps','Marketing',['Marketers'],'Research content opportunities and use AI-assisted outlines and optimization guidance for search-focused writing.','https://surferseo.com/','https://www.producthunt.com/products/keyword-surfer','Improving an existing article with a clear reader question.','Content scores and visibility estimates do not guarantee rankings or AI citations.','Audit one original article, choose three useful improvements and document the baseline before editing.','Check factual accuracy and search intent. Add original evidence instead of mechanically chasing a score.','Drafts and connected site information may be processed by the service. Review integrations and approve publishing changes.')
];
export const huntPicks=[...december4Picks,...december3Picks,...december2Picks,...fieldPicks,...november29Picks,...november28Picks,...productHuntNovemberPicks,...earlierHuntPicks];
function novemberLeaderboard() {
  return Array.from({length: 5}, (_, group) => {
    const start = group * 10;
    const rows = novemberLeaders.slice(start, start + 10).map(tool =>
      `<li><a href="/tools/${tool.id}"><strong>${tool.launch}</strong></a><p>${tool.task} <a class="text-link" href="${tool.discoveryUrl}">Launch details ↗</a></p></li>`
    ).join('');
    return `<details class="kit-card" ${group === 0 ? 'open' : ''}><summary>Ranks ${start + 1}–${start + 10}</summary><ol start="${start + 1}">${rows}</ol></details>`;
  }).join('');
}

function moreNovemberProducts() {
  const groups = new Map();
  for (const tool of expandedNovemberPicks) {
    if (!groups.has(tool.category)) groups.set(tool.category, []);
    groups.get(tool.category).push(tool);
  }
  const sections = Array.from(groups, ([category, tools]) => {
    const rows = tools.map(tool => `<li><a href="/tools/${tool.id}"><strong>${tool.name}</strong></a><p>${tool.firstTry} <a class="text-link" href="${tool.discoveryUrl}">Product Hunt launch ↗</a></p></li>`).join('');
    return `<details class="kit-card"><summary>${category} (${tools.length})</summary><ul>${rows}</ul></details>`;
  }).join('');
  return `<section id="more-november-products" class="section"><h2>50 more November launches</h2><p>From the November 17, 2026 snapshot: these products appeared further down the monthly leaderboard. Choose a task to find a tool and a first experiment.</p><div class="ph-rankings">${sections}</div></section>`;
}

function fieldCollection() {
  const groups = new Map();
  for (const tool of fieldPicks) {
    if (!groups.has(tool.collectionGroup)) groups.set(tool.collectionGroup, []);
    groups.get(tool.collectionGroup).push(tool);
  }
  const shortList = fieldPicks.filter(tool => tool.editorPickReason).map(tool =>
    `<li><a href="/tools/${e(tool.id)}">${e(tool.name)}</a> · ${e(tool.editorPickReason)}</li>`
  ).join('');
  const sections = Array.from(groups, ([group, tools]) => {
    const entries = tools.map(tool =>
      `<li><a href="/tools/${e(tool.id)}"><strong>${e(tool.name)}</strong></a><p>${e(tool.description)}</p><small><a href="${e(tool.boardUrl)}">Product Hunt ${e(tool.placement)}</a> · <a href="${e(tool.discoveryUrl)}">Launch listing</a></small></li>`
    ).join('');
    return `<details class="kit-card"><summary>${e(group)} (${tools.length})</summary><ul>${entries}</ul></details>`;
  }).join('');
  return `<section class="section" id="field-picks"><h2>50 Product Hunt picks to try at work</h2><p>We selected distinct products from completed daily and weekly top tens. Each has a publisher source, a practical task and an outcome you can check. Ranks belong to the linked board. These profiles are based on documentation review.</p><h3>Four to try first</h3><ul>${shortList}</ul><div class="ph-rankings">${sections}</div></section>`;
}

export function huntPicksPage(card,state={}){
 const cards=rows=>rows.map(t=>`<article class="kit-card">${card(t,state)}<h3>Why we picked it</h3><p>${e(t.best_for||t.bestFor||t.firstTry||t.description)}</p><small>AI Superpower editorial selection reviewed <time datetime="${e(t.date||t.productHuntRank?.checked_at||'2026-11-22')}">${e(t.date||t.productHuntRank?.checked_at||'2026-11-22')}</time></small>${t.productHuntRank?`<p><a href="${e(t.productHuntRank.url||t.discoveryUrl)}">Product Hunt daily placement #${e(t.productHuntRank.rank)} · ${e(t.productHuntRank.date)}</a></p>`:''}<h3>Try this first</h3><p>${t.firstTry}</p><h3>What to check</h3><p>${t.limitations||t.limitation}</p><p><a href="${t.discoveryUrl}" target="_blank" rel="noopener">Product Hunt listing</a> · <a href="${t.sourceUrl}" target="_blank" rel="noopener">${t.status==='Community listing'?'Publisher launch description':'Official product information'}</a></p></article>`).join('');
 const dailyPicks=[...december4Picks,...december3Picks,...december2Picks,...november29Picks,...november28Picks,...catalogAdditions.filter(tool=>tool.productHuntRank), ...productHuntNovemberTwenty.filter(tool=>tool.productHuntRank.date>='2026-11-17'&&tool.productHuntRank.date<='2026-11-19')];
 const muse=productHuntNovemberTwenty.find(tool=>tool.id==='muse-by-meta');
 const dailySections=[['december','4'],['december','3'],['december','2'],['november','29'],['november','28'],['november','20'],['november','19'],['november','18'],['november','17']].map(([month,day])=>{const monthNumber=month==='december'?'12':'11',label=month[0].toUpperCase()+month.slice(1);return `<section class="section" id="${month}-${day}-picks"><h2>${label} ${day} launches</h2><p>Selected from the <a href="https://www.producthunt.com/leaderboard/daily/2026/${monthNumber}/${day}" target="_blank" rel="noopener">completed ${label} ${day} daily leaderboard</a>. Each card shows its rank for that day.</p><div class="kit-grid two">${cards(dailyPicks.filter(tool=>tool.productHuntRank.date===`2026-${monthNumber}-${day.padStart(2,'0')}`))}</div></section>`;}).join('');
 return `<section class="wrap section kit-area">
 <div class="page-head"><span class="eyebrow">UPDATED DECEMBER 16, 2026</span><h1>Fresh Product Hunt picks</h1><p>100 new products from December 6–16, grouped by the work you want to do. Open a group for a first exercise and a link to each launch. These selections reflect launch descriptions. We haven’t tested the products.</p>
 <nav class="flex-actions" aria-label="Jump to a collection"><a class="chip" href="#december-collection">Browse the 100</a><a class="chip" href="#earlier-picks">Earlier picks</a><a class="chip" href="/agents#ideas">12 agent ideas</a></nav></div>
 <section class="launch-shelf" id="december-collection" aria-label="December 6 to 16 products">
 ${[...new Set(decemberLaunches.map(t=>t.category))].map((category,index)=>{
   const group=decemberLaunches.filter(t=>t.category===category);
   return `<details class="launch-group" ${index===0?'open':''}><summary>${e(category)} <span>${group.length} products</span></summary>
   <div class="launch-list">${group.map(t=>`<article><h3><a href="/tools/${e(t.id)}">${e(t.name)} ↗</a></h3>
     <p>${e(t.description)}</p><p><b>First task</b> ${e(t.firstTry)}</p>
     <small><a href="${e(t.discoveryUrl)}">Product Hunt</a> · <a href="${e(t.boardUrl)}">Dec ${Number(t.launchDate.slice(-2))} launches</a></small></article>`).join('')}</div></details>`;
 }).join('')}</section>
 <div class="page-head" id="earlier-picks"><h2>Earlier picks</h2><p>Browse the December 2–4 and November selections below. Daily placement reflects votes and other engagement on Product Hunt. <a href="https://help.producthunt.com/en/articles/10275873-what-are-points">How Product Hunt counts points</a>.</p><nav class="flex-actions" aria-label="Product Hunt collections"><a class="chip" href="#december-4-picks">December 4</a><a class="chip" href="#december-3-picks">December 3</a><a class="chip" href="#december-2-picks">December 2</a><a class="chip" href="#field-picks">50 picks by task</a><a class="chip" href="#november-29-picks">November 29</a><a class="chip" href="#november-28-picks">November 28</a><a class="chip" href="#november-20-picks">November 20</a><a class="chip" href="/explore-ai/product-hunt-and-appsumo">AppSumo deals</a><a class="chip" href="#november-19-picks">November 19</a><a class="chip" href="#november-18-picks">November 18</a><a class="chip" href="#november-17-picks">November 17</a><a class="chip" href="#muse-tutorial">Try Muse</a><a class="chip" href="#november-17-snapshot">Earlier top 50</a><a class="chip" href="#more-november-products">50 more launches</a></nav></div>
 <p>Already on your shelf: <a href="/tools/testsprite">TestSprite 4.0</a> was #1 on November 19, and <a href="/tools/rankspot">RankSpot</a> was #2 on November 17. Their existing profiles keep the latest release context together.</p>
 ${fieldCollection()}
 ${dailySections}
 <section id="muse-tutorial" class="section"><span class="eyebrow">EARLIER LAUNCH · NEW WALKTHROUGH</span><h2>Meet Muse, then finish your first task</h2><p>Muse by Meta launched on September 9, 2026 and ranked #5 that day. Our new tutorial takes you through setup, a sourced comparison and a saved launch brief, with real product screenshots.</p><p><a class="button" href="/guides/muse-getting-started" data-editorial-link>Follow the Muse tutorial</a> <a class="text-link" href="${muse.discoveryUrl}">See Muse’s Product Hunt history</a></p><div class="kit-grid two">${cards([muse])}</div></section>
 <section id="november-17-snapshot" class="section"><span class="eyebrow">ARCHIVED SNAPSHOT · NOVEMBER 17, 2026</span><h2>Product Hunt’s November top 50</h2><p>This earlier snapshot follows <a href="https://www.producthunt.com/leaderboard/monthly/2026/11">Product Hunt’s November leaderboard</a> as observed on November 17. The month was still in progress, so these positions are preserved as a dated snapshot.</p><div class="ph-rankings">${novemberLeaderboard()}</div></section>
 ${moreNovemberProducts()}
 <h2 id="new-picks">${productHuntFollowup.length} earlier discoveries · November 11</h2><p>Our earlier picks came from the <a href="https://www.producthunt.com/leaderboard/monthly/2026/10" target="_blank" rel="noopener">October</a> and <a href="https://www.producthunt.com/leaderboard/monthly/2026/9" target="_blank" rel="noopener">September</a> monthly leaders, plus the <a href="https://www.producthunt.com/leaderboard/weekly/2026/45" target="_blank" rel="noopener">November 2–8 weekly leaders</a>.</p><div class="kit-grid two">${cards(productHuntFollowup)}</div>
 <h2>${productHuntNovemberEleven.length} earlier discoveries · November 11</h2><div class="kit-grid two">${cards(productHuntNovemberEleven)}</div><p><a class="button light" href="/comparisons">Choose with a practical comparison</a> <a class="button light" href="/learn">Follow a how-to guide</a></p>
 <h2>100 more discoveries · November 10</h2><nav class="flex-actions" aria-label="Product categories">${[...new Set(productHuntExpansion.map(t=>t.category))].map(c=>`<a class="chip" href="#picks-${c.toLowerCase()}">${c} (${productHuntExpansion.filter(t=>t.category===c).length})</a>`).join('')}</nav>${[...new Set(productHuntExpansion.map(t=>t.category))].map(c=>`<section class="section" id="picks-${c.toLowerCase()}"><h2>${c}</h2><div class="kit-grid two">${cards(productHuntExpansion.filter(t=>t.category===c))}</div><a class="text-link" href="#new-picks">Back to categories</a></section>`).join('')}
 <h2>Eight more recent picks · November 10</h2><div class="kit-grid two">${cards(productHuntNovemberPicks)}</div><h2>Earlier discoveries · October 9</h2><div class="kit-grid two">${cards(earlierHuntPicks)}</div>
 <article class="kit-card"><h2>Start with one useful result.</h2><p>Choose the tool that fits your task, follow its first step and review what you make. Keep the process if it helps, or compare another tool using the same brief.</p><a class="button" href="/tool-trial">Compare your candidates</a></article><p><a class="button" href="/kits">Put a tool to work with a free kit</a> <a class="text-link" href="/newsletter">Get Power Notes</a></p></section>`;
}
