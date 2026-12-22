import {escapeHTML as e} from './catalog.mjs';
import {channels,launchTools} from './launch-channels.mjs';
import {strategyGuides} from './launch-strategy.mjs';
import {campaignPlans} from './launch-campaigns.mjs';
import {playbooks} from './launch-playbooks.mjs';

const ours = {
  id:'ais', name:'AI Superpower', access:'conditional', url:'/submit', source:'/listing-policy',
  cost:'Free review · optional $49 featured week',
  audience:'People looking for AI tools, agents and MCP servers for a specific task.',
  benefit:'Our directory pairs each listing with a practical first test. Approved makers can request updates in Maker Desk.',
  tradeoff:'Review comes first and weekly places are limited. Paid placements are labeled and do not influence editorial decisions.',
  action:'Submit the official website, a clear use case and a sample someone can try without sharing private data.'
};
const all=[ours,...channels];
const byId=new Map([...all,...launchTools].map(item=>[item.id,item]));
const slugs={hunt:'product-hunt',hn:'show-hn',indie:'indie-hackers',next:'launching-next',screen:'screen-studio',framer:'framer-ai',canva:'canva-ai'};
const link=(url,label)=>`<a href="${e(url)}">${e(label)}</a>`;
const guide=(id,label)=>link('/where-to-launch/'+id,label);
const matches={
  'startup-launch-sites':'peerlist indie hunt hn launchdir uneed saashub betalist fazier ais next',
  'free-startup-directories':'hn devhunt reddit peerlist hunt saashub ais launchdir uneed fazier next indie betalist',
  'directory-backlinks':'launchdir devhunt saashub hunt fazier uneed ais',
  'directories':'ais next betalist saashub',
  'ai-tools':'ais hunt launchdir hn peerlist uneed saashub reddit',
  'developer-tools':'hn devhunt peerlist launchdir hunt indie ais',
  'mobile-apps':'hunt launchdir peerlist indie uneed reddit',
  'saas':'saashub hunt launchdir indie hn reddit ais',
  'chrome-extensions':'hunt launchdir hn peerlist uneed indie',
  'side-projects':'peerlist launchdir indie hn fazier uneed reddit',
  'waitlist':'betalist peerlist indie',
  'product-hunt':'hunt launchdir',
  'reddit':'reddit indie',
  'show-hn':'hn devhunt launchdir peerlist',
  'relaunch':'hunt launchdir uneed hn indie betalist',
  'checklist':'ais launchdir hunt hn saashub'
};
const toolSets={waitlist:'carrd framer tally kit','product-hunt':'screen canva',checklist:'plausible mailerlite',demo:'screen canva',onboarding:'kit mailerlite',measurement:'plausible'};
const topicOptions=[['ai-tools','AI tool or agent'],['developer-tools','Developer tool'],['mobile-apps','Mobile app'],['chrome-extensions','Chrome extension'],['saas','SaaS'],['side-projects','Side project'],['waitlist','Waitlist'],['relaunch','Relaunch']];
const plans=new Map([...Object.entries(playbooks),...Object.entries(campaignPlans),...strategyGuides.map(g=>[g.id,g])]);
const planHeadings={
  'startup-launch-sites':'A two-week launch calendar','free-startup-directories':'How to run a free launch',
  'directory-backlinks':'How to check a listing','checklist':'Your launch week schedule',
  waitlist:'From a signup form to a pilot',relaunch:'Plan the return of a product',
  'product-hunt':'From draft to launch day',reddit:'From reading to participating','show-hn':'From a working demo to a discussion'
};
const idsFor=id=>matches[id]?.split(' ')||[];
const pick=ids=>ids.split(' ').map(id=>byId.get(id));

export function matchingChannels(topic='',access=''){
  const ids=idsFor(topic);
  return all.filter(c=>(!topic||ids.includes(c.id))&&(
    !access || (access==='zero'?['free','conditional'].includes(c.access):c.access===access)
  ));
}

