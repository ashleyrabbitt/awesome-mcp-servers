import {communityAction,digestContent,digestPreview} from './community.mjs';
import {discoveryAction} from './discovery.mjs';
const enc=new TextEncoder();
const reportWindow=()=>{const until=new Date().toISOString().slice(0,10);return {since:new Date(Date.parse(until)-29*86400000).toISOString().slice(0,10),until};};
export const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const random=()=>[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(s,min=0,max=2000)=>{if(typeof s!=='string'||s.trim().length<min||s.length>max)throw Error('Check the required fields and their length.');return s.trim();};
const email=s=>{const em=text(s,3,254).toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))throw Error('Enter a valid email.');return em;};
const uuid=s=>{if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(s||''))throw Error('Invalid reference. Reload and try again.');return s;};
const slug=s=>{if(!/^[a-z0-9-]{2,120}$/.test(s||''))throw Error('Use a tool slug with lowercase letters, numbers and hyphens.');return s;};
export function safeURL(s){if(!s)return '';const u=new URL(s);if(u.protocol!=='https:'||u.username||u.password||!u.hostname.includes('.')||s.length>1000)throw Error('Use a public HTTPS URL without credentials.');return u.href;}
export function extras(d={}){return {best_for:text(d.best_for||'',0,1000),limitations:text(d.limitations||'',0,1000),pricing_model:['Free','Freemium','Paid','Open source','Unknown'].includes(d.pricing_model)?d.pricing_model:'Unknown',pricing:text(d.pricing||'',0,160),demo_url:safeURL(d.demo_url||''),screenshot_url:safeURL(d.screenshot_url||'')};}
export const offers={'working-session':{name:'AI Working Session',amount:35000},'launch-kit':{name:'Founder Launch Kit',amount:49700},featured:{name:'7-day Featured Tool',amount:4900},workflow:{name:'Workflow Setup',amount:0},training:{name:'Team Training',amount:0},newsletter:{name:'Newsletter Sponsorship',amount:0},
 'listing-copy':{name:'Directory Copy Review',amount:9900},
 'sponsored-demo':{name:'Sponsored Product Demo',amount:24900},
 'launch-campaign':{name:'Custom Launch Campaign',amount:0},
 'listing-help':{name:'Listing Support',amount:0}};
