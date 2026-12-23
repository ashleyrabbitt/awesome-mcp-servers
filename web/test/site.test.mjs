import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {curated,searchTools} from '../public/catalog.mjs';
import {renderRoute} from '../public/views.mjs';
import {workflows,guides} from '../public/content.mjs';
import {createServer} from '../server.mjs';
const imported=JSON.parse(await readFile(new URL('../public/imported.json',import.meta.url),'utf8'));
const items=[...curated,...imported];
test('catalog records have unique IDs, sources, honest evidence labels and routable links',()=>{assert.ok(items.length>=1000);assert.equal(new Set(items.map(t=>t.id)).size,items.length);for(const t of items){assert.match(t.id,/^[a-z0-9-]+$/);assert.equal(new URL(t.url).protocol,'https:');assert.equal(new URL(t.sourceUrl).protocol,'https:');assert.ok(t.description);assert.equal(t.tested,false);assert.ok(['Documentation reviewed','Publisher documentation reviewed','Publisher information reviewed','Community listing'].includes(t.status))}assert.ok(curated.length>=586)});
test('search, role, type and review filters intersect and reset correctly',()=>{assert.ok(searchTools(items,{query:'figma',role:'Designers',reviewed:true}).some(t=>t.id==='figma'));assert.equal(searchTools(items,{type:'Plugins',reviewed:true}).length,10);assert.equal(searchTools(items,{query:'no-match-zzzz'}).length,0);assert.equal(searchTools(items,{savedOnly:true,saved:['figma','notion']}).length,2);assert.ok(searchTools(items,{role:'Developers'}).every(t=>t.roles.includes('Developers')));assert.equal(searchTools(items,{reviewed:true}).length,items.filter(t=>t.status==='Documentation reviewed').length)});
test('every workflow resolves its tools and contains an actionable review step',()=>{assert.equal(workflows.length,12);assert.ok(guides.length>=50);assert.equal(new Set(guides.map(g=>g.id)).size,guides.length);for(const w of workflows){assert.ok(w.tools.every(id=>curated.some(t=>t.id===id)));assert.equal(w.steps.length,3);assert.ok(w.prompt&&w.review&&w.output)}});
test('untrusted query and catalog strings are escaped in rendered HTML',()=>{const attack='<img src=x onerror=alert(1)>';assert.ok(!renderRoute('/directory?role='+encodeURIComponent(attack),items).includes(attack));assert.ok(!renderRoute('/contact?topic='+encodeURIComponent(attack),items).includes(attack));const evil={...curated[0],id:'malicious',name:attack,description:attack,publisher:attack};const html=renderRoute('/tools/malicious',[evil]);assert.ok(!html.includes(attack));assert.ok(html.includes('&lt;img'))});
test('public pages are rendered without JavaScript and do not imply live inspection',async()=>{const index=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');assert.match(index, /<h1[^>]*>Find the right AI tool/);assert.equal(index.split('id="task-search"').length,2);assert.ok(index.includes('href="/guides/ten-ai-tools-comparison-field-guide"'));assert.ok(index.includes('AI Superpower'));const detail=await readFile(new URL('../dist/tools/figma/index.html',import.meta.url),'utf8');assert.ok(detail.includes('Figma MCP'));assert.ok(detail.includes('Not connection-tested'));const demo=renderRoute('/inspector',items);assert.ok(demo.includes('Demo only'));assert.ok(!demo.includes('type="password"'))});
test('HTTP serves real pages, enforces methods, handles missing paths and excludes source files',async()=>{const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;try{let r=await fetch(base+'/health');assert.equal(r.status,200);assert.equal((await r.json()).status,'ok');r=await fetch(base+'/tools/figma');assert.equal(r.status,200);assert.match(r.headers.get('content-security-policy'),/object-src 'none'/);assert.equal(r.headers.get('x-content-type-options'),'nosniff');assert.ok((await r.text()).includes('Figma MCP'));r=await fetch(base+'/server.mjs');assert.equal(r.status,404);r=await fetch(base+'/no-such-page');assert.equal(r.status,404);r=await fetch(base+'/imported.json',{method:'POST'});assert.equal(r.status,405);r=await fetch(base+'/%00');assert.equal(r.status,400);r=await fetch(base+'/assets/hero.webp',{method:'HEAD'});assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'image/webp');assert.equal(await r.text(),'')}finally{await new Promise(resolve=>server.close(resolve))}});

test('missions, power stacks and category discovery resolve tools and render usable pages',async()=>{const {missions}=await import('../public/discovery.mjs');assert.equal(missions.length,30);assert.equal(missions.filter(x=>x.steps).length,20);for(const m of missions){assert.ok(renderRoute('/missions/'+m.id,items).includes(m.title));if(m.steps){assert.equal(m.steps.length,3);assert.ok(m.tools.every(id=>curated.some(t=>t.id===id)));assert.ok(renderRoute('/stacks/'+m.id,items).includes('Your human checkpoint'))}}const rows=searchTools(items,{category:'Marketing'});assert.ok(rows.length);assert.ok(rows.every(x=>x.category==='Marketing'));assert.ok(renderRoute('/directory?category=Marketing',items).includes('id="category-filter"'));assert.ok(renderRoute('/stacks',items).includes('20 guided starting points'))});
test('share links allow only known tool IDs and progress discards invalid records',async()=>{const {parseSharedTools,cleanProgress}=await import('../public/power-state.mjs');const {missions}=await import('../public/discovery.mjs');assert.deepEqual(parseSharedTools('figma,unknown,figma,notion,<script>',items),['figma','notion']);assert.deepEqual(cleanProgress({prototype:[0,0,3,4,-1,'1'],unknown:[0]},missions),{prototype:[0,3]});const html=renderRoute('/shared?tools=figma,notion,unknown',items);assert.ok(html.includes('Save these 2 tools'));assert.ok(!html.includes('data-save="unknown"'));assert.ok(renderRoute('/hq',items,{saved:['figma'],progress:{prototype:[0]}}).includes('1 of 4 checkpoints complete'));assert.ok(renderRoute('/stacks/prototype',items,{progress:{prototype:[0]}}).includes('data-progress="prototype:0" checked'))});

test('planner explains matches and prompts respect role and search filters',async()=>{const {findMissions}=await import('../public/planner.mjs');const {missions}=await import('../public/discovery.mjs');assert.ok(findMissions(missions,'build a website','Designers').matches.some(x=>x.mission.id==='prototype'));assert.ok(findMissions(missions,'investigate a bug','Developers').matches.some(x=>x.mission.id==='debug'));assert.equal(findMissions(missions,'zzqxx', 'All').matches.length,0);assert.ok(findMissions(missions,'campaign','Marketers').matches.every(x=>x.mission.role==='Marketers'));assert.ok(renderRoute('/planner?goal=website',items).includes('Why this appeared:'));assert.ok(renderRoute('/prompts?query=prototype',items).includes('3 prompts for you'));assert.ok(!renderRoute('/planner?goal=%3Cscript%3E',items).includes('<script>'))});

test('catalog refresh preserves typed drafts, selected roles, checkboxes and cursor',async()=>{const {captureInputs,restoreInputs}=await import('../public/input-state.mjs');const doc={activeElement:null};const control=(id,type,value)=>({id,name:id,type,value,checked:false,ownerDocument:doc,selectionStart:null,selectionEnd:null,focus(){doc.activeElement=this},setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}});const old=[control('goal','text','Build a website'),control('role','select-one','Designers'),control('checkpoint','checkbox','on')];old[2].checked=true;doc.activeElement=old[0];old[0].selectionStart=6;old[0].selectionEnd=6;const draft=captureInputs({querySelectorAll:()=>old});const fresh=[control('goal','text',''),control('role','select-one','All'),control('checkpoint','checkbox','on')];restoreInputs({querySelectorAll:()=>fresh},draft);assert.equal(fresh[0].value,'Build a website');assert.equal(fresh[1].value,'Designers');assert.equal(fresh[2].checked,true);assert.equal(doc.activeElement,fresh[0]);assert.equal(fresh[0].selectionStart,6)});

