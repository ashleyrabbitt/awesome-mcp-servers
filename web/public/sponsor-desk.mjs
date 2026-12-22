// Private scheduling only. Billing and outbound communications are handled separately.
import {escapeHTML as e} from './catalog.mjs';
const mounted=new WeakSet();
const format=time=>new Date(time).toISOString().slice(0,16).replace('T',' ')+' UTC';
export function sponsorDeskView(orders){
  return '<h2>30-day sponsorships</h2><p>Only paid campaign quotes with an approved scope, a matching payment record and a published listing appear here. Up to three 30-day placements can run at once. Scheduling only places the sponsored card. Arrange any agreed blog or X coverage separately.</p>'+
    (orders.map(order=>{
      const title=order.kind==='spotlight'?'30-day spotlight':'Monthly ad campaign';
      const heading='<h3>'+title+' · '+e(order.tool_id)+'</h3><p>Order <code>'+e(order.id)+'</code></p>';
      if(order.starts_at)return '<article class="kit-card">'+heading+'<p>'+format(order.starts_at)+' to '+format(order.ends_at)+'</p></article>';
      return '<article class="kit-card">'+heading+
        '<form class="business-form" data-sponsor-order="'+e(order.id)+'" data-sponsor-tool="'+e(order.tool_id)+'">'+
        '<label>Agreed start (UTC)<input type="datetime-local" class="field" name="start" required></label>'+
        '<label class="check"><input type="checkbox" name="confirmed" required>I confirmed the placement, tool, scope and start with the sponsor. Scheduling reserves 30 days.</label>'+
        '<button class="button" type="submit">Schedule sponsored card</button><p role="status" tabindex="-1"></p></form></article>';
    }).join('')||'<p>No eligible or scheduled 30-day campaigns.</p>');
}
async function api(action,data){
  const response=await fetch('/api/launch-community/'+action,{cache:'no-store',signal:AbortSignal.timeout(15000),
    ...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Refresh the desk and try again.');
  return result;
}
async function scan(){
  const target=document.querySelector('[data-sponsor-desk]');
  if(!target||mounted.has(target))return;
  mounted.add(target);
  try{
    const {orders}=await api('sponsor-desk');
    if(target.isConnected)target.innerHTML=sponsorDeskView(orders);
  }catch{
    if(target.isConnected)target.innerHTML='<h2>30-day sponsorships</h2><p>Could not load paid sponsorships. Refresh the review queues to try again.</p>';
  }
}
if(typeof document!=='undefined'){
  scan();
  new MutationObserver(records=>{
    if(records.some(record=>[...record.addedNodes].some(n=>n.nodeType===1&&(n.matches('[data-sponsor-desk]')||n.querySelector('[data-sponsor-desk]')))))scan();
  }).observe(document.documentElement,{subtree:true,childList:true});
  document.addEventListener('submit',async event=>{
    const form=event.target;
    if(!form.matches('form[data-sponsor-order]'))return;
    event.preventDefault();
    const status=form.querySelector('[role="status"]'),submit=form.querySelector('button');
    if(submit.disabled)return;
    submit.disabled=true;
    try{
      const starts_at=new Date(form.elements.start.value+'Z').toISOString();
      const result=await api('schedule',{id:form.dataset.sponsorOrder,tool_id:form.dataset.sponsorTool,starts_at,confirmed:form.elements.confirmed.checked});
      status.textContent='Scheduled from '+format(result.starts_at)+' to '+format(result.ends_at)+'.';
      form.querySelectorAll('input').forEach(el=>el.disabled=true);
      submit.textContent='Scheduled';
    }catch(error){
      status.textContent=error.message||'Refresh the desk to check the reservation before retrying.';
      submit.disabled=false;
    }
    status.focus();
  });
}
