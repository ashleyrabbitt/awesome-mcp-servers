import test from 'node:test';
import assert from 'node:assert/strict';
import {renderRoute} from '../public/views.mjs';
import {curated} from '../public/catalog.mjs';
import {listingReceipt} from '../public/receipt-offers.mjs';
import {businessPage} from '../public/business-views.mjs';
import {featuredPlacementHref} from '../public/featured-placement.mjs';
import {campaignInquiry} from '../public/business.mjs';
import {createServer} from '../server.mjs';

const editorial=/never changes approval, review speed or editorial ranking/;

function featuredLink(html,via){
 const match=html.match(new RegExp('href="([^"]+)"[^>]*data-featured-placement="'+via+'"'));
 assert.ok(match, 'missing featured placement link for '+via);
 return new URL(match[1].replaceAll('&amp;','&'),'https://aisuperpower.cc');
}

test('tool submit keeps the free form and adds an optional $49 featured placement card',()=>{
 const html=renderRoute('/submit',curated);
 assert.match(html,/id="listing-form"/);
 assert.match(html,/Send for review/);
 assert.match(html,/Free to submit. No payment or newsletter subscription required/);
 assert.match(html,/id="featured-placement"/);
 assert.match(html,/Featured Placement/);
 assert.match(html,/\$49/);
 assert.match(html,/7 days/i);
 assert.match(html,editorial);
 assert.match(html,/\$99 copy review/);
 assert.match(html,/\$249 captioned demo/);
 assert.doesNotMatch(html,/\$49[–-]\$99|buy\.stripe\.com|stripe\.com/i);
 const url=featuredLink(html,'submit');
 assert.equal(url.pathname,'/advertise');
 assert.equal(url.searchParams.get('offer'),'featured');
 assert.equal(url.searchParams.get('via'),'submit');
 assert.equal(url.hash,'#request');
 const form=businessPage(url.pathname,Object.fromEntries(url.searchParams));
 assert.ok(form.includes('value="featured" selected'));
 assert.ok(form.includes('id="request"'));
 assert.match(form,/Approved listing and agreed dates required/);
});

test('service and workflow submissions stay free and do not show the featured placement card',()=>{
 for(const path of ['/submit?kind=service','/submit?kind=workflow']){
  const html=renderRoute(path,curated);
  assert.match(html,/id="listing-form"/);
  assert.doesNotMatch(html,/id="featured-placement"|data-featured-placement/);
 }
 assert.match(renderRoute('/submit?kind=service',curated),/copywriting and demo services/);
 assert.doesNotMatch(renderRoute('/submit?kind=service',curated),/featured placement/);
});

test('the receipt keeps confirmation first and offers featured placement only after a tool submission',()=>{
 const html=listingReceipt('tool',{reference:'abc',email_sent:true});
 assert.ok(html.indexOf('Get free support')<html.indexOf('Featured Placement'));
 assert.match(html,/Featured Placement/);
 assert.match(html,/\$49/);
 assert.match(html,/7 days/i);
 assert.match(html,editorial);
 assert.match(html,/after approval/i);
 assert.match(html,/\$99/);
 assert.match(html,/\$249/);
 assert.doesNotMatch(html,/buy\.stripe\.com|stripe\.com/i);
 const url=featuredLink(html,'receipt');
 assert.equal(url.searchParams.get('offer'),'featured');
 assert.equal(url.searchParams.get('via'),'receipt');
 assert.equal(url.hash,'#request');
 const service=listingReceipt('service',{reference:'abc',email_sent:true});
 assert.doesNotMatch(service,/Featured Placement|offer=featured|data-featured-placement/);
});

test('featured placement request links stay on the existing advertise anchor',()=>{
 assert.equal(featuredPlacementHref('submit'),'/advertise?offer=featured&via=submit#request');
 assert.equal(featuredPlacementHref('receipt'),'/advertise?offer=featured&via=receipt#request');
 assert.equal(featuredPlacementHref(),'/advertise?offer=featured#request');
});

test('direct service and workflow submit links render without the featured placement card',async t=>{
 const server=createServer();
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const base='http://127.0.0.1:'+server.address().port;
 const tool=await (await fetch(base+'/submit')).text();
 assert.match(tool,/id="featured-placement"/);
 for(const path of ['/submit?kind=service','/submit?kind=workflow']){
  const html=await (await fetch(base+path)).text();
  assert.match(html,/id="listing-form"/);
  assert.doesNotMatch(html,/id="featured-placement"|data-featured-placement/);
 }
});

test('makers can find an approved listing or keep a pending submission free',()=>{
 const card=renderRoute('/submit',curated).split('id="featured-placement"')[1].split('</article>')[0];
 assert.match(card,/href="#listing-form"/);
 assert.match(card,/href="\/maker" target="_blank" rel="noopener noreferrer"/);
 assert.match(card,/Promote this tool/);
 const receipt=listingReceipt('tool',{reference:'test',email_sent:false});
 assert.match(receipt,/Your new listing is pending/);
 assert.doesNotMatch(receipt,/Request a week now/i);
 const form=businessPage('/advertise',{offer:'featured',tool:'my-tool'});
 assert.match(form,/name="tool_id" type="text" value="my-tool"[^>]*required/);
 assert.match(form,/For published tools only/);
 assert.doesNotMatch(form,/buy\.stripe\.com|checkout\.stripe\.com/);
 for(const offer of ['listing-copy','listing-help','training']) {
  assert.doesNotMatch(businessPage('/advertise',{offer}),/name="tool_id"[^>]*required/);
 }
});

test('a pasted listing URL sends only its slug, without changing consent',()=>{
 const draft={offer:'featured',details:'A fictional product for a test audience.',consent:false};
 for(const value of ['my-tool',' /tools/my-tool/ ','https://aisuperpower.cc/tools/my-tool?utm_source=test#about','https://www.aisuperpower.cc/tools/my-tool/']){
  assert.deepEqual(campaignInquiry({...draft,tool_id:value}),{...draft,tool_id:'my-tool'});
 }
 for(const value of ['','  ','https://other.invalid/tools/my-tool','https://aisuperpower.cc.attacker.invalid/tools/my-tool','https://aisuperpower.cc/tools/my-tool/other','/tools/a','my tool']){
  assert.throws(()=>campaignInquiry({...draft,tool_id:value}),/Maker Desk/);
 }
 assert.equal(campaignInquiry({offer:'listing-help',tool_id:''}).tool_id,'');
});