test('power collections resolve listings and the expanded library resolves copy targets',async()=>{const {powerCollections,extraPrompts,spotlight}=await import('../public/spotlight.mjs');const {missions}=await import('../public/discovery.mjs');assert.equal(spotlight.length,14);assert.equal(extraPrompts.length,14);for(const c of powerCollections){assert.ok(c.ids.every(id=>items.some(t=>t.id===id)));assert.ok(missions.some(m=>m.id===c.mission));assert.ok(renderRoute('/collections/'+c.id,items).includes(c.title))}assert.ok(renderRoute('/collections/agents',items).includes('Build an agent of your own'));assert.ok(renderRoute('/prompts',items).includes('40 prompts for you'));assert.ok(!renderRoute('/prompts?query=Brief%20an%20agent',items).includes('/stacks/agent-brief'));assert.ok(renderRoute('/power-map',items).includes('Your powers, mapped.'))});


test('November Product Hunt ranks resolve to fifty distinct searchable catalog entries', async () => {
  const {novemberLeaders, novemberLeaderPicks} = await import('../public/november-leaderboard.mjs');
  const page = renderRoute('/product-hunt-picks', items, {});
  const catalog = new Map(items.map(tool => [tool.id, tool]));
  assert.equal(novemberLeaders.length, 50);
  assert.equal(new Set(novemberLeaders.map(row => row.id)).size, 50);
  assert.equal(novemberLeaderPicks.length, 32);
  for (const {id, launch, discoveryUrl} of novemberLeaders) {
    assert.ok(catalog.has(id), id);
    assert.ok(page.includes('href="/tools/' + id + '"'), launch);
    assert.ok(page.includes(discoveryUrl), launch);
  }
  for (const id of ['floot', 'chatgpt', 'claude']) {
    const {launch} = novemberLeaders.find(row => row.id === id);
    assert.ok(searchTools(items, {query: launch}).some(tool => tool.id === id), launch);
  }
});


