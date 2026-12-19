import test from 'node:test';
import assert from 'node:assert/strict';
import {businessPage,accountView,submissionQueue,adminView} from '../public/business-views.mjs';
import {handleBusiness,hash} from '../functions/superpowers-business/business.mjs';

const rows=Array.from({length:52},(_,i)=>({name:'Sample '+i,id:'reference-'+i,kind:'tool',created_at:'2026-12-15',website:'https://example.com/'+i,description:'Example',status:'pending',contact_email:'maker@example.invalid',review_notes:i===2?'<script>untrusted</script>':''}));
const order_id='11111111-1111-4111-a111-111111111111';
const maker={email:'maker@example.invalid',submissions:[],orders:[],owners:[],changes:[],metrics:[]};

test('promotion is offered for approved tool submissions only',()=>{
 const pending=accountView({...maker,submissions:rows.slice(0,1)},[]);
 assert.doesNotMatch(pending,/data-maker-feature-offer|Promote this tool/);
 assert.match(pending,/Request a correction or withdrawal/);
 const accepted=accountView({...maker,submissions:[{...rows[0],status:'accepted',published_tool_id:'sample-1'}]},[]);
 assert.match(accepted,/data-maker-feature-offer="sample-1"/);
 assert.match(accepted,/offer=featured&amp;tool=sample-1#request/);
});

test('review queue is searchable, paged, highlights repeat destinations and escapes internal notes',()=>{
 const records=[...rows,{...rows[0],website:'https://www.example.com/0/?utm_campaign=test'}];
 const first=submissionQueue(records);
 assert.equal((first.match(/data-business="review"/g)||[]).length,25);
 assert.match(first,/Choose a decision/);
 assert.doesNotMatch(first,/<script>/);
 assert.match(submissionQueue(records,'','duplicate'),/1–2 of 2/);
 assert.match(submissionQueue(rows,'reference-50'),/Sample 50/);
 assert.match(submissionQueue(rows,'','',2),/51–52 of 52/);
 assert.match(submissionQueue(rows,'','draft'),/1–1 of 1/);
 assert.doesNotMatch(submissionQueue([{...rows[0],status:'declined'}]),/Sample 0/);
});

test('public cards lead to the correct offers, support is separate and the checkout stays private',()=>{
 for(const id of ['listing-copy','sponsored-demo','launch-campaign','featured','launch-kit','listing-help']){
  const html=businessPage('/advertise',{offer:id});
  assert.ok(html.includes('value="'+id+'" selected'));
  assert.ok(html.includes('offer='+id+'#request'));
  assert.doesNotMatch(html,/buy.stripe.com/);
  assert.match(html,/Submit free/);
 }
 const html=businessPage('/advertise');
 for(const price of ['$99','$249','$497','$49','From $1,500'])assert.ok(html.includes(price));
});

test('inquiry writes match prices, never send to invalid addresses and mark support separately',async()=>{
 const key='z'.repeat(64),digest=await hash(key);
 for(const [offer,price] of [['listing-copy',9900],['sponsored-demo',24900],['launch-campaign',0],['listing-help',0]]){
  const writes=[],counts=[];
  const fetcher=async(url,opts)=>{
   if(url.includes('superpowers_config'))return Response.json([{value:digest}]);
   if(url.includes('superpowers_rate'))return Response.json(true);
   if(url.includes('/superpowers_orders?'))return Response.json([]);
   if(url.endsWith('/superpowers_orders')){writes.push(JSON.parse(opts.body));return Response.json([])}
   if(url.endsWith('superpowers_count')){counts.push(JSON.parse(opts.body));return Response.json(true)}
   throw Error('Unexpected request')
  };
  const data={request_id:order_id,name:'Test maker',email:maker.email,details:'This is a sample inquiry for the test.',offer,consent:true,amount:7};
  const run=async d=>handleBusiness(new Request('https://example.invalid',{method:'POST',headers:{'x-superpowers-key':key},body:JSON.stringify({action:'inquiry',data:d})}),{env:()=> 'https://db.invalid',fetcher});
  assert.equal((await run({...data,consent:false})).status,400);
  assert.equal((await run({...data,offer:'featured'})).status,400);
  const resp=await run(data);assert.equal(resp.status,200);
  assert.equal(writes.length,1);
  assert.equal(writes[0].offer,offer);assert.equal(writes[0].amount,price);
  assert.equal(counts.length,offer==='listing-help'?0:1);
 }
});
test('approval requires configured checkout and keeps support out of payment requests',()=>{
 const order={id:order_id,status:'requested',email:maker.email,offer:'listing-copy',name:'Test',amount:9900};
 const data={...maker,orders:[order],payments:[],placements:[],mail:[],catalog:[]};
 assert.doesNotMatch(adminView(data),/data-business="approve-order"/);
 assert.match(adminView({...data,checkoutOffers:['listing-copy']}),/data-business="approve-order"/);
 assert.doesNotMatch(adminView({...data,orders:[{...order,offer:'listing-help',amount:0}]}),/data-business="approve-order"/);
});
test('feature offer measurement checks the signed-in maker and keeps their first qualifying view',async()=>{
 const key='a'.repeat(64), digest=await hash(key), session='b'.repeat(64);
 const writes=[];
 const fetcher=async(url,options)=>{
  if(url.includes('superpowers_config'))return Response.json([{value:digest}]);
  if(url.includes('superpowers_sessions'))return Response.json([{email:maker.email}]);
  if(url.includes('superpowers_admins'))return Response.json([]);
  if(url.includes('superpowers_tools'))return Response.json([{id:'sample-1'}]);
  if(url.includes('superpowers_submissions')){
   writes.push({url,method:options.method,body:JSON.parse(options.body)});
   return new Response(null,{status:204});
  }
  throw Error('Unexpected request');
 };
 const run=token=>handleBusiness(new Request('https://example.invalid',{method:'POST',
  headers:{'x-superpowers-key':key},body:JSON.stringify({action:'track',session:token,
   data:{kind:'maker_feature_offer_view',tool_id:'sample-1'}})}),{env:()=>'https://db.invalid',fetcher});
 assert.equal((await run('')).status,401);
 assert.equal((await run(session)).status,200);
 assert.equal(writes.length,1);
 assert.equal(writes[0].method,'PATCH');
 const filter=new URL(writes[0].url).searchParams;
 assert.equal(filter.get('contact_email'),'eq.'+maker.email);
 assert.equal(filter.get('status'),'eq.accepted');
 assert.equal(filter.get('published_tool_id'),'eq.sample-1');
 assert.equal(filter.get('feature_offer_seen_at'),'is.null');
 assert.ok(Date.parse(writes[0].body.feature_offer_seen_at));
});
