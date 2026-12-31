import {curated,escapeHTML as e} from './catalog.mjs';
import {playbooks,chooseStarter} from './useful-work.mjs';
import {taskDecisions} from './task-paths.mjs';
import {browserMeasurementAllowed} from './task-metrics.mjs';

const key='aisuperpower:starter:v1';
const needs={
  'otter-ai':'Capture a transcript',granola:'Organize my own notes',fathom:'Check a recording for actions',
  'canva-ai':'Lay out an editable campaign','adobe-firefly':'Create or edit an image',recraft:'Explore visual styles',
  make:'Map a visual workflow',n8n:'Maintain custom logic',activepieces:'Connect supported actions',
  notebooklm:'Work with sources I have',perplexity:'Find original sources',chatgpt:'Refine a written brief',
  descript:'Edit by transcript',veed:'Add captions and crop',opusclip:'Find short moments'
};

export function starterChoice(params){
  const {playbook:p,level,budget}=chooseStarter(params);
  const task=taskDecisions.find(t=>t.id===p.id);
  const [id,fit,check]=task.candidates.find(([id])=>id===params.need)||task.candidates[0];
  const tool=curated.find(t=>t.id===id);
  const query=new URLSearchParams({task:p.task,need:id,level,budget}).toString();
  return {p,task,tool,fit,check,level,budget,query};
}

const options=({task,tool})=>task.candidates.map(([id])=>
  `<option value="${id}" ${tool.id===id?'selected':''}>${e(needs[id])}</option>`).join('');

export function starterView(params){
  const choice=starterChoice(params);
  const {p,tool,fit,check,level,budget,query}=choice;
  const requested=p.task===params.task;
  return `<p class="starter-return" data-starter-return hidden></p>
  <form id="useful-starter" class="useful-starter" action="/start" method="get">
    <label>What do you want to finish?<select class="field" name="task">${playbooks.map(w=>`<option value="${w.task}" ${p.id===w.id?'selected':''}>${e(w.title)}</option>`).join('')}</select></label>
    <label>What matters most?<select class="field" name="need">${options(choice)}</select></label>
    <label>Your experience<select class="field" name="level"><option value="beginner" ${level==='beginner'?'selected':''}>I’m getting started</option><option value="comfortable" ${level==='comfortable'?'selected':''}>I’m comfortable with AI tools</option></select></label>
    <label>Your spending approach<select class="field" name="budget"><option value="existing" ${budget==='existing'?'selected':''}>Use what I already have</option><option value="free" ${budget==='free'?'selected':''}>Start with free access</option><option value="paid" ${budget==='paid'?'selected':''}>Pay for a tested need</option></select></label>
    <button class="button">Build my starting plan →</button>
  </form>
  <div class="useful-recommendation" id="starter-result" tabindex="-1">
    <span class="eyebrow">${requested?'YOUR STARTING PLAN':'EXAMPLE PLAN'} · ${e(p.minutes)} MINUTES</span>
    <h2>${e(p.title)}</h2>
    <p><strong>What you’ll make</strong> · ${e(p.outcome)}</p>
    <div class="starter-fit">
      <div><h3>One tool to try</h3>
        <a class="text-link" href="/tools/${tool.id}" data-task-action="tool" data-task-id="${p.id}" data-task-tool="${tool.id}">${e(tool.name)} ↗</a>
        <p>${e(fit)} ${e(check)}</p>
      </div>
      <div><h3>How to check the result</h3>
        <p>${level==='beginner'?'Use the fictional sample in the guide. Read the answer alongside the original.':'Test the sample, then repeat with an approved case. Record what needs correction.'}</p>
        <p><strong>First test</strong> · ${e(p.checks[0])}</p>
      </div>
    </div>
    <p>${budget==='free'?'Check for a free option before signing up. Some tools require payment or renew after a trial.':budget==='paid'?'Test the exact feature you need and confirm recurring costs and cancellation terms before paying.':'Start with a tool you already have. Compare the suggested option only if yours misses a requirement.'}</p>
    <div class="flex-actions">
      <a class="button" href="/playbooks/${p.id}" data-task-action="choose" data-task-id="${p.id}">Try the free workflow →</a>
      <button type="button" class="button light" data-starter-save="${e(query)}">Save plan on this device</button>
    </div>
    <span role="status" data-starter-status></span>
    <p><a class="text-link" href="/field-tests/${p.id}">Compare three tools</a> · <a class="text-link" download href="/downloads/${p.id}.md" data-task-action="download" data-task-id="${p.id}">Download the practice guide</a></p>
    ${requested?`<details class="starter-help"><summary>Want Ashley’s help with this task?</summary>
       <p>Bring your example and review the result with Ashley in a $350 AI Working Session. Agree on the scope, timing and terms before paying.</p>
       <a class="text-link" href="/work-with-us?offer=working-session&amp;workflow=${p.id}#request" data-task-action="help" data-task-id="${p.id}">Ask about this session →</a>
    </details>`:''}
  </div>`;
}

