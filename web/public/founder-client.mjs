import {demoFields,demoDraft,demoSample,cues} from './founder-studio.mjs';

function track(event,attrs){
 if(typeof window.gtag==='function')window.gtag('event',event,attrs);
}
function file(name,body){
 const a=document.createElement('a');
 const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
 a.href=url;
 a.download=name;
 document.body.appendChild(a);
 a.click();
 a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),5000);
}
const stamp=s=>'0'+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
async function showKits(root){
 let kits;
 try{
   const response=await fetch('/api/founder-offers',{credentials:'omit',signal:AbortSignal.timeout(7000)});
   if(response.ok)kits=(await response.json()).kits;
 }catch{/* Keep the free studio available if checkout is offline. */}
 if(!root.isConnected)return;
 for(const item of root.querySelectorAll('[data-founder-kit]')){
   const slug=item.dataset.founderKit;
   if(!['founder-templates','founder-toolkit'].includes(slug)||!Array.isArray(kits)||!kits.includes(slug)){
     item.textContent='Checkout unavailable right now. Try the free email preview above.';
     continue;
   }
   const link=document.createElement('a');
   link.href='https://waymaker.cx/growth-kits/'+slug;
   link.target='_blank';
   link.rel='noopener noreferrer';
   link.className='button light';
   link.dataset.studioLink=slug;
   link.textContent=slug==='founder-templates'?'See templates · $29 ↗':'See toolkit · $97 ↗';
   item.replaceWith(link);
 }
}
export function keepStudioDraft(pathname,main){
 return pathname==='/founder-launch-studio'&&Boolean(main.querySelector('#founder-studio'));
}
function mount(root){
 showKits(root);
 const el=id=>root.querySelector('#fls-'+id);
 const rows=Array.from(root.querySelectorAll('.fls-cue'));
 let edited=false, draft, elapsed=0, timer=null;
 const action=verb=>track('founder_demo_action',{action:verb,draft_type:edited?'edited':'sample'});
 function paint(){
   const second=Math.floor(elapsed);
   root.querySelector('progress').value=second;
   el('clock').textContent=stamp(second)+' / 01:00';
   const index=cues.findIndex(([, ,end])=>second<end);
   rows.forEach((row,i)=>row.classList.toggle('playing',i===index&&(timer!==null||elapsed>0)));
 }
 function pause(reset=false){
   clearInterval(timer);
   timer=null;
   if(reset)elapsed=0;
   el('play').textContent=elapsed>=60?'▶ Replay':elapsed>0?'▶ Resume':'▶ Rehearse';
   paint();
 }
 function play(){
   if(timer!==null){pause();return;}
   if(elapsed>=60)elapsed=0;
   if(!elapsed)action('rehearse');
   const start=performance.now()-elapsed*1000;
   el('play').textContent='Ⅱ Pause';
   timer=setInterval(()=>{
     elapsed=Math.min(60,(performance.now()-start)/1000);
     paint();
     if(elapsed>=60){pause();action('rehearsal_complete');}
   },120);
   paint();
 }
 function render(){
   pause(true);
   const values=Object.fromEntries(demoFields.map(([key])=>[key,el(key).value]));
   draft=demoDraft(values);
   el('title').textContent=draft.name;
   rows.forEach((row,i)=>row.querySelector('p').textContent=draft.lines[i]);
   el('status').textContent=draft.hint;
   el('draft').textContent=draft.email;
 }
 function fill(values){
   for(const [key] of demoFields)el(key).value=values[key]||'';
   edited=false;
   render();
   el('tool').focus();
 }
 el('example').onclick=()=>fill(demoSample);
 el('clear').onclick=()=>fill({});
 el('play').onclick=play;
 el('reset').onclick=()=>pause(true);
 el('print').onclick=()=>{pause(true);window.print();};
 el('save').onclick=()=>{file('Demo-script.txt',draft.script);action('script_download');};
 el('email').ontoggle=()=>{if(el('email').open)action('email_preview');};
 el('download-email').onclick=()=>{file('Launch-email.txt',draft.email);action('email_download');};
 el('fields').oninput=()=>{
   if(!edited){edited=true;action('first_edit');}
   render();
 };
 render();
 return ()=>clearInterval(timer);
}

const partners={submit_demo:'descript',studio_recording:'descript',hvac_calls:'oncrew'};
export function installFounder(){
 let current,dispose,observer;
 const seen=new Set();
 let path;
 function partnerEvent(name,target){
   const placement=target?.dataset.placement;
   if(!Object.hasOwn(partners,placement))return;
   if(name==='partner_view'){
     if(seen.has(placement))return;
     seen.add(placement);
     observer?.unobserve(target);
   }
   track(name,{placement,partner:partners[placement]});
 }
 document.addEventListener('site:navigate',()=>{
   const root=document.getElementById('founder-studio');
   if(current!==root){
     dispose?.();
     current=root;
     dispose=root?mount(root):null;
   }
   if(path!==location.pathname){seen.clear();path=location.pathname;}
   observer?.disconnect();
   if(typeof IntersectionObserver==='undefined')return;
   observer=new IntersectionObserver(entries=>{
     for(const row of entries)if(row.isIntersecting&&row.target.isConnected)partnerEvent('partner_view',row.target);
   });
   document.querySelectorAll('details[data-placement]').forEach(el=>observer.observe(el));
 });
 document.addEventListener('toggle',event=>{
   if(event.target.matches?.('details[data-placement][open]'))partnerEvent('partner_open',event.target);
 },true);
 document.addEventListener('click',event=>{
   const link=event.target.closest?.('a');
   if(!link)return;
   if(link.hasAttribute('data-partner-link'))partnerEvent('partner_click',link.closest('details[data-placement]'));
   const offer=link.dataset.studioLink;
   if(offer)track('founder_offer_click',{offer,page_path:location.pathname});
 },true);
}
