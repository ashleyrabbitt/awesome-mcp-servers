import {decemberLaunches} from './december-16-collection.mjs';
import {december31Products} from './december-31-products.mjs';
import {december23Products} from './december-23-products.mjs';
import {builderTools} from './ai-builder-tools.mjs';
import {novemberPricing} from './november-22-pricing.mjs';
import {taskProducts} from './task-guides/products.mjs';
import {catalogAdditions} from './explore-data/catalog-additions.mjs';
import {productHuntNovemberTwenty, novemberTwentyToolRefreshes} from './product-hunt-november-20.mjs';
import {creatorMarketingPicks} from './creator-marketing-picks.mjs';
import {onCrew} from './oncrew.mjs';
import {expandedNovemberPicks} from './november-discoveries.mjs';
import {novemberLeaderPicks, novemberReleaseNotes} from './november-leaderboard.mjs';
import {novemberThirteenPicks} from './november-thirteen-picks.mjs';
import {novemberReleasePicks,novemberToolRefreshes} from './november-release-updates.mjs';
import {productHuntFollowup} from './product-hunt-followup.mjs';
import {productHuntNovemberEleven} from './product-hunt-november-11.mjs';
import {novemberElevenPicks} from './november-eleven-picks.mjs';
import {workplacePicks} from './workplace-picks.mjs';
import {productHuntExpansion} from './product-hunt-expansion.mjs';
import {novemberPicks} from './november-picks.mjs';
import {agentEraPicks} from './agent-era-picks.mjs';
import {publishedPicks} from './published-picks.mjs';
import {everydayPicks} from './everyday-picks.mjs';
import {pricingReviews} from './pricing-reviews.mjs';
import {huntPicks} from './hunt-picks.mjs';
import {practicalPicks} from './practical-picks.mjs';
import {newPicks} from './expansion.mjs';
import {workflowTools} from './workflow-tools.mjs';
import {spotlight} from './spotlight.mjs';
const make=(id,name,publisher,type,category,roles,description,url,hosting,level,permissions,tag,mark,color)=>({id,name,publisher,type,category,roles,description,url,sourceUrl:url,hosting,level,permissions,tag,mark,color,status:'Documentation reviewed',date:'2026-10-06',pricing:'Check provider',tested:false});
export const curated=[
...december31Products,...december23Products,...taskProducts,...catalogAdditions,...builderTools,
...productHuntNovemberTwenty,
...creatorMarketingPicks,
onCrew,
...novemberLeaderPicks,
...expandedNovemberPicks,
...novemberThirteenPicks,
...productHuntFollowup,
...novemberReleasePicks,
...productHuntNovemberEleven,
...novemberElevenPicks,
...productHuntExpansion,...workplacePicks,
...novemberPicks,
make('figma','Figma MCP','Figma','MCP servers','Design',['Designers','Developers'],'Bring design context into your AI-assisted development workflow. Start with one frame, then review the result against the original.','https://developers.figma.com/docs/figma-mcp-server/','Remote + desktop','Guided setup','Can expose design context and, with supported tools, change designs. Review the tools and file access you authorize.','The design essential','Fi','peach'),
make('notion','Notion MCP','Notion','MCP servers','Knowledge',['Product managers','Marketers','Designers'],'Give your assistant access to the context in your workspace, from research notes to project documentation.','https://developers.notion.com/guides/mcp/overview','Remote','Guided setup','OAuth grants access to content you can access. Tools can read, create and update content.','A little more organized','N','lavender'),
make('github','GitHub MCP','GitHub','MCP servers','Development',['Developers','Product managers'],'Connect repository context, issues and pull requests to your AI workflow. Keep changes behind your normal review process.','https://github.com/github/github-mcp-server','Remote + local','Guided setup','Available actions depend on token scopes and tool configuration. Repository writes require deliberate review.','For your next build','GH','sage'),
make('playwright','Playwright MCP','Microsoft','MCP servers','Browser automation',['Developers','Designers'],'Let an assistant interact with a browser for repeatable checks and exploration. Use a test account and a clearly bounded task.','https://github.com/microsoft/playwright-mcp','Local','Technical setup','Browser actions can submit forms, navigate and affect signed-in services. Use a separate browser profile.','Meet your QA partner','Pw','butter'),
make('context7','Context7','Upstash','MCP servers','Documentation',['Developers'],'Look up library documentation to give coding assistants more relevant context. Check the version before applying examples.','https://github.com/upstash/context7','Remote + local','Guided setup','Documentation queries leave your client. Avoid including secrets or confidential source code in queries.','Better context','C7','sage'),
make('sentry','Sentry MCP','Sentry','MCP servers','Monitoring',['Developers','Product managers'],'Explore errors and performance context with an assistant, then turn the findings into a focused investigation.','https://mcp.sentry.dev/','Remote','Guided setup','OAuth access can expose project and error data. Prefer a connection scoped to one project.','Make debugging clearer','S','lavender'),
make('n8n','n8n','n8n','Connectors','Automation',['Marketers','Developers','Product managers'],'Build visible workflows that connect apps and automate repeatable work. Start with one process and an explicit approval step.','https://docs.n8n.io/','Cloud or self-hosted','Guided setup','Each connected app has its own credentials. A workflow can read data and trigger external actions.','Your workflow studio','n8n','peach'),
make('zapier','Zapier MCP','Zapier','Connectors','Automation',['Marketers','Product managers'],'Connect an AI assistant to actions in your business apps through Zapier. Select the actions you actually need.','https://zapier.com/mcp','Remote','Guided setup','Connected actions may send messages or change records. Review app permissions and require confirmation for writes.','Connect the everyday','Z','butter'),
make('crewai','CrewAI','CrewAI','Agents','Agent frameworks',['Developers'],'A framework for building systems of collaborating agents. Define clear responsibilities, limits and review points.','https://github.com/crewAIInc/crewAI','Deployment required','Technical setup','Agent permissions depend on the tools and credentials you provide. This is a framework, not a ready-to-run hosted assistant.','Build your own team','Cr','peach'),
make('langgraph','LangGraph','LangChain','Agents','Agent frameworks',['Developers'],'Build stateful agent workflows with an explicit structure. Useful when a process needs more control than a single prompt.','https://github.com/langchain-ai/langgraph','Deployment required','Technical setup','Your implementation determines model access, tool permissions and storage. Review checkpoints and failure behavior.','Structure for agents','Lg','sage'),
make('gitleaks','Gitleaks','Gitleaks contributors','Security tools','Secret scanning',['Developers'],'Scan for potential secrets in code and repositories. Treat findings as a starting point for investigation and credential rotation.','https://github.com/gitleaks/gitleaks','Local / CI','Technical setup','Reads files and git history in the scope you provide. A scan does not certify that a repository is secure.','A useful safety step','Gl','lavender'),
make('notion-clipper','Notion Web Clipper','Notion','Plugins','Browser extensions',['Designers','Marketers','Product managers'],'Save reference pages to Notion while you browse. A simple companion for a more intentional research routine.','https://www.notion.com/help/web-clipper','Browser extension','Guided setup','The extension accesses pages you clip and writes to the Notion destination you choose.','Keep the good finds','N↗','butter'),
make('skills','Agent Skills collection','Anthropic','Skills','Reusable instructions',['Developers','Designers','Marketers','Product managers'],'Explore examples of reusable agent instructions. Read the skill and any scripts before adding it to your own workflow.','https://github.com/anthropics/skills','Compatible agent required','Guided setup','Skills may include executable scripts. Review each skill’s license, instructions and requested access.','Make good work repeatable','✳','peach')
,...agentEraPicks,...publishedPicks,...spotlight,...workflowTools,...newPicks,...practicalPicks,...huntPicks,...everydayPicks,...decemberLaunches];
for(const tool of curated)if(['beautiful-ai','chatbase'].includes(tool.id))tool.trial_available=true;
for(const tool of curated)if(pricingReviews[tool.id])Object.assign(tool,pricingReviews[tool.id]);
for(const tool of curated)if(novemberToolRefreshes[tool.id])Object.assign(tool,novemberToolRefreshes[tool.id]);
for (const tool of curated) {
  const release = novemberReleaseNotes[tool.id];
  if (release) Object.assign(tool, {description: tool.description + ' ' + release.description, sourceUrl: release.sourceUrl, directory_updated_at: '2026-11-17'});
}
for (const tool of curated) if (novemberTwentyToolRefreshes[tool.id]) Object.assign(tool, novemberTwentyToolRefreshes[tool.id]);
for(const tool of curated){
 const update=novemberPricing[tool.id];
 if(update)Object.assign(tool, update, {directory_updated_at:update.pricing_checked_at});
}
export function searchTools(items,{category='All',pricing='All',query='',type='All',role='All',level='All',reviewed=false,savedOnly=false,saved=[],sort='editorial'}={}){
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const rows=items.filter(t=>words.every(w=>[t.name,t.publisher,t.type,t.category,t.description,...t.roles].join(' ').toLowerCase().includes(w))&&(pricing==='All'||(t.pricing_model||'Unknown')===pricing||(pricing==='Free trial'&&t.pricing_model==='Paid'&&t.trial_available===true))&&(category==='All'||t.category===category)&&(type==='All'||t.type===type)&&(role==='All'||t.roles.includes(role))&&(level==='All'||t.level===level)&&(!reviewed||t.status==='Documentation reviewed')&&(!savedOnly||saved.includes(t.id)));
 return sort==='recent'?rows.sort((a,b)=>(b.directory_updated_at||b.date||'').localeCompare(a.directory_updated_at||a.date||'')):sort==='az'?rows.sort((a,b)=>a.name.localeCompare(b.name)):rows;
}
export const roles=['Designers','Marketers','Product managers','Developers','Salespeople','Entrepreneurs','Creators','Educators'];
export const types=['AI apps','Workflow tools','MCP servers','Plugins','Connectors','Agents','Skills','Security tools'];
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));


