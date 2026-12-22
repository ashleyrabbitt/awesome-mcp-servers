import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Readable} from 'node:stream';
import {launchRequest} from '../launch-api.mjs';
import {handleLaunch} from '../functions/superpowers-launch/launch.mjs';
import {loadLaunchStats} from '../public/launch-community.mjs';

const key='s'.repeat(40),session='b'.repeat(64);
const headers={'content-type':'application/json',origin:'https://aisuperpower.cc',cookie:'sp_session='+session};
const incoming=(path,data,override={})=>Object.assign(Readable.from(data===undefined?[]:[JSON.stringify(data)]),
  {url:'/api/launch-community/'+path,method:data===undefined?'GET':'POST',headers:{...headers,...override}});
const transport=fn=>({base:'https://example.invalid',key,fetcher:(url,init)=>{
  assert.equal(url,'https://example.invalid/functions/v1/superpowers-launch');
  return handleLaunch(new Request(url,init),{
    env:name=>name==='SUPABASE_URL'?'https://example.invalid':'service-secret',
    fetcher:(endpoint,{body,headers})=>{
      assert.equal(endpoint,'https://example.invalid/rest/v1/rpc/superpowers_launch_api');
      assert.equal(headers.Authorization,'Bearer service-secret');
      return fn(JSON.parse(body));
    }
  });
}});
const digest=s=>createHash('sha256').update(s).digest('hex');

test('the live cookie and configured site key are the only authority sent to the RPC as digests',async()=>{
  const r=await launchRequest(incoming('vote',{tool_id:'product',voted:true,session:'forged',action:'moderate'}),transport(payload=>{
    assert.equal(payload.p_action,'vote');
    assert.equal(payload.p_site,digest(key));
    assert.equal(payload.p_session,digest(session));
    return Response.json({stats:{votes:1}});
  }));
  assert.equal(r.status,200);
  assert.equal(r.body.stats.votes,1);
  assert.match(r.headers['Cache-Control'],/no-store/);
});

test('public detail and stats do not require a session',async()=>{
  const r=await launchRequest(incoming('detail?tool_id=demo&offset=20',undefined,{cookie:''}),transport(payload=>{
    assert.equal(payload.p_session,null);
    assert.equal(payload.p_data.tool_id,'demo');
    assert.equal(payload.p_data.offset,'20');
    return Response.json({signed_in:false,items:[]});
  }));
  assert.equal(r.body.signed_in,false);
  assert.equal(r.status,200);
  const originalFetch=global.fetch;
  let count=0;
  try{
    global.fetch=async path=>{count++;assert.equal(path,'/api/launch-community/stats');return Response.json({items:[]})};
    assert.deepEqual(await Promise.all([loadLaunchStats(),loadLaunchStats()]),[{items:[]},{items:[]}]);
    assert.equal(count,1);
  }finally{global.fetch=originalFetch}
});

test('bad origins, forged cookies, invalid tools and oversized content fail before the bridge',async()=>{
  const cases=[
    [incoming('comment',{tool_id:'test',body:'A'.repeat(8001)}),413],
    [incoming('moderate',{id:'bad'}),400],
    [incoming('detail?tool_id=hello%26x'),400],
    [incoming('rate',{} ,{origin:'https://example.invalid'}),403],
    [incoming('rate',{} ,{cookie:'not_sp_session='+session}),401],
    [incoming('vote',{} ,{'content-type':'text/plain'}),415],
    [incoming('queue',{}),405],[incoming('other'),404]
  ];
  for(const [req,expected] of cases)assert.equal((await launchRequest(req,transport(()=>assert.fail('Unexpected request')))).status,expected);
});
test('the edge refuses direct untrusted callers and conceals provider errors',async()=>{
  const bad=await handleLaunch(new Request('https://example.invalid',{method:'POST'}));
  assert.equal(bad.status,401);
  const denied=await launchRequest(incoming('queue?state=pending'),transport(()=>Response.json({status:403,error:'Administrator access required.'})));
  assert.equal(denied.status,403);
  const unavailable=await launchRequest(incoming('stats'),transport(()=>Response.json({error:'internal information'},{status:500})));
  assert.equal(unavailable.status,503);
  assert.doesNotMatch(unavailable.body.error,/internal information/);
});
