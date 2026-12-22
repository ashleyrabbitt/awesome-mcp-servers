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
 assert.equal(launchAdditions.filter(t=>t.launchCollection).length,171);
 assert.equal(launchAdditions.filter(t=>t.tag==='Launch resources').length,17);
 assert.equal(new Set(launchAdditions.map(t=>t.id)).size,launchAdditions.length);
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

import {publisherPage,byline} from '../public/publishers.mjs';
import {rotation} from '../public/business.mjs';
test('publishers use public labels and never take identities from contact records',()=>{
 const data=[{id:'example',name:'Calculator',publisher:'Photo Studio',category:'Marketing',contact_email:'name@example.org'},
  {id:'demo',name:'Demo',publisher:'Photo Studio',category:'Video'},
  {id:'x',publisher:'test@example.org',name:'Private profile'}];
 assert.equal(byline(data[2]),'');
 const profile=publisherPage('/publishers?tool=example',data);
 assert.match(profile,/2 listed products/);
 assert.doesNotMatch(profile,/example.org|Private profile/);
 assert.match(publisherPage('/publishers?q=calculator',data),/1 matching publishers/);
 assert.match(renderRoute('/publishers',data),/Find a publisher/);
});
test('ad placement order rotates and expired, duplicate, unknown and discontinued records stay out',()=>{
 const items=[{id:'a'},{id:'b'},{id:'c',availability:'discontinued'},{id:'d'}];
 const weekly=[{tool_id:'a'},{tool_id:'unknown'}];
 const monthly=[{tool_id:'a'},{tool_id:'b'},{tool_id:'c'},{tool_id:'d',ends_at:'1970-01-01T00:00:00Z'}];
 assert.deepEqual(rotation(weekly,monthly,items,0).map(t=>t.tool_id),['a','b']);
 assert.deepEqual(rotation(weekly,monthly,items,60000).map(t=>t.tool_id),['b','a']);
 assert.deepEqual(rotation([],[],items,0),[]);
});
