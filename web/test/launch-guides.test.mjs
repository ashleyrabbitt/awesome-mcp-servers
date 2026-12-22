import test from 'node:test';
import assert from 'node:assert/strict';
import {launchGuideRoutes,launchGuidePage,launchGuideMeta,workshopResults} from '../public/launch-guides.mjs';
import {taskRoutes} from '../public/task-guides/tasks.mjs';
import {comparisons} from '../public/power-path.mjs';

test('launch resources render complete standalone pages with unique metadata',()=>{
  const titles = new Set();
  const descriptions = new Set();
  assert.equal(launchGuideRoutes.length,19);
  for(const path of launchGuideRoutes){
    const html=launchGuidePage(path);
    const {title,description}=launchGuideMeta(path);
    assert.ok(title && description.length>=85,path);
    titles.add(title);
    descriptions.add(description);
    assert.equal(html.match(/<h1>/g)?.length,1,path);
    assert.doesNotMatch(html,/undefined|<script|href="(?:javascript:|#|")/i);
    assert.match(html,/href="\/launches"/);
    assert.match(html,/href="\/submit"/);
  }
  assert.equal(titles.size,launchGuideRoutes.length);
  assert.equal(descriptions.size,launchGuideRoutes.length);
  for(const path of ['/where-to-launch/does-not-exist','/best/no','/alternatives','/','__proto__']){
    assert.equal(launchGuidePage(path),'');
    assert.equal(launchGuideMeta(path),null);
  }
});

test('hub reaches all guides, and all links to tasks, comparisons and launches resolve',()=>{
  const hub=launchGuidePage('/where-to-launch');
  const paths=new Set([...launchGuideRoutes,...taskRoutes,...comparisons.map(c=>'/comparisons/'+c.id)]);
  for(const path of launchGuideRoutes){
    assert.ok(hub.includes('href="'+path+'"'),path);
    const html=launchGuidePage(path);
    for(const [,href] of html.matchAll(/href="([^"]+)"/g)){
      if(/^\/(where-to-launch|ai-tasks|comparisons|best)\//.test(href))assert.ok(paths.has(href),href);
    }
    if(path.startsWith('/where-to-launch/')&&!path.endsWith('checklist')){
      assert.match(html,/Try this example/);
      assert.match(html,/What to measure/);
      assert.equal(html.match(/<li><h2>/g)?.length,3,path);
    }
  }
});

test('launch checklist is printable without scripts and there are no hidden tasks',()=>{
  const html=launchGuidePage('/where-to-launch/checklist');
  const rows=[...html.matchAll(/<label><input type="checkbox" data-lg-check="(\d+)"><span>[^<]+<\/span><\/label>/g)];
  assert.equal(rows.length,13);
  assert.equal(new Set(rows.map(x=>x[1])).size,rows.length);
  assert.ok(html.includes('max="'+rows.length+'"'));
});

test('community guidance acknowledges platform restrictions and links to primary rules',()=>{
  const hn=launchGuidePage('/where-to-launch/show-hn');
  assert.match(hn,/write their own/);
  assert.match(hn,/news\.ycombinator\.com\/newsguidelines/);
  assert.match(launchGuidePage('/where-to-launch/product-hunt'),/prohibits soliciting/);
  assert.match(launchGuidePage('/where-to-launch/reddit'),/support\.reddithelp\.com/);
});

test('worked example uses five publishable launch products and both discovery paths',async()=>{
  const {launchAdditions}=await import('../public/launch-products.mjs');
  const path='/where-to-launch/product-photo-workshop';
  const html=launchGuidePage(path);
  const slugs=[...html.matchAll(/href="\/tools\/([a-z0-9-]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(slugs).size,5);
  for(const id of slugs)assert.ok(launchAdditions.some(t=>t.id===id),id);
  for(const page of ['/best','/where-to-launch'])assert.ok(launchGuidePage(page).includes('href="'+path+'"'));
  assert.match(html,/fictional launch/);
});
test('workshop calculations reject inconsistent inputs and handle empty cohorts',()=>{
  assert.equal(workshopResults([60,12,8,6]),'Request rate 20% · Attendance among confirmed guests 75% · Visitors who attended 10%');
  assert.match(workshopResults([0,0,0,0]),/unavailable/);
  assert.match(workshopResults([10,11,5,4]),/at most/);
  for(const bad of [NaN,-1,1.5,Infinity,'1'])assert.match(workshopResults([10,4,3,bad]),/whole numbers/);
});
