import {escapeHTML as e} from './catalog.mjs';
import {productSymbol} from './product-identity.mjs';
import {toolLink} from './tool-links.mjs';
import {launchProducts} from './launch-products.mjs';
const weekMs=604800000;
export const launchPaths=['/launches','/launch-archive','/launches/this-month','/launches/last-month','/launches/catalog'];
const labels=['This week','Archive','This month','Last month','All 185 discoveries'];
const titles=['This week’s launches','Weekly launch archive','Most visited this month','Most visited last month','185 products to explore'];
const subtitle=[
 'Pick a tool, try one small task and tell the maker what happened. A new group goes live every Monday.',
 'Revisit the tools in each Monday edition. Earlier editions group our Product Hunt picks by their original launch dates.',
 'Explore the directory by recorded visits to publisher sites this calendar month. Sponsored clicks are excluded.',
 'See which tools drew the most visits to publisher sites last calendar month. Sponsored clicks are excluded.',
 'Browse software, services and independent projects discovered through LaunchDir. Each entry includes an idea for evaluating it.'
];
export function launchMeta(path){
 const i=launchPaths.indexOf(path);
 return i<0?null:{title:titles[i]+' | AI Superpower',description:subtitle[i]};
}
export function monday(date=new Date()){
 const d=new Date(date);
 d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);
 return d.toISOString().slice(0,10);
}
export const shiftWeek=(day,n)=>new Date(Date.parse(day)+weekMs*n).toISOString().slice(0,10);
export const shortDate=day=>new Date(day).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'});
export function range(day){
 const end=new Date(Date.parse(day)+6*86400000);
 const year=new Date(day).getUTCFullYear();
 return shortDate(day)+(year===end.getUTCFullYear()?'':', '+year)+' – '+shortDate(end)+', '+end.getUTCFullYear();
}
const first='2026-12-21';
const opening=['formsubmit','unicorn-platform','listingbott','enlyo','ikata','productshot-ai','skipcalls','crispforms','zoinvoice','therefor'];
const pool=launchProducts.filter(t=>!t.referenceOnly&&!opening.includes(t.id)&&!['kindslot','peptide-tracker-calculator','askmed','optimuspoker','trueproxies','onebucksvpn','glypse','prelulu','humanize-ink','yourhand'].includes(t.id));
export function editions(items,calendar={},now=new Date()){
 const live=monday(now),map=new Map(items.map(t=>[t.id,t]));
 const weeks=new Map();
 for(const t of items){
   if(!/^\d{4}-\d\d-\d\d$/.test(t.launchDate||'')||!Number.isFinite(Date.parse(t.launchDate)))continue;
   const key=monday(t.launchDate);
   if(key>=first||key>live)continue;
   if(!weeks.has(key))weeks.set(key,[]);
   weeks.get(key).push(t);
 }
 const queued=calendar.slots||[];
 for(let day=first,offset=0;day<=live;day=shiftWeek(day,1),offset++){
   const accepted=queued.filter(s=>s.week===day).map(s=>s.id);
   // Editorial rotations use the same ten picks every day of a given week.
   // A maker's approved entry takes a slot before any editorial filler.
   const picks=offset===0?opening:Array.from({length:10},(_,i)=>pool[((offset-1)*10+i)%pool.length].id);
   const ids=[...new Set([...accepted,...picks])];
   weeks.set(day,ids.map(id=>map.get(id)).filter(t=>t&&t.availability!=='discontinued').slice(0,10));
 }
 return new Map([...weeks].sort(([a],[b])=>b.localeCompare(a)));
}
export function monthRanking(items,stats,month){
 const rank=new Map(stats.map(t=>[t.tool_id,t[month]]));
 return items.filter(t=>t.availability!=='discontinued'&&rank.get(t.id)>0)
  .sort((a,b)=>rank.get(b.id)-rank.get(a.id)||a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
}
export const collectionItems=items=>{
 const byId=new Map(items.map(t=>[t.id,t]));
 return launchProducts.map(p=>{
   const t=byId.get(p.id);
   return t?{...p,...t,group:p.group,name:p.name,description:p.description,firstTry:p.firstTry}:p;
 });
};
export function filterCollection(items,query='',group=''){
 const words=query.trim().toLowerCase().split(/\s+/);
 return items.filter(t=>(!group||t.group===group)&&words.every(w=>[t.name,t.alias,t.category,t.group,t.description,t.url].join(' ').toLowerCase().includes(w)));
}
const link=(path,txt)=>'<a href="'+e(path)+'">'+e(txt)+'</a>';
export function launchRows(items,state={},stats,month){
 const scores=new Map((stats||[]).map(r=>[r.tool_id,r]));
 return items.map((t,i)=>{
   const r=scores.get(t.id);
   const metric=month?'<strong class="lb-clicks">'+Number(r?.[month]||0).toLocaleString('en-US')+(month==='this_month'?' clicks this month':' clicks last month')+'</strong>':'';
   const name=t.referenceOnly?e(t.name):link('/tools/'+t.id,t.name);
   return `<article class="lb-row">
    <div class="lb-icon">${month?'<span>#'+(i+1)+'</span>':productSymbol(t)}</div>
    <div class="lb-copy"><div class="lb-kicker">${e(t.group||t.category)}${t.referenceOnly?' · Reference only':''}</div>
    <h3>${name}</h3><p>${e(t.description)}</p>
    ${t.firstTry?'<details><summary>'+(t.referenceOnly?'What to check':'Try this first')+'</summary><p>'+e(t.firstTry)+'</p></details>':''}
    ${t.referenceOnly?'':`<div data-launch-summary="${e(t.id)}" ${stats?'data-launch-stats="'+e(JSON.stringify(r||{}))+'"':''}></div>`}
    </div>
    ${t.referenceOnly?'':`<div class="lb-actions">${metric}
     <div>${toolLink(t,'Visit','lb-visit')}${link('/tools/'+t.id,'Details')}</div>
     <button type="button" data-save="${e(t.id)}" aria-pressed="${(state.saved||[]).includes(t.id)}">${(state.saved||[]).includes(t.id)?'Saved to my stack ♥':'Save to my stack ♡'}</button>
     <label><input type="checkbox" data-compare="${e(t.id)}" ${(state.compare||[]).includes(t.id)?'checked':''}> Compare</label>
    </div>`}
   </article>`;
 }).join('');
}
export function spotlight(items,stats){
 const scores=new Map(stats.map(t=>[t.tool_id,t]));
 const top=items.filter(t=>t.availability!=='discontinued'&&scores.get(t.id)?.this_month>0)
  .sort((a,b)=>scores.get(b.id).this_month-scores.get(a.id).this_month||a.name.localeCompare(b.name)).slice(0,3);
 if(!top.length)return '';
 return '<h2>In the spotlight</h2><p>Most visited this month</p>'+top.map(t=>link('/tools/'+t.id,t.name)).join('')+'<a href="/launches/this-month">View all rankings</a>';
}
export function weeklyHome(items,calendar={},now=new Date()){
 const live=monday(now),picks=editions(items,calendar,now).get(live)||[];
 return `<section class="wrap lb-home" aria-label="Weekly launches"><div><h2><a href="/launches">This week’s launches</a></h2>
 <p>${range(live)} · <a href="/launch-archive">Past weeks</a></p></div>
 <div class="lb-home-picks">${picks.map(t=>link('/tools/'+t.id,t.name)).join('')}</div>
 <a class="button" href="/launches">Explore launches</a></section>`;
}
export const slotNotice=`<div class="lb-slot"><strong>Free Monday launches</strong> · <span data-next-launch>Ten places each week, assigned after approval.</span> <a href="/launches">See the lineup</a></div>`;
export function boardContent(path,items,state={},options={}){
 const {stats,calendar={},now=new Date(),week='',query='',group='',limit=20,failed=false}=options;
 const live=monday(now),all=editions(items,calendar,now);
 if(path==='/launches/catalog'){
  const data=collectionItems(items),filtered=filterCollection(data,query,group);
  const groups=[...new Set(data.map(t=>t.group))].sort();
  return `<div class="lb-controls"><label>Search discoveries<input type="search" data-lb-query placeholder="Try video or invoicing" value="${e(query)}"></label>
  <label>Category<select data-lb-group><option value="">All categories (${data.length})</option>${groups.map(g=>'<option '+(g===group?'selected ':'')+'value="'+e(g)+'">'+e(g)+' ('+data.filter(t=>t.group===g).length+')</option>').join('')}</select></label></div>
  <p class="lb-note">Reviewed December 22, 2026. Six references have no external link while we evaluate content, account, assessment or trading risks. A listing describes the product, without an endorsement or hands-on test.</p>
  <div data-lb-matches>${collectionRows(filtered,state,stats,limit)}</div>`;
 }
 if(path.endsWith('-month')){
   const month=path.includes('last')?'last_month':'this_month';
   if(!stats)return failed?'<p role="alert">We couldn’t load visit counts. <button data-lb-retry>Retry</button></p>':'<p role="status">Loading recorded visits…</p>';
   const rows=monthRanking(items,stats,month);
   return rows.length?'<p class="lb-note">Showing '+Math.min(rows.length,limit)+' of '+rows.length+' tools with recorded visits. One visitor can generate multiple clicks.</p>'+launchRows(rows.slice(0,limit),state,stats,month)+more(rows,limit):'<p>No recorded visits for this month yet.</p>';
 }
 const archive=path==='/launch-archive',selected=archive&&all.has(week)?week:live;
 const scores=new Map((stats||[]).map(r=>[r.tool_id,r.votes]));
 const picks=(all.get(selected)||[]).slice().sort((a,b)=>(scores.get(b.id)||0)-(scores.get(a.id)||0));
 return (archive?`<nav class="lb-weeks" aria-label="Choose a week">${[...all].map(([key,arr])=>`<a href="/launch-archive?week=${key}" ${key===selected?'aria-current="page"':''}>${range(key)} <b>${arr.length}</b></a>`).join('')}</nav>`:'')+
 '<h2 class="lb-date">'+range(selected)+'</h2>'+
 (selected<first?'<p class="lb-note">From the Product Hunt archive</p>':'<p class="lb-note">We reserve places for approved submissions, fill gaps with editorial picks and sort by community votes.</p>')+
 (picks.length?launchRows(picks,state,stats):'<p>Browse the <a href="/launches/catalog">full launch collection</a>.</p>');
}
function more(rows,limit){return rows.length>limit?'<button class="button light lb-more" type="button" data-lb-more>Show 20 more</button>':''}
export function collectionRows(rows,state,stats,limit){
 return '<p class="lb-note" role="status">'+rows.length+' matching '+(rows.length===1?'product':'products')+'</p>'+launchRows(rows.slice(0,limit),state,stats)+more(rows,limit);
}
export function launchBoard(url,items,state={},options={}){
 const u=new URL(url,'https://aisuperpower.cc'),path=u.pathname.replace(/\/$/,'');
 const i=launchPaths.indexOf(path);
 if(i<0)return '';
 const next=shiftWeek(monday(options.now),1);
 return `<div class="wrap lb-board">
 <header class="lb-head"><div><h1>${titles[i]}</h1><p class="lead">${subtitle[i]}</p></div>
 <aside><span>Next edition · Monday, ${shortDate(next)} UTC</span><strong data-lb-clock>Weekly at 00:00 UTC</strong>
 <a href="/submit">Submit a tool for free</a></aside></header>
 <nav class="lb-nav" aria-label="Launch views">${launchPaths.map((p,j)=>'<a href="'+p+'" '+(i===j?'aria-current="page"':'')+'>'+labels[j]+'</a>').join('')}</nav>
 <div class="lb-layout"><section data-lb-feed>${boardContent(path,items,state,{week:u.searchParams.get('week'),...options})}</section>
 <aside class="lb-aside"><div data-lb-spotlight hidden></div><h2>Launching a tool?</h2><p>Plan your first week, write a demo script and track interest after you publish.</p>
 ${slotNotice}
 <a class="button" href="/submit">Submit your tool</a>
 <a href="/where-to-launch">Where to launch</a><a href="/where-to-launch/checklist">Launch checklist</a><a href="/founder-launch-studio">Demo script builder</a>
 <a href="/maker">Maker Desk</a><a href="/advertise">Sponsor a placement</a><a href="/advertise?offer=spotlight#request">Request a 30-day spotlight</a>
 <h2>Pick your next tool</h2><a href="/best">Best tools by task</a><a href="/alternatives">Find alternatives</a><a href="/comparisons">Head-to-head comparisons</a><a href="/directory">Browse the directory</a><a href="/publishers">Browse publishers</a>
 <div id="business-promotions"></div></aside></div></div>`;
}
