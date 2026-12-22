import {escapeHTML as e} from './catalog.mjs';
import {launchRows} from './launch-board.mjs';

// Only the published byline is eligible. Never derive a profile from an
// account identity, an application, a comment or an ownership claim.
export function byline(t){
 const label=t?.publisher?.trim();
 return !label||/@|https?:|^unknown$|^community$|^independent$|^not (?:listed|specified|provided)$/i.test(label)?'':label;
}
export function publisherLink(t){
 return byline(t)?'<a href="/publishers?tool='+encodeURIComponent(t.id)+'">'+e(byline(t))+'</a>':e(t.publisher);
}
export function publisherPage(url,items,state={}){
 const params=new URL(url,'https://aisuperpower.cc').searchParams;
 const id=params.get('tool'),selected=items.find(t=>t.id===id),name=byline(selected);
 const head='<div class="wrap lb-board lb-publishers"><nav class="lb-nav"><a href="/launches">Weekly launches</a><a href="/directory">Tool directory</a><a href="/publishers">Publishers</a><a href="/maker">Claim a listing</a></nav>';
 const promo='<div id="business-promotions"></div></div>';
 if(name){
  const products=items.filter(t=>byline(t)===name).sort((a,b)=>a.name.localeCompare(b.name));
  return head+'<h1>'+e(name)+'</h1><p class="lead">'+products.length+' listed '+(products.length===1?'product':'products')+' · '+[...new Set(products.map(t=>e(t.category)))].join(' · ')+'</p><p class="lb-note">Grouped by the publisher name on public listings. Confirm the developer and domain before connecting an account.</p>'+launchRows(products,state)+promo;
 }
 const q=(params.get('q')||'').slice(0,100).trim();
 const groups=new Map();
 for(const t of items){
  const key=byline(t);if(!key)continue;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(t);
 }
 const rows=[...groups.entries()].filter(([k,tools])=>[k,...tools.map(t=>t.name)].join(' ').toLowerCase().includes(q.toLowerCase()))
   .sort(([a,x],[b,y])=>y.length-x.length||a.localeCompare(b));
 const page=Math.min(Math.ceil(rows.length/30)||1,Math.max(1,Math.floor(Number(params.get('page'))||1)));
 const go=(n,label)=>'<a href="/publishers?q='+encodeURIComponent(q)+'&amp;page='+n+'">'+label+'</a>';
 return head+'<h1>Find a publisher</h1><p class="lead">Explore other tools from the same team, then compare them or save your shortlist.</p>'+
 (id?'<p class="lb-note">That publisher is unavailable in this view. Search the directory below.</p>':'')+
 '<form class="lb-controls" action="/publishers" method="get"><label>Publisher or product name<input name="q" maxlength="100" type="search" value="'+e(q)+'"></label><button class="button" type="submit">Find publishers</button></form>'+
 '<p class="lb-note">'+rows.length+' matching publishers</p><div class="lb-publisher-list">'+
 rows.slice((page-1)*30,page*30).map(([k,tools])=>'<a href="/publishers?tool='+encodeURIComponent(tools[0].id)+'"><strong>'+e(k)+'</strong><span>'+tools.length+' '+(tools.length===1?'product':'products')+'</span><small>'+e([...new Set(tools.map(t=>t.category))].slice(0,3).join(' · '))+'</small></a>').join('')+
 '</div><nav class="lb-nav" aria-label="Browse publishers">'+(page>1?go(page-1,'Previous'):'')+(page*30<rows.length?go(page+1,'Next publishers'):'')+'</nav>'+promo;
}
