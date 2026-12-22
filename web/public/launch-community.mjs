const api='/api/launch-community/';
let cached,expires=0;
async function request(path,data){
  const response=await fetch(api+path,{cache:'no-store',signal:AbortSignal.timeout(15000),
    ...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})});
  if(!response.ok){
    const body=await response.json().catch(()=>({}));
    throw Object.assign(Error(body.error||'Please try again.'),{status:response.status});
  }
  return response.json();
}
export function loadLaunchStats(){
  if(!cached||Date.now()>=expires){
    expires=Date.now()+30000;
    const promise=request('stats').catch(error=>{if(cached===promise)cached=null;throw error});
    cached=promise;
  }
  return cached;
}
const selector='[data-launch-community],[data-launch-summary],[data-launch-moderation]';
const mounted=new WeakSet();
const slug=/^[a-z0-9-]{1,180}$/;
const login='<a href="/account" target="_blank" rel="noopener">Sign in</a> in a separate tab, then return here and refresh.';
const sumLine='<div class="lc-summary"><button class="lc-vote" type="button" data-lc="vote"></button><span class="lc-numbers"></span></div>';
const message='<div class="lc-message" role="status"></div>';
const button=(action,label)=>'<button type="button" data-lc="'+action+'">'+label+'</button>';
const toolID=host=>host.dataset.launchCommunity||host.dataset.launchSummary;

function updateSummary(host,stats={}){
  const vote=host.querySelector('.lc-vote');
  if(!vote)return;
  vote.setAttribute('aria-pressed',String(!!stats.voted));
  vote.textContent=(stats.voted?'↑ Upvoted ':'↑ Upvote ')+(stats.votes||0);
  const plural=(n,word)=>n+' '+word+(n===1?'':'s');
  host.querySelector('.lc-numbers').textContent=[
    stats.ratings?'★ '+Number(stats.rating).toFixed(1)+' ('+stats.ratings+')':'No ratings yet',
    plural(stats.comments||0,'comment'),plural(stats.clicks||0,'click')
  ].join(' · ');
  for(const b of host.querySelectorAll('[data-lc="rate"]')){
    const value=Number(b.value);
    b.setAttribute('aria-pressed',String(stats.mine===value));
    b.classList.toggle('lc-filled',value<=stats.mine);
  }
  const mine=host.querySelector('.lc-mine');
  if(mine)mine.textContent=stats.mine?'Your rating is '+stats.mine+' of 5. Select a star to change it.':'Choose from 1 to 5 stars.';
}
function feedback(host,error){
  const el=host.querySelector('.lc-message');
  if(!el)return;
  if(error.status===401)el.innerHTML=login;
  else el.textContent=error.status?error.message:'Could not reach the community. Try again shortly.';
}
function showComments(host,rows,queue,offset){
  const list=host.querySelector('.lc-comments');
  list.replaceChildren();
  if(!rows.length)list.textContent=queue?'No comments in this queue.':'No comments yet. What worked for you?';
  for(const row of rows.slice(0,20)){
    const entry=document.createElement('article');
    const meta=document.createElement('small');
    meta.textContent='Community member · '+new Date(row.created_at).toLocaleDateString('en-US',{dateStyle:'medium'});
    const body=document.createElement('p');
    body.textContent=row.body;
    if(queue&&slug.test(row.tool_id)){
      const tool=document.createElement('a');
      tool.textContent=row.tool_id;
      tool.href='/tools/'+row.tool_id;
      entry.append(tool,' · ');
    }
    entry.append(meta,body);
    if(queue){
      entry.dataset.commentId=row.id;
      entry.insertAdjacentHTML('beforeend',row.state==='pending'?button('published','Publish')+button('declined','Decline'):button('hidden','Hide'));
    }
    list.append(entry);
  }
  if(offset>0)list.insertAdjacentHTML('beforeend',button('previous','Previous comments'));
  if(rows.length>20)list.insertAdjacentHTML('beforeend',button('next','Next comments'));
  host.dataset.pageOffset=String(offset);
}

async function loadPage(host,offset=0,queue='pending'){
  const admin=host.hasAttribute('data-launch-moderation');
  const path=admin?'queue?state='+queue:'detail?tool_id='+encodeURIComponent(toolID(host));
  const data=await request(path+'&offset='+offset);
  if(!host.isConnected)return;
  if(admin){
    host.dataset.queue=queue;
    for(const b of host.querySelectorAll('.lc-tabs button'))b.setAttribute('aria-pressed',String(b.dataset.lc===queue+'-queue'));
  }else{
    updateSummary(host,data.stats);
    const join=host.querySelector('.lc-join');
    join.innerHTML=data.signed_in?'':'To vote, rate or comment, '+login.replace('Sign in','sign in');
    host.querySelector('.lc-participate').hidden=!data.signed_in;
  }
  showComments(host,data.items,admin,offset);
}