function itemRow(item,selectable){
  const {id,name,cost,audience,benefit,tradeoff,action,url,source}=item;
  const profile=id==='ais'?'/launches':'/tools/'+(slugs[id]||id);
  const openLabel=id==='ais'?'Submit a tool':id==='reddit'?'How to post':audience?'Launch options':'Plans and pricing';
  const profileLabel=id==='ais'?'This week’s launches':id==='framer'?'Framer AI profile':id==='canva'?'Canva Magic Design profile':name+' profile';
  return `<div class="lg-row" data-lg-row="${e(id)}">
    <details><summary>
      <strong>${e(name)}</strong><span>${e(cost)}</span><span>${e(audience||benefit)}</span>
    </summary>
    <div class="lg-facts">
      ${audience?`<p><b>What you get</b> ${e(benefit)}</p>`:''}
      <p><b>What to check</b> ${e(tradeoff)}</p>
      <p><b>First step</b> ${e(action)}</p>
      <div class="lg-options">${link(url,openLabel)}${source&&source!==url?link(source,'Current terms'):''}${link(profile,profileLabel)}</div>
    </div></details>
    ${selectable?`<button type="button" class="lg-pick" hidden data-lg-pick="${e(id)}" aria-label="Shortlist ${e(name)}" aria-pressed="false">Save</button>`:''}
  </div>`;
}
function matrix(id=''){
  const hub=!id;
  const toolsOnly=id==='kit';
  const selected=hub?all:toolsOnly?launchTools:pick(matches[id]);
  const title=hub?'Compare launch platforms':toolsOnly?'Tools to prepare your launch':'Where to share this launch';
  return `<section class="lg-matrix" id="${toolsOnly?'launch-tools':'platforms'}" ${hub?'data-lg-finder':''}>
    <h2>${title}</h2>
    <p>${hub?'Choose a product type and budget. Save a few options to build a launch plan. ':''}Open a row for requirements, tradeoffs and next steps.</p>
    ${hub?`<div class="lg-filters" data-lg-controls hidden>
      <label>What are you launching?<select data-lg-topic><option value="">All products</option>${topicOptions.map(([key,label])=>`<option value="${key}">${e(label)}</option>`).join('')}</select></label>
      <label>Entry cost<select data-lg-access><option value="">Any cost</option><option value="zero">Has a no-fee option</option><option value="free">Free basic access</option><option value="conditional">Free with conditions</option><option value="paid">Payment required</option><option value="check">Confirm after sign-in</option></select></label>
      <button type="button" data-lg-reset>Reset filters</button>
      <output aria-live="polite" data-lg-result></output></div>
      <div class="lg-saved" data-lg-saved hidden><div><strong>My shortlist</strong><p data-lg-names></p><small data-lg-storage></small></div><button type="button" class="button" data-lg-download>Download plan</button></div>`:''}
    <div class="lg-labels" aria-hidden="true"><span>${toolsOnly?'Tool':'Platform'}</span><span>Cost and access</span><span>${toolsOnly?'Use it to':'Who it reaches'}</span></div>
    ${selected.map(row=>itemRow(row,hub)).join('')}
    <p class="lg-note">Reviewed December 22, 2026. Prices in USD can vary by market and billing period. Check each site for current terms.${toolsOnly?'':' A submission does not guarantee homepage placement or traffic.'}</p>
  </section>`;
}
function kitRows(id){
  if(!toolSets[id])return '';
  return `<section class="lg-matrix"><h2>Tools for this step</h2><p>Compare costs, then open a row for limits and a task to try.</p>
    ${pick(toolSets[id]).map(item=>itemRow(item,false)).join('')}
    <p class="lg-note">Prices checked December 22, 2026. Confirm current fees and plan limits with the provider.</p></section>`;
}
function examples(){
  const sets=[
    ['Research a directory',[['Best Launch Directories','best-launch-directories'],['DirectoryHunter (access unconfirmed)','directoryhunter'],['Listingbott','listingbott']],'Compare destinations and review any proposed submission list before paying.'],
    ['Find a smaller audience',[['LiftOff Directory','liftoff-directory'],['IndieTool','indietool'],['AstroDir','astrodir']],'Explore a general launch board, an independent app directory or a niche collection for astrology tools.'],
    ['Run a small launch',[['FormSubmit','formsubmit'],['Litap','litap'],['ZoInvoice','zoinvoice']],'Collect pilot requests, share one page of links and prepare an invoice for a paid test.']
  ];
  return `<section class="lg-more"><h2>More tools from the directory</h2><div class="lg-index">${sets.map(([title,items,copy])=>`<section><h3>${title}</h3><p>${copy}</p><ul>${items.map(([name,id])=>`<li>${link('/tools/'+id,name)}</li>`).join('')}</ul></section>`).join('')}</div>
    <p>${link('/launches/catalog','Browse the full launch collection')}</p></section>`;
}
export const launchFinder=()=>matrix()+matrix('kit')+examples();
export function launchPlan(id){
  const data=plans.get(id);
  if(!data)return '';
  return `<section class="lg-plan" id="launch-plan"><h2>${planHeadings[id]||'Your distribution plan'}</h2>
    <ol>${data.plan.map(([title,body])=>`<li><h3>${e(title)}</h3><p>${e(body)}</p></li>`).join('')}</ol></section>`;
}
export function launchReference(id,primary=[]){
  const data=plans.get(id);
  const kit=kitRows(id);
  const resources=new Map([...primary,...(data?.resources||[])].map(([label,url])=>[url,label]));
  const faq=data?`<section class="lg-faq" id="questions"><h2>Frequently asked questions</h2>
    ${data.faqs.map(([q,a])=>`<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</section>`:'';
  const sources=resources.size?`<section class="lg-source"><h2>Further reading</h2>
    <ul>${[...resources].map(([url,label])=>`<li>${link(url,label)}</li>`).join('')}</ul></section>`:'';
  return `${matches[id]?matrix(id):''}${kit}${faq}${sources}
    <nav class="lg-options lg-end" aria-label="More launch guides">${link('/where-to-launch','See all launch guides')}${link('/where-to-launch#platforms','Compare all platforms')}${id==='checklist'?guide('measurement','Measure results'):guide('checklist','Open checklist')}</nav>`;
}

const savedKey='aisp-launch-shortlist-v1';
export function planText(ids){
  const rows=all.filter(item=>ids.includes(item.id));
  const absolute=path=>new URL(path,'https://aisuperpower.cc').href;
  return [
    'My launch plan from AI Superpower',
    'Product and intended user ________________________',
    'First task to complete ___________________________',
    'Owner and date ___________________________________',
    'Check prices and access before committing. Terms reviewed December 22, 2026.',
    ...rows.map((c,i)=>[
      (i+1)+'. '+c.name+' · '+c.cost,c.audience,c.tradeoff,c.action,absolute(c.url),
      ...(c.url!==c.source?[absolute(c.source)]:[]),
      'Published URL __________    Fee _______    Time spent _______',
      'First seven days    Visits _____    Completed tasks _____    Returned _____'
    ].join('\n')),
    'After a week, compare completed tasks per visit. Pick one obstacle to fix before the next announcement.',
    'https://aisuperpower.cc/where-to-launch/checklist'
  ].join('\n\n');
}
export function setupLaunchFinder(){
  const root=document.querySelector('[data-lg-finder]');
  if(!root||root.dataset.ready)return;
  root.dataset.ready='true';
  const find=key=>root.querySelector('[data-lg-'+key+']');
  const topic=find('topic'), access=find('access');
  const rows=[...root.querySelectorAll('[data-lg-row]')];
  const buttons=[...root.querySelectorAll('[data-lg-pick]')];
  let selected=new Set(),available=true;
  try{
    const input=JSON.parse(localStorage.getItem(savedKey)||'[]');
    if(Array.isArray(input))selected=new Set(all.map(c=>c.id).filter(id=>input.includes(id)));
  }catch{available=false;}
  function renderSaved(write=false){
    if(write){
      try{localStorage.setItem(savedKey,JSON.stringify([...selected]));available=true;}
      catch{available=false;}
    }
    for(const b of buttons){
      b.hidden=false;
      const on=selected.has(b.dataset.lgPick);
      b.setAttribute('aria-pressed',String(on));
      b.textContent=on?'Saved':'Save';
    }
    find('saved').hidden=!selected.size;
    find('names').textContent=all.filter(c=>selected.has(c.id)).map(c=>c.name).join(' · ');
    find('storage').textContent=available?'Stored in this browser. Select Saved to remove a platform.':'Storage unavailable. Download the plan before leaving.';
  }
  function filter(){
    const result=matchingChannels(topic.value,access.value);
    for(const row of rows)row.hidden=!result.some(c=>c.id===row.dataset.lgRow);
    find('result').textContent=result.length?result.length+(result.length===1?' match':' matches')+' out of '+all.length:'No matches. Change a filter or reset to see every platform.';
    root.querySelector('.lg-labels').hidden=!result.length;
  }
  root.addEventListener('change',filter);
  find('reset').addEventListener('click',()=>{topic.value='';access.value='';filter();topic.focus();});
  for(const b of buttons)b.addEventListener('click',()=>{
    const id=b.dataset.lgPick;
    if(selected.has(id))selected.delete(id);else selected.add(id);
    renderSaved(true);
  });
  find('download').addEventListener('click',()=>{
    if(!selected.size)return;
    const a=document.createElement('a');
    a.download='AI-Superpower-Launch-Plan.txt';
    a.href=URL.createObjectURL(new Blob([planText([...selected])],{type:'text/plain;charset=utf-8'}));
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  renderSaved();
  filter();
  find('controls').hidden=false;
}