export function readStarter(query){
  if(typeof query!=='string'||!query||query.length>120)return null;
  const choice=starterChoice(Object.fromEntries(new URLSearchParams(query)));
  return query===choice.query?choice:null;
}

function event(name,choice){
  if(!choice||!browserMeasurementAllowed(window)||typeof window.gtag!=='function')return;
  window.gtag('event',name,{task_id:choice.p.id,tool_id:choice.tool.id,
    page_location:location.origin+location.pathname,page_referrer:''});
}
function updateSaved(){
  const slot=document.querySelector('[data-starter-return]');
  if(!slot)return;
  let saved;
  try{saved=readStarter(localStorage.getItem(key));}catch{}
  slot.replaceChildren();slot.hidden=!saved;
  const save=document.querySelector('[data-starter-save]');
  if(save)save.textContent=!saved?'Save plan on this device':save.dataset.starterSave===saved.query?'Remove saved plan':'Replace saved plan';
  if(!saved)return;
  const link=document.createElement('a');
  link.className='text-link';
  link.href='/start?'+saved.query;
  link.dataset.starterResume=saved.query;
  link.textContent='Resume my plan · '+saved.tool.name+' →';
  slot.appendChild(link);
}
export function createStarter(form,navigate){
  const choice=starterChoice(Object.fromEntries(new FormData(form)));
  navigate('/start?'+choice.query);
  const result=document.querySelector('#starter-result');
  result?.focus({preventScroll:true});
  result?.scrollIntoView?.({block:'start'});
  event('workflow_plan_created',choice);
}
export function installStarter(){
  document.addEventListener('site:navigate',updateSaved);
  window.addEventListener('pageshow',updateSaved);
  window.addEventListener('storage',e=>{if(e.key===key||!e.key)updateSaved();});
  document.addEventListener('change',e=>{
    if(e.target.form?.id!=='useful-starter')return;
    if(e.target.name==='task')e.target.form.elements.need.innerHTML=options(starterChoice({task:e.target.value}));
    const result=document.querySelector('#starter-result');
    if(result)result.hidden=true;
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest?.('[data-starter-save],[data-starter-resume]');
    if(!el)return;
    if(el.dataset.starterResume){
      event('workflow_plan_resumed',readStarter(el.dataset.starterResume));
      return;
    }
    const choice=readStarter(el.dataset.starterSave);
    if(!choice)return;
    const status=document.querySelector('[data-starter-status]');
    try{
      const previous=readStarter(localStorage.getItem(key));
      if(previous?.query===choice.query){
        localStorage.removeItem(key);
        status.textContent='Saved plan removed.';
      }else{
        if(previous&&!window.confirm('Replace your saved '+previous.tool.name+' plan on this device?'))return;
        localStorage.setItem(key,choice.query);
        status.textContent='Saved in this browser. Reopen your plan from the homepage.';
        event('workflow_plan_saved',choice);
      }
      updateSaved();
    }catch{status.textContent='Browser storage is unavailable. Download the practice guide to keep a copy.';}
  },true);
}