async function mount(host){
  if(mounted.has(host)||!host.isConnected)return;
  mounted.add(host);
  if(!host.hasAttribute('data-launch-moderation')&&!slug.test(toolID(host)))return;
  try{
    if(host.hasAttribute('data-launch-summary')){
      const stats=host.dataset.launchStats?JSON.parse(host.dataset.launchStats):(await loadLaunchStats()).items.find(row=>row.tool_id===toolID(host));
      if(!host.isConnected)return;
      host.innerHTML=sumLine+message;
      updateSummary(host,stats||{});
      return;
    }
    if(host.hasAttribute('data-launch-moderation')){
      host.innerHTML='<h2>Tool comments</h2><p>Check for contact details, promotional links and unsupported claims before publishing.</p><div class="lc-tabs">'+button('pending-queue','Pending')+button('published-queue','Published')+'</div>'+message+'<div class="lc-comments"></div>';
    }else{
      const stars=[1,2,3,4,5].map(n=>'<button type="button" data-lc="rate" value="'+n+'" aria-label="'+n+' of 5 stars">★</button>').join('');
      host.innerHTML='<h2>Community feedback</h2>'+sumLine+
        '<p class="lc-join"></p><div class="lc-participate" hidden><h3>Rate this tool</h3><div role="group" aria-label="Your rating" class="lc-stars">'+stars+'</div><small class="lc-mine"></small>'+
        '<form class="lc-form"><label>What did you try?<textarea name="body" required minlength="10" maxlength="1000" rows="3" placeholder="Share a task, the result and one thing to watch for."></textarea></label>'+
        '<small>10–1,000 characters. Omit links and contact details. Approved comments appear publicly as “Community member”.</small><button type="submit">Send for review</button></form></div>'+
        message+'<h3>Comments</h3><div class="lc-comments"></div>';
    }
    await loadPage(host);
  }catch(error){
    host.innerHTML=message+button('retry','Retry');
    feedback(host,error);
  }
}

async function act(host,action,control){
  if(host.getAttribute('aria-busy')==='true')return;
  host.setAttribute('aria-busy','true');
  try{
    if(action==='retry'){
      mounted.delete(host);
      await mount(host);
      return;
    }
    const msg=host.querySelector('.lc-message');
    msg.textContent='';
    const offset=Number(host.dataset.pageOffset||0);
    if(['previous','next','pending-queue','published-queue'].includes(action)){
      const jump=action==='previous'?-20:action==='next'?20:0;
      await loadPage(host,jump?Math.max(0,offset+jump):0,jump?host.dataset.queue:action.split('-')[0]);
      return;
    }
    if(['published','declined','hidden'].includes(action)){
      await request('moderate',{id:control.closest('[data-comment-id]').dataset.commentId,state:action});
      cached=null;
      await loadPage(host,0,host.dataset.queue);
      msg.textContent='Comment '+action+'.';
      return;
    }
    const tool_id=toolID(host);
    if(action==='comment'){
      await request(action,{tool_id,body:control.elements.body.value.trim()});
      control.reset();
      msg.textContent='Thanks. Your comment is waiting for review.';
      return;
    }
    const selection=action==='vote'?{voted:control.getAttribute('aria-pressed')!=='true'}:{rating:Number(control.value)};
    const {stats}=await request(action,{tool_id,...selection});
    cached=null;
    for(const other of document.querySelectorAll(selector))if(toolID(other)===tool_id)updateSummary(other,stats);
    if(action==='rate')msg.textContent='Rating saved.';
  }catch(error){feedback(host,error)}
  finally{host.removeAttribute('aria-busy')}
}
function scan(node){
  if(node.nodeType!==1)return;
  if(node.matches(selector))mount(node);
  node.querySelectorAll(selector).forEach(mount);
}
if(typeof document!=='undefined'){
  scan(document.documentElement);
  new MutationObserver(records=>{
    for(const record of records)record.addedNodes.forEach(scan);
  }).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('click',event=>{
    const control=event.target.closest('[data-lc]'),host=control?.closest(selector);
    if(host)act(host,control.dataset.lc,control);
  });
  document.addEventListener('submit',event=>{
    const form=event.target;
    if(!form.matches('.lc-form'))return;
    event.preventDefault();
    act(form.closest(selector),'comment',form);
  });
}
