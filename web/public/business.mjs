import {accountExtras,reportsAdmin} from './useful-work-views.mjs';
import {receiptEvent} from './receipt-offers.mjs';
import {browserMeasurementAllowed} from './task-metrics.mjs';
import {personalView,discoveryAdminView} from './discovery-plus-views.mjs';
import {escapeHTML as e} from './catalog.mjs';
import {loginView,accountView,adminView,pricingQueueView,submissionQueue,sponsorQuotes,featuredMondays} from './business-views.mjs';
import {activityCSV,pricingCSV} from './business-reports.mjs';
let reportData=null;
function refreshPricing(){const target=document.querySelector('#pricing-queue');if(target&&reportData)target.innerHTML=pricingQueueView(reportData,document.querySelector('#pricing-query')?.value||'',document.querySelector('#pricing-status')?.value||'attention');}
function downloadReport(kind){if(!reportData)return;const partial=reportData.metrics_truncated||reportData.truncated?.includes('metrics'),content=kind==='pricing'?pricingCSV(reportData.catalog||[]):activityCSV(reportData.metrics||[],reportData.report_window,partial);const url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='aisuperpower-'+kind+'-'+new Date().toISOString().slice(0,10)+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function api(action,data){const r=await fetch('/api/maker/'+action,{method:data?'POST':'GET',headers:data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined,signal:AbortSignal.timeout(30000)});const result=await r.json();if(!r.ok)throw Object.assign(Error(result.error||'Please retry.'),{status:r.status});return result;}
let getItems=()=>[],generation=0;
let stopOfferMeasurement;
function observeMakerOffers(target){
 const links=new Set(target.querySelectorAll('[data-maker-feature-offer]'));
 if(!links.size || !globalThis.IntersectionObserver || !browserMeasurementAllowed())return;
 const observer=new IntersectionObserver(entries=>{
  if(document.visibilityState!=='visible' || !browserMeasurementAllowed())return;
  for(const entry of entries){
   if(!entry.target.isConnected || !entry.isIntersecting || entry.intersectionRatio<0.5)continue;
   observer.unobserve(entry.target);
   links.delete(entry.target);
   api('track',{kind:'maker_feature_offer_view',tool_id:entry.target.dataset.makerFeatureOffer}).catch(()=>{});
  }
 },{threshold:0.5});
 const observeVisible=()=>{
  observer.disconnect();
  if(document.visibilityState==='visible')for(const link of links)observer.observe(link);
 };
 observeVisible();
 document.addEventListener('visibilitychange',observeVisible);
 return ()=>{
  observer.disconnect();
  document.removeEventListener('visibilitychange',observeVisible);
 };
}
function refreshSubmissions(page=0){
 const target=document.querySelector('#maker-results');
 if(!target||!reportData?.submissions)return;
 target.innerHTML=submissionQueue(reportData.submissions,document.querySelector('#maker-search')?.value||'',document.querySelector('#maker-group')?.value||'',page);
}
// Only pass the public listing identifier to the existing approval workflow.
function listingSlug(value){
 const raw=String(value??'').trim();
 if(/^[a-z0-9-]{2,120}$/.test(raw))return raw;
 const match=raw.match(/^(?:https:\/\/(?:www\.)?aisuperpower\.cc)?\/tools\/([a-z0-9-]{2,120})\/?(?:[?#].*)?$/);
 if(match)return match[1];
 throw Error('Paste your published AI Superpower listing link or the part after /tools/. Check Maker Desk if your listing is still pending.');
}

export function campaignInquiry(values,now=new Date()){
 const {featured_week,...data}=values;
 if(data.tool_id || (data.offer==='featured' && Object.hasOwn(data,'tool_id')))data.tool_id=listingSlug(data.tool_id);
 const quote=sponsorQuotes.find(o=>o[0]===data.offer);
 if(quote){
   if((data.details||'').trim().length<20)throw Error('Describe your product and goal in at least 20 characters.');
   data.offer='launch-campaign';
   data.details='['+quote[1]+' quote] '+data.details.trim();
   if(data.details.length>2000)throw Error('Shorten your campaign description to 1,950 characters.');
 }
 if(data.offer==='featured'&&featured_week){
   if(!featuredMondays(now).some(([date])=>date===featured_week))throw Error('Choose an upcoming Monday or leave the week flexible.');
   data.preferred_time=['7 days starting '+featured_week+' UTC',data.preferred_time?.trim()].filter(Boolean).join(' · ');
   if(data.preferred_time.length>200)throw Error('Shorten your preferred dates and time zone to 150 characters.');
 }
 return data;
}
export function installBusiness(items){getItems=items;
 document.addEventListener('change',event=>{
   const offer=event.target;
   if(!offer.matches('[data-business="inquiry"] select[name="offer"]'))return;
   const week=offer.form.querySelector('[data-featured-week]');
   offer.form.elements.namedItem('tool_id').required=offer.value==='featured';
   if(!week)return;
   week.hidden=offer.value!=='featured';
   week.querySelector('select').disabled=week.hidden;
   offer.form.querySelector('[data-campaign-quote]').hidden=!sponsorQuotes.some(o=>o[0]===offer.value);
 });
 document.addEventListener('input',event=>{if(event.target.id==='maker-search')refreshSubmissions()});
 document.addEventListener('change',event=>{if(event.target.id==='maker-group')refreshSubmissions()});
 document.addEventListener('click',event=>{
   const button=event.target.closest('[data-review-page]');
   if(button&&!button.disabled)refreshSubmissions(Number(button.dataset.reviewPage));
 });
 document.addEventListener('input',event=>{if(['pricing-query','pricing-status'].includes(event.target.id))refreshPricing();});document.addEventListener('click',event=>{const b=event.target.closest('[data-business-export]');if(b)downloadReport(b.dataset.businessExport);});document.addEventListener('submit',async event=>{const form=event.target;if(!form.matches('[data-business]'))return;event.preventDefault();if(form.dataset.sending)return;const action=form.dataset.business,button=form.querySelector('button'),msg=form.querySelector('.business-status'),data=Object.fromEntries(new FormData(form));data.reviewed=!!data.reviewed;data.consent=!!data.consent;data.trial_available=!!data.trial_available;if(['inquiry','test-email','test-digest'].includes(action)){form.dataset.reference||=crypto.randomUUID();data.request_id=form.dataset.reference;}if(data.scheduled_at)data.scheduled_at=new Date(data.scheduled_at+'Z').toISOString();form.dataset.sending='true';button.disabled=true;msg.textContent='Saving…';try{const r=await api(action,action==='inquiry'?campaignInquiry(data):data);if(action==='login'){document.querySelector('#business-account').innerHTML=loginView(data.email);document.querySelector('[name="code"]').focus();return;}if(action==='verify'){await refreshBusiness();return;}if(['inquiry','change'].includes(action)){if(action==='inquiry')receiptEvent('request',data.offer);msg.innerHTML='Received for review. Reference: <strong>'+e(r.reference)+'</strong>. '+(action==='inquiry'?(r.email_sent?'A receipt was emailed. ':'Save this reference; email delivery is pending. ')+'<a href="/maker">Track this request in Maker Desk</a>.':'');form.querySelectorAll('input,select,textarea').forEach(x=>x.disabled=true);button.textContent='Received';msg.focus();return;}if(action==='email-health'){msg.textContent=r.message+(r.domain_status?' Domain: '+r.domain_status+'. Sending: '+r.sending+'.':'');button.disabled=false;msg.focus();return;}if(['test-email','test-digest'].includes(action)){msg.textContent=r.email_sent?'Provider accepted the test for '+r.recipient+'. Check your inbox and spam folder to confirm receipt.':'The test was not accepted. Check sender readiness and the email retry queue.';button.disabled=!!r.email_sent;msg.focus();return;}if(action==='retry-mail'&&!r.email_sent)throw Error('Email is still pending. Check the email provider and retry.');await refreshBusiness();}catch(err){msg.textContent=err.message;button.disabled=false;msg.focus();}finally{delete form.dataset.sending;}});document.addEventListener('click',async event=>{const b=event.target.closest('[data-business-logout],[data-business-refresh]');if(!b)return;try{if(b.hasAttribute('data-business-logout'))await api('logout',{});await refreshBusiness();}catch(err){alert(err.message);}});}
export async function refreshBusiness(){stopOfferMeasurement?.();stopOfferMeasurement=undefined;const target=document.querySelector('#business-account'),gen=++generation;reportData=null;document.dispatchEvent(new Event('growth-reset'));if(target){try{const data=await api('me');if(gen!==generation||!target.isConnected)return;if(location.pathname==='/account'||location.pathname==='/admin/discovery'){if(location.pathname==='/admin/discovery'&&!data.admin){target.innerHTML='<p>Administrator access is required.</p>';return;}const personal=location.pathname==='/account',extra=await api(personal?'library':'growth-admin'),useful=await api(personal?'useful-account':'useful-admin');if(gen===generation&&target.isConnected){target.innerHTML=personal?personalView(data,extra,getItems())+accountExtras({...extra,...useful},getItems()):discoveryAdminView(extra)+reportsAdmin(useful);document.dispatchEvent(new CustomEvent('growth-ready',{detail:personal?{library:extra,useful}:{admin:extra,useful}}));}}else if(location.pathname==='/admin'){if(!data.admin){target.innerHTML='<p>Administrator access is required.</p>';return;}const queues=await api('admin');if(gen===generation&&target.isConnected){reportData=queues;target.innerHTML=adminView(queues);}}else{reportData=data;target.innerHTML=accountView(data,getItems(),Object.fromEntries(new URLSearchParams(location.search)));if(!data.admin)stopOfferMeasurement=observeMakerOffers(target);}}catch(err){if(gen!==generation||!target.isConnected)return;target.innerHTML=err.status===401?loginView():`<p role="alert">${e(err.message)}</p><button class="button" data-business-refresh>Retry</button>`;}}await refreshPromotions();}
export function rotation(weekly,monthly,items,now=Date.now()){
 const catalog=new Map(items.map(t=>[t.id,t]));
 const active=[...new Map([...weekly,...monthly].filter(p=>p?.tool_id&&catalog.has(p.tool_id)&&
   (!p.starts_at||Date.parse(p.starts_at)<=now)&&(!p.ends_at||Date.parse(p.ends_at)>now)&&catalog.get(p.tool_id).availability!=='discontinued')
  .map(p=>[p.tool_id,{...p,tool:catalog.get(p.tool_id)}])).values()];
 if(!active.length)return [];
 const index=Math.floor(now/60000)%active.length;
 return [...active.slice(index),...active.slice(0,index)];
}
export async function refreshPromotions(){
 let target=document.querySelector('#business-promotions');
 // A labeled placement never occupies a ranked or editorial position.
 if(!target&&/^\/(?:$|(?:tools|where-to-launch|guides|comparisons|alternatives|best|news)(?:\/|$))/.test(location.pathname)){
  const main=document.querySelector('#main');
  if(!main)return;
  target=document.createElement('aside');
  target.id='business-promotions';
  target.className='wrap';
  target.setAttribute('aria-label','Paid placements');
  main.append(target);
 }
 if(!target)return;
 try{
  const [weekly,monthly]=await Promise.all(['/api/promotions','/api/launch-community/sponsors'].map(async url=>{
   try{
    const response=await fetch(url,{signal:AbortSignal.timeout(8000)});
    return response.ok?(await response.json()).placements||[]:[];
   }catch{return []}
  }));
  if(!target.isConnected)return;
  const shown=rotation(weekly,monthly,getItems());
  target.replaceChildren();
  if(!shown.length)return;
 target.innerHTML='<div class="business-toolbar"><h2>Sponsored tools</h2><a href="/advertise">Feature your tool ↗</a></div><div class="business-grid">'+shown.map(p=>`<article class="kit-card" data-placement="${e(p.tool_id)}"><span class="business-badge">Sponsored · ${p.kind==='spotlight'?'30-day spotlight':p.kind==='monthly-ad'?'Monthly ad':'Paid directory placement'}</span><h3><a href="/tools/${e(p.tool_id)}">${e(p.tool.name)}</a></h3><p>${e(p.tool.description)}</p><a class="button light" href="/go/${e(p.tool_id)}?featured=1" target="_blank" rel="sponsored noopener">Visit tool ↗</a></article>`).join('')+'</div>';const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting&&entry.intersectionRatio>=.5&&document.visibilityState==='visible'&&browserMeasurementAllowed()){api('track',{kind:'featured_impression',tool_id:entry.target.dataset.placement}).catch(()=>{});observer.unobserve(entry.target);}},{threshold:.5});target.querySelectorAll('[data-placement]').forEach(el=>observer.observe(el));}catch{}}
