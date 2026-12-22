import test from 'node:test';
import assert from 'node:assert/strict';
import {launchBoard,launchPaths,monday,shiftWeek,editions,filterCollection,collectionItems,monthRanking,launchRows,spotlight} from '../public/launch-board.mjs';
import {launchGuideRoutes} from '../public/launch-guides.mjs';
import {launchProducts,launchAdditions} from '../public/launch-products.mjs';
import {renderRoute} from '../public/views.mjs';
import {pageSEO} from '../public/seo.mjs';

test('the December collection has unique records, no imported engagement and no link on cautions',()=>{
 assert.equal(launchProducts.length,185);
 assert.equal(new Set(launchProducts.map(t=>t.id)).size,185);
 assert.equal(new Set(launchProducts.map(t=>t.group)).size,26);
 assert.equal(launchAdditions.length,171);
 assert.equal(launchProducts.filter(t=>t.existing).length,8);
 for(const t of launchProducts){
  assert.match(t.id,/^[a-z0-9-]+$/);assert.ok(t.firstTry&&t.description);
  assert.equal(t.votes,undefined);assert.equal(t.clicks,undefined);
  if(t.referenceOnly){assert.doesNotMatch(launchRows([t]),/href=|data-save|data-launch-summary/);continue}
  const url=new URL(t.url);assert.equal(url.protocol,'https:');assert.ok(!url.username&&!url.password);
 }
 assert.equal(filterCollection(collectionItems(launchAdditions),'formsubmit','Developer Tools')[0].id,'formsubmit');
 assert.equal(filterCollection(collectionItems([]),'','AI and Machine Learning').length,26);
});
test('Monday UTC turns over across calendar years and accepted listings take precedence',()=>{
 const a='2026-12-27T23:59:59Z',b='2026-12-28T00:00:00Z';
 assert.equal(monday(a),'2026-12-21');assert.equal(monday(b),'2026-12-28');
 assert.equal(shiftWeek(monday(b),1),'2027-01-04');
 const tools=[...launchProducts,{id:'new-tool'}],calendar={slots:[{id:'new-tool',week:'2026-12-28'}]};
 const last=editions(tools,calendar,a);
 assert.equal(last.size,1);assert.equal(last.get(monday(a)).length,10);
 const current=editions(tools,calendar,b);
 assert.deepEqual(current.get(monday(a)),last.get(monday(a)));
 assert.equal(current.get(monday(b)).length,10);assert.equal(current.get(monday(b))[0].id,'new-tool');
 assert.ok(![...current.values()].flat().some(t=>t.referenceOnly));
});
test('monthly rankings use only the correct month, hide zero visits and removed listings',()=>{
 const rows=[{id:'a',name:'A'}, {id:'b',name:'B'}, {id:'c',name:'C',availability:'discontinued'}];
 const stats=[{tool_id:'a',this_month:4,last_month:0},{tool_id:'b',this_month:0,last_month:9},{tool_id:'c',this_month:75,last_month:80}];
 assert.deepEqual(monthRanking(rows,stats,'this_month'),[rows[0]]);
 assert.deepEqual(monthRanking(rows,stats,'last_month'),[rows[1]]);
 assert.doesNotMatch(spotlight(rows,stats),/tools\/(?:b|c)"/);
 const escaped=launchRows([{id:'a',name:'<script>',description:'<img>',category:'<svg>'}]);
 assert.doesNotMatch(escaped,/<script>|<img>/);
});
test('launch hub, archives, collection and guides render through the main router with canonical URLs',()=>{
 for(const path of [...launchPaths,...launchGuideRoutes]){
   const html=renderRoute(path,launchAdditions),seo=pageSEO(path,launchAdditions,html);
   assert.equal(html.match(/<h1[ >]/g)?.length,1,path);assert.equal(seo.noindex,false,path);
   assert.equal(seo.canonical,'https://aisuperpower.cc'+path);
 }
 assert.match(launchBoard('/launches',launchProducts,{}, {now:'2026-12-22'}),/href="\/tools\/formsubmit"/);
 assert.match(launchBoard('/launch-archive?week=bad',launchProducts,{}, {now:'2026-12-22'}),/Dec 21/);
});