test('November 29 Product Hunt picks resolve to dated profiles and news', () => {
  const page = renderRoute('/product-hunt-picks', items, {});
  const news = renderRoute('/news/product-hunt-november-29-voice-publishing-skill-checks', items, {});
  for (const id of ['wellows-2', 'amazon-ergo', 'next-gen-zaps', 'voice-cursor', 'nashra', 'skillland']) {
    assert.ok(items.some(tool => tool.id === id), id);
    assert.ok(page.includes('href="/tools/' + id + '"'), id);
  }
  assert.ok(page.includes('id="november-29-picks"'));
  assert.ok(page.includes('Product Hunt · #1 on Nov 29'));
  assert.ok(news.includes('Curated by Ashley Kays'));
  assert.ok(news.includes('2026-11-29'));
});

test('December 2 Product Hunt picks resolve to profiles and a sourced brief', () => {
  const page = renderRoute('/product-hunt-picks', items, {});
  const news = renderRoute('/news/product-hunt-december-2-wellows-ergo-zaps-review-points', items, {});
  for (const id of ['wellows-2', 'amazon-ergo', 'next-gen-zaps']) {
    assert.ok(items.some(tool => tool.id === id), id);
    assert.ok(page.includes('href="/tools/' + id + '"'), id);
    assert.ok(renderRoute('/tools/' + id, items, {}).includes('Product Hunt'));
  }
  assert.ok(page.includes('id="december-2-picks"'));
  assert.ok(news.includes('Product Hunt daily leaderboard, December 2, 2026'));
});

test('direct offer links select the requested service in the initial HTML', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  for (const [path, offer] of [
    ['/work-with-us?offer=training', 'training'],
    ['/work-with-us?offer=launch-kit', 'launch-kit'],
    ['/advertise?offer=featured', 'featured'],
    ['/work-with-us?offer=unknown', 'working-session']
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    assert.ok((await response.text()).includes('<option value="' + offer + '" selected>'), path);
  }
});
