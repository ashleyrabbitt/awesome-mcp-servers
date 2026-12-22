import test from 'node:test';
import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {createHash} from 'node:crypto';
import {sponsorDeskView} from '../public/sponsor-desk.mjs';
import {launchRequest} from '../launch-api.mjs';
import {handleLaunch} from '../functions/superpowers-launch/launch.mjs';
const id=crypto.randomUUID(),session='d'.repeat(64),key='k'.repeat(40);
const sample={id,tool_id:'demo',confirmed:true,starts_at:'2030-03-18T00:00:00.000Z'};
const req=(action,data,override={})=>Object.assign(Readable.from(data?[JSON.stringify(data)]:[]),{
  url:'/api/launch-community/'+action,method:data?'POST':'GET',headers:{cookie:'sp_session='+session,'content-type':'application/json',origin:'https://aisuperpower.cc',...override}
});
const bridge=fn=>({base:'https://db.invalid',key,fetcher:(url,init)=>handleLaunch(new Request(url,init),{
  env:()=> 'https://db.invalid',
  fetcher:async(endpoint,options)=>{
    assert.equal(endpoint,'https://db.invalid/rest/v1/rpc/superpowers_sponsor_api');
    return Response.json(fn(JSON.parse(options.body)));
  }
})});

test('30-day scheduler projects only confirmed sponsor inventory, escapes server values and provides no payment actions',()=>{
 const html=sponsorDeskView([{...sample,tool_id:'<script>',kind:'spotlight',starts_at:null},{...sample,kind:'monthly-ad',ends_at:'2030-04-17T00:00:00Z'}]);
 assert.match(html,/30-day spotlight/);
 assert.match(html,/Monthly ad campaign/);
 assert.match(html,/2030-04-17 00:00 UTC/);
 assert.equal((html.match(/data-sponsor-order=/g)||[]).length,1);
 assert.doesNotMatch(html,/<script>|Stripe|checkout|data-business=/);
 assert.match(sponsorDeskView([]),/No eligible/);
});

test('public sponsor endpoint cannot be used for a scheduling write',async()=>{
 const sent=[];
 const transport=bridge(data=>{sent.push(data);return {placements:[]}});
 const res=await launchRequest(req('sponsors',null,{cookie:''}),transport);
 assert.equal(res.status,200);
 assert.deepEqual(res.body,{placements:[]});
 assert.equal(sent[0].p_action,'sponsors');
 assert.equal(sent[0].p_session,null);
 for(const [r,status] of [
   [req('sponsors',sample),405],[req('schedule'),405],[req('schedule',sample,{cookie:''}),401],
   [req('schedule',sample,{origin:'https://wrong.invalid'}),403],
   [req('schedule',{...sample,id:'invalid'}),400]
 ])assert.equal((await launchRequest(r,transport)).status,status);
 assert.equal(sent.length,1);
});

test('the sponsor desk and schedule RPC receive the verified session digest and report capacity errors',async()=>{
 const transport=bridge(({p_session,p_action,p_data})=>{
   assert.equal(p_session,createHash('sha256').update(session).digest('hex'));
   if(p_action==='sponsor-desk')return {orders:[]};
   assert.equal(p_action,'schedule');
   assert.deepEqual(p_data,sample);
   return {error:'No free slot',status:409};
 });
 assert.deepEqual((await launchRequest(req('sponsor-desk'),transport)).body,{orders:[]});
 const result=await launchRequest(req('schedule',sample),transport);
 assert.equal(result.status,409);
 assert.equal(result.body.error,'No free slot');
});