export function makeTool(s,d){return {id:slug(d.slug),name:s.name,publisher:text(d.publisher||s.name,2,120),description:s.description,url:safeURL(s.website),sourceUrl:safeURL(s.website),category:text(d.category||'Productivity',2,80),type:['AI apps','MCP servers','Agents','Plugins','Connectors','Security tools'].includes(s.category)?s.category:'Workflow tools',roles:[],hosting:s.location||'Check publisher',level:'Check documentation',permissions:'Check publisher permissions, privacy and setup requirements before connecting.',tag:'New discovery',mark:s.name.slice(0,2),color:'sage',status:'Documentation reviewed',tested:false,date:new Date().toISOString().slice(0,10),directory_added_at:new Date().toISOString(),directory_updated_at:new Date().toISOString(),...extras({...s.public_data,pricing:s.pricing})};}
const sender='AI Superpower <noreply@waymaker.cx>',senderDomain='waymaker.cx';
export async function emailReadiness(env,fetcher=fetch){
 const api=env('RESEND_API_KEY'),base={configured:!!api,sender,domain:senderDomain,checked_at:new Date().toISOString()};
 const result=(status,message,extra={})=>({...base,status,message,...extra});
 if(!api)return result('not_configured','Email provider is not configured.');
 const signal=AbortSignal.timeout(12000);let after='';
 try{
  for(let page=0;page<5;page++){
   const r=await fetcher('https://api.resend.com/domains?limit=100'+(after?'&after='+encodeURIComponent(after):''),{headers:{Authorization:'Bearer '+api},signal});
   if(r.status===403)return result('restricted','The key cannot read domain status. Check waymaker.cx in Resend; a sending-only key may still send mail.');
   if(r.status===401)return result('unauthorized','Resend rejected the configured credential. Check the provider configuration.');
   if(!r.ok)return result('unavailable','Domain status is unavailable. Retry or check Resend directly.');
   const body=await r.json();if(!Array.isArray(body.data))throw Error('Invalid provider response');
   const domain=body.data.find(d=>d.name===senderDomain);
   if(domain){
    const domain_status=['not_started','pending','verified','failed','temporary_failure'].includes(domain.status)?domain.status:'unknown';
    const sending=['enabled','disabled'].includes(domain.capabilities?.sending)?domain.capabilities.sending:'unknown';
    const ready=domain_status==='verified'&&sending==='enabled';
    return result(ready?'ready':'needs_review',ready?'Sender domain verified and sending enabled. This does not prove inbox delivery.':'Check the sender domain in Resend: verification or sending readiness is not confirmed.',{domain_status,sending});
   }
   if(body.has_more===false)return result('not_found','The configured account has no waymaker.cx sender domain. Check the provider configuration.');
   const next=body.data.at(-1)?.id;if(!body.has_more||!next||next===after)break;after=next;
  }
  return result('incomplete','The domain check was incomplete. Check waymaker.cx in Resend directly.');
 }catch{return result('unavailable','Could not check the email provider. Retry or check Resend directly.');}
}
export async function handleBusiness(request,{env,fetcher=fetch}={}){
 const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
 const eq=encodeURIComponent,base=env('SUPABASE_URL'),key=env('SUPABASE_SERVICE_ROLE_KEY');
 async function db(path,method='GET',body,prefer='return=representation',page=false){const r=await fetcher(base+'/rest/v1/'+path,{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:prefer},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(10000)});if(!r.ok){const err=await r.json().catch(()=>({}));throw Error(err.code==='P0001'?err.message:err.code==='23505'?'This record already exists.':'The request could not be saved. Please retry.');}const raw=await r.text(),rows=raw?JSON.parse(raw):null;return page?{rows,total:Number(r.headers.get('content-range')?.split('/')[1]??NaN)}:rows;}
 async function all(path,max=10000){const rows=[];let total=NaN;while(rows.length<max){const part=await db(path+'&limit='+Math.min(500,max-rows.length)+'&offset='+rows.length,'GET',undefined,'count=exact',true);total=part.total;rows.push(...part.rows);if(!part.rows.length||(Number.isFinite(total)&&rows.length>=total)||(!Number.isFinite(total)&&part.rows.length<500))return {rows,truncated:false};}return {rows,truncated:!Number.isFinite(total)||rows.length<total};}
 const rpc=(name,data)=>db('rpc/superpowers_'+name,'POST',data);
 const config=async name=>(await db('superpowers_config?key=eq.'+eq(name)+'&select=value'))[0]?.value;
 async function rate(k,limit=5,seconds=3600){if(!await rpc('rate',{p_key:await hash(k),p_limit:limit,p_seconds:seconds}))throw Object.assign(Error('Too many attempts. Try again later.'),{status:429});}
 async function deliver(id,to,subject,body){if(to.endsWith('.invalid'))return false;const api=env('RESEND_API_KEY');if(!api)return false;try{const r=await fetcher('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+api,'Content-Type':'application/json','Idempotency-Key':id},body:JSON.stringify({from:sender,to:[to],reply_to:'info@waymaker.cx',subject,html:'<div style="font-family:Arial;line-height:1.7"><h2>AI Superpower</h2>'+body+'<p><a href="https://aisuperpower.cc/maker">Open your Maker Desk</a></p><p>This is a service message, not a newsletter signup.</p></div>'}),signal:AbortSignal.timeout(8000)});return r.ok;}catch{return false;}}
 async function mail(id,to,subject,body){if(to.endsWith('.invalid'))return false;await db('superpowers_mail?on_conflict=id','POST',{id,email:to,subject,body},'resolution=ignore-duplicates,return=minimal');const row=(await db('superpowers_mail?id=eq.'+eq(id)))[0];if(row.sent_at)return true;const ok=await deliver(row.id,row.email,row.subject,row.body);if(ok)await db('superpowers_mail?id=eq.'+eq(id),'PATCH',{sent_at:new Date().toISOString()});return ok;}
 try{
  if(request.method!=='POST')return reply({error:'Method not allowed'},405);
  const apiKey=request.headers.get('x-superpowers-key')||'';if(apiKey.length<32||await hash(apiKey)!==await config('site_key_hash'))return reply({error:'Unauthorized'},401);
  const {action,data={},session=''}=await request.json();
  if(['publicKit','toolChanges','unsubscribeDigest','digestTick'].includes(action))return reply(await communityAction(action,data,{db,rpc,rate,all,env,fetcher}));
  if(action==='explore')return reply(await discoveryAction(action,data,{db,rpc}));
  if(action==='capabilities')return reply({email:!!env('RESEND_API_KEY'),payments:!!await config('checkout_links')});
  if(action==='login'){const em=email(data.email);await rate('login:'+em,3,900);await rate('login-all',100);const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%100000000).padStart(8,'0');await db('superpowers_codes?on_conflict=email','POST',{email:em,code_hash:await hash(em+':'+code),expires_at:new Date(Date.now()+600000).toISOString()},'resolution=merge-duplicates,return=minimal');if(!await deliver('login-'+crypto.randomUUID(),em,'Your AI Superpower sign-in code','<p>Your sign-in code: <strong>'+code+'</strong>. It expires in 10 minutes. Ignore this message if you did not request it.</p>'))throw Object.assign(Error('Email could not be sent. Please try again later.'),{status:503});return reply({ok:true});}
  if(action==='verify'){const em=email(data.email);await rate('verify:'+em,5,600);if(!/^\d{8}$/.test(data.code||''))throw Error('Enter the eight-digit code.');const rows=await db('superpowers_codes?email=eq.'+eq(em)+'&code_hash=eq.'+await hash(em+':'+data.code)+'&expires_at=gt.'+eq(new Date().toISOString()),'DELETE');if(!rows?.length)return reply({error:'Invalid or expired code.'},401);const token=random();await db('superpowers_sessions','POST',{token_hash:await hash(token),email:em,expires_at:new Date(Date.now()+86400000).toISOString()});return reply({session:token});}
  if(action==='submit'){const em=email(data.contact_email);await rate('submit:'+em);const id=uuid(data.id);if(data.consent!==true||!['tool','service'].includes(data.kind))throw Error('Consent and a submission type are required.');const prior=(await db('superpowers_submissions?id=eq.'+id+'&select=contact_email'))[0];if(prior&&prior.contact_email!==em)throw Error('Reload and try again.');if(!prior){await db('superpowers_submissions','POST',{id,kind:data.kind,name:text(data.name,2,120),website:safeURL(data.website),description:text(data.description,30),category:text(data.category,2,80),audience:text(data.audience||'',0,160),location:text(data.location||'',0,160),pricing:text(data.pricing||'',0,160),contact_name:text(data.contact_name,2,100),contact_email:em,consent:true,public_data:extras(data.public_data)});await rpc('count',{p_tool:'site',p_kind:'submission_received'});}const sent=await mail('submit-'+id,em,'Your listing is in the review queue','<p>Thanks for submitting '+e(data.name)+'. Human review is required before publication.</p><p>Reference: '+id+'</p>');return reply({reference:id,status:'pending',email_sent:sent});}
  if(action==='inquiry'){const em=email(data.email),o=typeof data.offer==='string'&&Object.hasOwn(offers,data.offer)?offers[data.offer]:null,id=uuid(data.request_id);if(!o||data.consent!==true||data.company_fax)throw Error('Complete the request and consent.');await rate('inquiry:'+em);const tid=data.tool_id?slug(data.tool_id):null;if(data.offer==='featured'&&!tid)throw Error('A published tool slug is required.');if(tid&&!(await db('superpowers_tools?id=eq.'+tid+'&published=eq.true&select=id')).length)throw Error('Choose a published tool.');const prior=(await db('superpowers_orders?id=eq.'+id+'&select=email,offer'))[0];if(prior&&(prior.email!==em||prior.offer!==data.offer))throw Error('Reload and try again.');if(!prior){await db('superpowers_orders','POST',{id,email:em,name:text(data.name,2,100),offer:data.offer,amount:o.amount,details:text(data.details,20),preferred_time:text(data.preferred_time||'',0,200),tool_id:tid});if(data.offer!=='listing-help')await rpc('count',{p_tool:data.offer,p_kind:'service_inquiry'});}return reply({reference:id,email_sent:await mail('order-'+id,em,'Your '+o.name+' request',(data.offer==='listing-help'?'<p>Your support request was recorded. Keep this reference and check Maker Desk. No charge applies.</p>':'<p>We received your request. We will confirm scope, timing and availability before payment.</p>')+'<p>Reference: '+id+'</p>')});}
  if(action==='track'&&data.kind!=='maker_feature_offer_view'){if(!['tool_click','featured_impression','featured_click'].includes(data.kind))throw Error('Invalid event.');slug(data.tool_id);await rate('track:'+text(data.visitor,64,64)+':'+data.tool_id+':'+data.kind,1,1800);await rpc('count',{p_tool:data.tool_id,p_kind:data.kind});return reply({ok:true});}
  if(action==='promotions'){const now=eq(new Date().toISOString());return reply({placements:await db('superpowers_placements?starts_at=lte.'+now+'&ends_at=gt.'+now+'&select=tool_id,starts_at,ends_at&order=slot')});}
  if(action==='payment'){const s=data.session;if(s?.metadata?.site!=='aisuperpower.cc'||s.payment_status!=='paid'||s.currency!=='usd'||!/^cs_live_/.test(s.id||''))return reply({ignored:true});const links=await config('checkout_links')||{},link=links[s.metadata.offer];if(!link||link.id!==s.payment_link)return reply({ignored:true});const id=/^[0-9a-f-]{36}$/.test(s.client_reference_id||'')?s.client_reference_id:null;const outcome=await rpc('payment',{p_event:data.event_id,p_session:s.id,p_order:id,p_intent:s.payment_intent,p_amount:s.amount_total,p_email:s.customer_details?.email||'',p_link:s.payment_link});if(['paid','duplicate'].includes(outcome)&&id){const o=(await db('superpowers_orders?id=eq.'+id+'&checkout_session=eq.'+eq(s.id)))[0];if(o)await mail('paid-'+s.id,o.email,'Payment received — '+offers[o.offer].name,'<p>Your payment is confirmed. See your Maker Desk for the agreed scope and timing.</p>');}return reply({outcome});}
  if(action==='refund'){await rpc('reverse',{p_intent:text(data.payment_intent,5,200),p_dispute:data.dispute===true});return reply({ok:true});}
  if(!/^[a-f0-9]{64}$/.test(session))return reply({error:'Please sign in.'},401);const tokenHash=await hash(session),who=(await db('superpowers_sessions?token_hash=eq.'+tokenHash+'&expires_at=gt.'+eq(new Date().toISOString())+'&select=email'))[0];if(!who)return reply({error:'Your session expired. Sign in again.'},401);const admin=!!(await db('superpowers_admins?email=eq.'+eq(who.email)))[0];
  if(action==='track' && data.kind==='maker_feature_offer_view'){
   if(admin)return reply({ignored:true});
   const tool=slug(data.tool_id);
   const published=await db('superpowers_tools?id=eq.'+eq(tool)+'&published=eq.true&select=id');
   if(published.length){
    const filter='?contact_email=eq.'+eq(who.email)+'&published_tool_id=eq.'+eq(tool)
     +'&status=eq.accepted&kind=eq.tool&feature_offer_seen_at=is.null';
    await db('superpowers_submissions'+filter,'PATCH',{feature_offer_seen_at:new Date().toISOString()},'return=minimal');
   }
   return reply({ok:true});
  }
  const community=await communityAction(action,data,{db,rpc,rate,all,who,admin,safeURL,env,fetcher});if(community!==null)return reply(community);
  const discovery=await discoveryAction(action,data,{db,rpc,all,rate,who,admin,safeURL});if(discovery!==null)return reply(discovery);
  if(action==='logout'){await db('superpowers_sessions?token_hash=eq.'+tokenHash,'DELETE');return reply({ok:true});}
  if(action==='me'){const [submissions,owners,changes,orders]=await Promise.all([db('superpowers_submissions?contact_email=eq.'+eq(who.email)+'&select=id,name,status,public_note,published_tool_id&order=created_at.desc&limit=100'),db('superpowers_owners?email=eq.'+eq(who.email)+'&select=tool_id'),db('superpowers_changes?email=eq.'+eq(who.email)+'&select=id,tool_id,kind,status,note&order=created_at.desc&limit=100'),db('superpowers_orders?email=eq.'+eq(who.email)+'&select=id,offer,status,amount,scope,scheduled_at,payment_link,tool_id&order=created_at.desc&limit=100')]);const links=await config('checkout_links')||{};for(const o of orders){const l=links[o.offer];o.checkout_url=o.status==='approved'&&l?.id===o.payment_link?l.url+'?client_reference_id='+o.id+'&prefilled_email='+eq(who.email):null;delete o.payment_link;}const ids=[...new Set([...owners.map(o=>o.tool_id),...orders.filter(o=>o.tool_id&&['paid','fulfilled'].includes(o.status)).map(o=>o.tool_id)])];const window=reportWindow(),report=ids.length?await all('superpowers_metrics?tool_id=in.('+ids.map(eq).join(',')+')&day=gte.'+window.since+'&day=lte.'+window.until+'&order=day.desc,tool_id,kind'):{rows:[],truncated:false};return reply({email:who.email,admin,submissions,owners,changes,orders,metrics:report.rows,report_window:window,metrics_truncated:report.truncated});}
  if(action==='change'){await rate('change:'+who.email,10);const tid=slug(data.tool_id);if(!(await db('superpowers_tools?id=eq.'+tid+'&published=eq.true&select=id')).length)throw Error('Tool not found.');if(!['claim','update'].includes(data.kind))throw Error('Choose a claim or update.');if(data.kind==='update'&&!(await db('superpowers_owners?tool_id=eq.'+tid+'&email=eq.'+eq(who.email))).length)throw Error('Claim and verify ownership before editing.');const details=data.kind==='claim'?{evidence:text(data.evidence,30)}:{description:text(data.description,30),...extras(data)};const row=(await db('superpowers_changes','POST',{email:who.email,tool_id:tid,kind:data.kind,details}))[0];return reply({reference:row.id});}
  if(!admin)return reply({error:'Administrator access required.'},403);
  if(action==='emailHealth'){await rate('email-health:'+who.email,12);return reply(await emailReadiness(env,fetcher));}
  if(action==='testEmail'||action==='testDigest'){
   const isDigest=action==='testDigest',id=(isDigest?'digest-test-':'email-test-')+(await hash(who.email)).slice(0,16)+'-'+uuid(data.request_id);
   await rate('email-test:'+who.email,2);
   const preview=isDigest?digestContent(await digestPreview(db)):null;
   const accepted=await mail(id,who.email,preview?.subject||'AI Superpower email delivery check',preview?.html||'<p>You requested this test from the Review Desk.</p><p>If this arrived in your inbox, receipt is confirmed for this address at this time. Check spam placement and the sender details too.</p><p>Reference: '+e(id)+'</p>');
   return reply({email_sent:accepted,recipient:who.email,reference:id});
  }
  if(action==='admin'){
   const window=reportWindow(),since=window.since+'T00:00:00Z';
   const paths={
    featurePilot:'superpowers_feature_pilot?select=viewers,requesters,buyers,fulfilled',
    submissions:'superpowers_submissions?select=*&status=in.(pending,needs_info)&order=created_at,id',
    changes:'superpowers_changes?select=*&status=eq.pending&order=created_at,id',
    orders:'superpowers_orders?select=*&or=(status.in.(requested,approved,paid,payment_review,disputed),created_at.gte.'+since+')&order=created_at.desc,id',
    placements:'superpowers_placements?select=*&ends_at=gte.'+since+'&order=starts_at.desc,id',
    payments:'superpowers_payments?select=*&created_at=gte.'+since+'&order=created_at.desc,event_id',
    metrics:'superpowers_metrics?select=*&day=gte.'+window.since+'&day=lte.'+window.until+'&order=day.desc,tool_id,kind',
    mail:'superpowers_mail?select=id,email,subject,created_at&sent_at=is.null&order=created_at,id',
    catalog:'superpowers_tools?select=id,data,updated_at,editorial_order&published=eq.true&order=editorial_order,id'
   };
   const names=Object.keys(paths),values=await Promise.all(names.map(n=>all(paths[n],n==='metrics'?20000:5000)));
   const checkoutOffers=Object.keys(await config('checkout_links')||{});
   const result=Object.fromEntries(names.map((n,i)=>[n,n==='catalog'?values[i].rows.map(t=>({id:t.id,name:t.data.name,publisher:t.data.publisher,url:t.data.url,pricing_model:t.data.pricing_model,pricing:t.data.pricing,pricing_source:t.data.pricing_source,pricing_checked_at:t.data.pricing_checked_at,trial_available:t.data.trial_available,updated_at:t.updated_at,editorial_order:t.editorial_order})):values[i].rows]));
   return reply({...result,checkoutOffers,report_window:window,truncated:names.filter((n,i)=>values[i].truncated),email_configured:!!env('RESEND_API_KEY')});
  }
  if(action==='reviewPricing'){
   if(data.reviewed!==true)throw Error('Confirm that you checked the publisher pricing or license.');
   const tid=slug(data.tool_id),t=(await db('superpowers_tools?id=eq.'+tid+'&published=eq.true'))[0];
   if(!t)throw Error('Published tool not found.');
   if(!data.version||data.version!==t.updated_at)throw Error('This listing changed. Refresh the review queue before saving.');
   if(!['Free','Freemium','Paid','Open source'].includes(data.pricing_model))throw Error('Choose a verified pricing model.');
   const pricing_source=safeURL(data.pricing_source);if(!pricing_source)throw Error('Add the official pricing or license source.');
   const changed={...t.data,pricing_model:data.pricing_model,pricing:text(data.pricing,10,160),pricing_source,pricing_checked_at:new Date().toISOString().slice(0,10),trial_available:data.trial_available===true,directory_updated_at:new Date().toISOString()};
   const saved=await db('superpowers_tools?id=eq.'+tid+'&updated_at=eq.'+eq(t.updated_at),'PATCH',{data:changed,updated_at:new Date().toISOString()});
   if(!saved?.length)throw Error('This listing changed. Refresh the review queue before saving.');
   return reply({ok:true,tool_id:tid});
  }
  if(action==='review'){const id=uuid(data.id),s=(await db('superpowers_submissions?id=eq.'+id))[0];if(!s)throw Error('Submission not found.');if(!['pending','needs_info'].includes(s.status))throw Error('This submission has already been closed. Refresh the review queue.');if(data.decision==='accepted'){if(data.reviewed!==true)throw Error('Confirm your editorial review.');const tid=await rpc('publish',{p_id:id,p_tool:s.kind==='tool'?makeTool(s,data):{}});await mail('accepted-'+id,s.contact_email,'Your listing is live','<p>'+e(s.name)+' is now published.</p><p><a href="https://aisuperpower.cc/'+(tid?'tools/'+tid:'services')+'">View your listing</a></p>');return reply({tool_id:tid});}if(!['declined','needs_info'].includes(data.decision)||s.status==='accepted')throw Error('Choose a valid pending review decision.');const note=text(data.note,10,1000);const updated=await db('superpowers_submissions?id=eq.'+id+'&status=in.(pending,needs_info)','PATCH',{status:data.decision,public_note:note});if(!updated?.length)throw Error('This submission has already been closed. Refresh the review queue.');await mail('review-'+id+'-'+(await hash(note)).slice(0,12),s.contact_email,'Update on your listing','<p>'+e(note)+'</p>');return reply({ok:true});}
  if(action==='reviewChange'){const row=(await db('superpowers_changes?id=eq.'+uuid(data.id)))[0];if(!row||row.status!=='pending')throw Error('This request is no longer pending.');if(!['accepted','declined'].includes(data.decision))throw Error('Choose a decision.');const note=text(data.note,10,1000);if(data.decision==='accepted'){if(data.reviewed!==true)throw Error('Confirm evidence review.');if(row.kind==='claim'){const owner=(await db('superpowers_owners?tool_id=eq.'+eq(row.tool_id)))[0];if(owner&&owner.email!==row.email)throw Error('An owner already exists. Resolve the dispute first.');await db('superpowers_owners?on_conflict=tool_id','POST',{tool_id:row.tool_id,email:row.email,verified_by:who.email},'resolution=ignore-duplicates,return=minimal');}else{if(!(await db('superpowers_owners?tool_id=eq.'+eq(row.tool_id)+'&email=eq.'+eq(row.email))).length)throw Error('Ownership changed. Review the owner first.');const t=(await db('superpowers_tools?id=eq.'+eq(row.tool_id)))[0];const changed={...t.data,...row.details,date:new Date().toISOString().slice(0,10)};if(row.details.pricing_model!==t.data.pricing_model||row.details.pricing!==t.data.pricing){delete changed.pricing_source;delete changed.pricing_checked_at;}const saved=await db('superpowers_tools?id=eq.'+eq(row.tool_id)+'&updated_at=eq.'+eq(t.updated_at),'PATCH',{data:changed,updated_at:new Date().toISOString()});if(!saved?.length)throw Error('This listing changed. Refresh and review again.');}}await db('superpowers_changes?id=eq.'+row.id,'PATCH',{status:data.decision,note});await mail('change-'+row.id,row.email,'Your listing '+row.kind+' request','<p>'+e(note)+'</p>');return reply({ok:true});}
  if(action==='approveOrder'){const id=uuid(data.id),o=(await db('superpowers_orders?id=eq.'+id))[0];if(!o)throw Error('Order not found.');const l=(await config('checkout_links')||{})[o.offer];if(!l)throw Error('This engagement needs a separate agreed quote. Contact the requester to confirm it.');const scope=text(data.scope,20);await rpc('approve',{p_id:id,p_scope:scope,p_start:data.scheduled_at||null,p_slot:Number(data.slot)||null,p_link:l.id});await mail('approve-'+id+'-'+(await hash(scope+data.scheduled_at)).slice(0,12),o.email,'Your '+offers[o.offer].name+' is ready','<p>'+e(scope)+'</p><p>Sign in to Maker Desk to review and pay. Use this email at checkout.</p>');return reply({ok:true});}
  if(action==='cancelOrder'){const rows=await db('superpowers_orders?id=eq.'+uuid(data.id)+'&status=in.(requested,approved)','PATCH',{status:'cancelled'});if(!rows?.length)throw Error('Only unpaid requests can be cancelled here. Refund paid orders in Stripe.');return reply({ok:true});}
  if(action==='fulfill'){const rows=await db('superpowers_orders?id=eq.'+uuid(data.id)+'&status=eq.paid&offer=neq.featured','PATCH',{status:'fulfilled'});if(!rows?.length)throw Error('A paid service order is required.');return reply({ok:true});}
  if(action==='retryMail'){const m=(await db('superpowers_mail?id=eq.'+eq(text(data.id,1,200))+'&sent_at=is.null'))[0];if(!m)throw Error('No pending message.');return reply({email_sent:await mail(m.id,m.email,m.subject,m.body)});}
  return reply({error:'Unknown action'},400);
 }catch(err){return reply({error:err.message||'Please retry.'},err.status||400);}
}
