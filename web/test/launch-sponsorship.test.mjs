import test from 'node:test';
import assert from 'node:assert/strict';
import {accountView,activityView,adminView,businessPage,featuredMondays} from '../public/business-views.mjs';
import {campaignInquiry} from '../public/business.mjs';
import {handleBusiness,hash} from '../functions/superpowers-business/business.mjs';

const today=new Date('2026-12-22T13:15Z');
const maker={email:'maker@example.invalid',orders:[],submissions:[],owners:[],changes:[],metrics:[]};
const details='Help a teacher compare a tool for planning lessons.';

test('featured week picker crosses into January, skips current Mondays and preserves request notes',()=>{
 const dates=featuredMondays(today).map(([day])=>day);
 assert.equal(dates.length,12);
 assert.ok(dates.every(day=>new Date(day).getUTCDay()===1));
 assert.deepEqual(dates.slice(0,2),['2026-12-28','2027-01-04']);
 assert.equal(featuredMondays('2026-12-28T00:00Z')[0][0],'2027-01-04');
 assert.equal(featuredMondays('2026-12-27T23:59Z')[0][0],'2026-12-28');
 const v={offer:'featured',featured_week:'2026-12-28',preferred_time:'Can also start one week later.'};
 assert.deepEqual(campaignInquiry(v,today),{offer:'featured',preferred_time:'7 days starting 2026-12-28 UTC · Can also start one week later.'});
 for(const day of ['2026-12-21','2026-12-24','not-a-date'])assert.throws(()=>campaignInquiry({...v,featured_week:day},today),/Monday/);
 assert.deepEqual(campaignInquiry({...v,offer:'listing-help'},today),{offer:'listing-help',preferred_time:v.preferred_time});
});

test('quote cards preserve the listing and stay separate from payment and editorial decisions',()=>{
 for(const offer of ['spotlight','monthly-ad','featured']){
  const html=businessPage('/advertise',{offer,tool:'test-tool'});
  assert.ok(html.includes('offer='+offer+'&amp;tool=test-tool#request'));
  assert.ok(html.includes('value="'+offer+'" selected'));
  assert.equal(html.includes('data-featured-week hidden'),offer!=='featured');
  assert.equal(html.includes('data-campaign-quote hidden'),offer==='featured');
  assert.doesNotMatch(html,/buy.stripe.com/);
  assert.match(html,/Submit free/);
  assert.match(html,/never changes approval, review speed or editorial ranking/);
 }
 assert.throws(()=>campaignInquiry({offer:'monthly-ad',details:'Brief'}),/20 characters/);
 assert.throws(()=>campaignInquiry({offer:'spotlight',details:'x'.repeat(2000)}),/Shorten/);
});

test('existing business function records requests with provider prices and quote details',async()=>{
 const key='a'.repeat(40),digest=await hash(key);
 for(const [offer,amount,prefix] of [['spotlight',0,'[30-day spotlight quote]'],['monthly-ad',0,'[Monthly ad campaign quote]'],['featured',4900,'Help a teacher']]){
  const writes=[];
  const fetcher=async(url,init)=>{
   if(url.includes('superpowers_config'))return Response.json([{value:digest}]);
   if(url.includes('superpowers_rate')||url.includes('superpowers_count'))return Response.json(true);
   if(url.includes('superpowers_tools'))return Response.json([{id:'test-tool'}]);
   if(url.includes('superpowers_orders?'))return Response.json([]);
   if(url.endsWith('superpowers_orders')){writes.push(JSON.parse(init.body));return Response.json([])}
   throw Error('Unexpected request');
  };
  const data=campaignInquiry({offer,request_id:crypto.randomUUID(),details,consent:true,email:maker.email,name:'Sample Maker',amount:999,featured_week:'2026-12-28',tool_id:'test-tool'},today);
  const response=await handleBusiness(new Request('https://example.invalid',{method:'POST',headers:{'x-superpowers-key':key},body:JSON.stringify({action:'inquiry',data})}),{env:()=> 'https://db.invalid',fetcher});
  assert.equal(response.status,200);
  assert.equal(writes.length,1);
  assert.equal(writes[0].amount,amount);
  assert.equal(writes[0].offer,amount?'featured':'launch-campaign');
  assert.ok(writes[0].details.startsWith(prefix));
  assert.equal(writes[0].preferred_time,amount?'7 days starting 2026-12-28 UTC':'');
 }
});

test('maker slots appear for accepted tools, moderation on admin only, CTR excludes directory clicks',()=>{
 const subs=['pending','accepted'].map(status=>({name:status,id:status,status,published_tool_id:status}));
 const html=accountView({...maker,submissions:subs},[]);
 assert.match(html,/data-launch-slot="accepted"/);
 assert.doesNotMatch(html,/data-launch-slot="pending"|data-launch-moderation/);
 assert.match(adminView({...maker,payments:[],placements:[],mail:[],catalog:[]}),/data-launch-moderation/);
 const r=activityView({metrics:[['featured_click',3],['featured_impression',120],['tool_click',70]].map(([kind,count])=>({tool_id:'tool',kind,count}))});
 assert.equal((r.match(/2\.50%/g)||[]).length,2);
 assert.match(activityView(maker),/—<\/strong><span>Sponsored CTR/);
});
