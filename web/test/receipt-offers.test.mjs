import {test} from 'node:test';
import assert from 'node:assert/strict';
import {listingReceipt,receiptEvent} from '../public/receipt-offers.mjs';
import {businessPage} from '../public/business-views.mjs';

test('the receipt always puts confirmation and support before optional copy and demo services',()=>{
 const html=listingReceipt('tool',{reference:'<fake>',email_sent:false});
 assert.match(html,/&lt;fake&gt;/);
 assert.match(html,/Email delivery is pending/);
 assert.match(html,/no effect on approval/);
 assert.match(html,/Get free support/);
 assert.match(html,/free demo script/);
 assert.ok(html.indexOf('Get free support')<html.indexOf('data-receipt-offer'));
 assert.doesNotMatch(html,/stripe\.com|<fake>/i);
 assert.match(html,/offer=featured/);
 for(const [offer,amount] of [['listing-copy','$99'],['sponsored-demo','$249']]){
  const url=new URL(html.match(new RegExp('href="([^"]+)" data-receipt-offer="'+offer+'"'))[1].replaceAll('&amp;','&'),'https://aisuperpower.cc');
  assert.equal(url.hash,'#request');
  assert.equal(url.searchParams.get('via'),'receipt');
  assert.ok(html.includes(amount));
  const form=businessPage(url.pathname,Object.fromEntries(url.searchParams));
  assert.ok(form.includes('value="'+offer+'" selected'));
  assert.ok(form.includes('id="request"'));
 }
 const service=listingReceipt('service',{reference:'abc',email_sent:true});
 assert.match(service,/emailed you a receipt/);
 assert.doesNotMatch(service,/data-receipt-offer|offer=featured|script ↗/);
});

test('measurement excludes contact data, opt-outs and unrelated submissions',()=>{
 const events=[],scope={location:new URL('https://aisuperpower.cc/submit?x=private'),navigator:{},gtag:(...args)=>events.push(args)};
 receiptEvent('view','listing-copy',scope);
 receiptEvent('click','listing-copy',scope);
 receiptEvent('click','email@sample.invalid',scope);
 receiptEvent('request','listing-copy',scope);
 scope.location=new URL('https://aisuperpower.cc/advertise?via=receipt&offer=listing-copy&reference=private');
 receiptEvent('request','sponsored-demo',scope);
 receiptEvent('request','listing-copy',scope);
 scope.navigator.globalPrivacyControl=true;
 receiptEvent('request','listing-copy',scope);
 assert.deepEqual(events.map(a=>a[1]),['receipt_offer_view','receipt_offer_click','receipt_offer_request']);
 assert.doesNotMatch(JSON.stringify(events),/private|sample.invalid|reference/);
});
