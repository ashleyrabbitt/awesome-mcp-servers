import {boardContent,spotlight,weeklyHome,shiftWeek,monday,range,filterCollection,collectionItems,collectionRows} from './launch-board.mjs';
import {loadLaunchStats} from './launch-community.mjs';
let promise,until=0;
async function calendar(){
 if(!promise||Date.now()>until){
  until=Date.now()+30000;
  promise=fetch('/api/launch-calendar',{signal:AbortSignal.timeout(10000)}).then(r=>r.ok?r.json():null).catch(()=>null);
 }
 return promise;
}
function tick(){
 const clock=document.querySelector('[data-lb-clock]');
 if(!clock)return;
 const now=Date.now();
 const delta=Math.max(0,Date.parse(shiftWeek(monday(now),1))-now);
 clock.textContent=Math.floor(delta/86400000)+'d '+Math.floor(delta/3600000%24)+'h '+Math.floor(delta/60000%60)+'m '+Math.floor(delta/1000%60)+'s';
}
export function setupBoard(getItems,state){
 const panels=new WeakSet();
 let options={},timer;
 async function refresh(){
  const home=document.querySelector('.lb-home'),feed=document.querySelector('[data-lb-feed]');
  const notices=[...document.querySelectorAll('[data-next-launch],[data-launch-slot]')].filter(el=>!panels.has(el));
  const path=location.pathname.replace(/\/$/,'');
  const week=new URLSearchParams(location.search).get('week');
  const showFeed=feed&&!panels.has(feed),showHome=home&&!panels.has(home);
  if(!showFeed&&!showHome&&!notices.length)return;
  if(showFeed){panels.add(feed);options={limit:20,week};clearInterval(timer);tick();timer=setInterval(()=>{if(!feed.isConnected)clearInterval(timer);else tick()},1000)}
  if(showHome)panels.add(home);
  notices.forEach(el=>panels.add(el));
  const monthly=path.endsWith('-month');
  const [data,metrics]=await Promise.all([calendar(),showFeed?loadLaunchStats().catch(()=>null):null]);
  const items=getItems();
  if(data?.next)for(const el of notices){
   if(!el.isConnected)continue;
   if(el.hasAttribute('data-launch-slot')){
    const found=data.slots.find(t=>t.id===el.dataset.launchSlot);
    if(found)el.textContent='Launch week · '+range(found.week);
   }else el.textContent='Next opening if approved today · '+range(data.next)+' · '+data.remaining+' of 10 spots left. Dates can change before approval.';
  }
  if(showHome&&home.isConnected){
   const shell=document.createElement('template');
   shell.innerHTML=weeklyHome(items,data||{});
   home.innerHTML=shell.content.firstElementChild.innerHTML;
  }
  if(!showFeed||!feed.isConnected)return;
  const featured=document.querySelector('[data-lb-spotlight]');
  if(featured&&metrics?.items){
   featured.innerHTML=spotlight(items,metrics.items);
   featured.hidden=!featured.innerHTML;
  }
  if(path==='/launches/catalog')return;
  options={...options,stats:metrics?.items,failed:monthly&&!metrics,calendar:data||{}};
  feed.innerHTML=boardContent(path,items,state,options);
 }
 function filter(reset){
  const feed=document.querySelector('[data-lb-feed]'),matches=feed?.querySelector('[data-lb-matches]');
  if(!feed)return;
  if(reset)options.limit=20;
  if(matches){
   const rows=filterCollection(collectionItems(getItems()),feed.querySelector('[data-lb-query]').value,feed.querySelector('[data-lb-group]').value);
   matches.innerHTML=collectionRows(rows,state,options.stats,options.limit);
  }else feed.innerHTML=boardContent(location.pathname.replace(/\/$/,''),getItems(),state,options);
 }
 document.addEventListener('input',e=>{if(e.target.matches('[data-lb-query]'))filter(true)});
 document.addEventListener('change',e=>{if(e.target.matches('[data-lb-group]'))filter(true)});
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-lb-retry]')){panels.delete(document.querySelector('[data-lb-feed]'));refresh()}
  if(e.target.closest('[data-lb-more]')){
   const old=options.limit;options.limit+=20;filter(false);
   const next=document.querySelectorAll('[data-lb-feed] .lb-row')[old];
   if(next){next.setAttribute('tabindex','-1');next.focus({preventScroll:true})}
  }
 });
 // Maker Desk is filled after navigation when the private account call completes.
 document.addEventListener('site:navigate',refresh);
 new MutationObserver(records=>{
  if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('[data-launch-slot]')||n.querySelector('[data-launch-slot]')))))refresh();
 }).observe(document.querySelector('#main'),{childList:true,subtree:true});
}
