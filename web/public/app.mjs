import {directoryResults} from './directory-pages.mjs';
import {installFounder,keepStudioDraft} from './founder-client.mjs';
import {studioReceipt} from './founder-studio.mjs';
installFounder();
import {guideTrial} from './task-guides/views.mjs';
import {installLovable} from './lovable-client.mjs';
installLovable();
import {installBuyerStudies,restoreBuyerDecision} from './buyer-client.mjs';
installBuyerStudies();
import {installWorkSample} from './work-sample-client.mjs';
installWorkSample();
import {installWorkflowDemos} from './workflow-demo-client.mjs';
import {demoForComparison} from './workflow-demos.mjs';
import {playbooks} from './useful-work.mjs';
installWorkflowDemos();
import {installTaskMetrics} from './task-metrics.mjs';
installTaskMetrics();
import {installLaunch} from './launch-client.mjs';
installLaunch();
import {installUsefulWork,refreshUsefulWork} from './useful-work-client.mjs';
import {installDiscovery,refreshDiscovery} from './discovery-plus-client.mjs';
import {installBusiness,refreshBusiness,refreshPromotions} from './business.mjs';
import {cleanPowerPath,cleanProfile,recommend,saveablePath,comparisons,kitMarkdown,challengeMarkdown} from './power-path.mjs';
import {installJourneyEvents,reportingTrial} from './mission-journeys.mjs';
installJourneyEvents();
import {installKitEvents} from './superpower-kits.mjs';
installKitEvents();
import {validateSubmission,serviceResults} from './submissions.mjs';
import {trialStorageKey,cleanTrial,trialFromTools,trialIssues,trialSummary,trialMarkdown,trialToolContext} from './tool-trial.mjs';
import {pageSEO,updateSEO} from './seo.mjs';
import {labWorkflows,workModes,cleanLabPlans,workflowMarkdown} from './workflow-lab.mjs';
import {timeResult} from './lab-views.mjs';
import {promptTemplates,promptFields,buildPrompt,cleanPromptFavorites} from './prompt-kit.mjs';
import {curated,escapeHTML as e} from './catalog.mjs';
import './workflow-assets/finder.js';
import {renderRoute,quickView,demoPanel} from './views.mjs';
import {missions} from './discovery.mjs';
import {captureInputs,restoreInputs} from './input-state.mjs';
import {cleanProgress} from './power-state.mjs';
import {workflows} from './content.mjs';
const main=document.querySelector('#main');
const known=new Set(curated.map(t=>t.id));
let searchRequest=0,servicesRequest=0,previousSearch;
let items=[...curated],state={powerPath:cleanPowerPath(),saved:[],compare:[],progress:{},promptSaved:[],promptDrafts:{},labPlans:{},labDrafts:{},labCalculator:{},limit:12,quizStep:1,answers:{}},toastTimer;
installBusiness(()=>items);
installUsefulWork({getItems:()=>items,loadKit:saveMany,navigate,notice:toast,startTrial:p=>{state.trial=cleanTrial({...trialFromTools(p.ids,items),task:p.outcome,criteria:p.checks.join('\n'),sample:p.sample});navigate('/tool-trial');toast('Practice case loaded. Previously saved trial is unchanged until you save.');}});
installDiscovery({getItems:()=>items,getSaved:()=>state.saved,loadKit:saveMany,navigate,notice:toast});
const storageKey='waymaker-superpowers-v1';
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function readState(catalogReady=false){try{const s=JSON.parse(localStorage.getItem(storageKey)||'{}');for(const k of ['saved','compare'])state[k]=Array.isArray(s[k])?[...new Set(s[k].filter(x=>typeof x==='string'&&(known.has(x)||(!catalogReady&&/^[a-z0-9-]+$/.test(x)))))]:[];state.compare=state.compare.slice(0,3);state.progress=cleanProgress(s.progress,missions);state.promptSaved=cleanPromptFavorites(s.promptSaved);state.labPlans=cleanLabPlans(s.labPlans);state.powerPath=cleanPowerPath(s.powerPath)}catch{state.saved=[];state.compare=[]}}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({saved:state.saved,compare:state.compare,progress:state.progress,promptSaved:state.promptSaved,labPlans:state.labPlans,powerPath:state.powerPath}))}catch{toast('Browser storage is unavailable. Download your work to keep a copy.');return false}return true}
function sync(){document.dispatchEvent(new Event('site:navigate'));document.querySelectorAll('.main-nav a').forEach(a=>{if(new URL(a.href).pathname===location.pathname)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.querySelector('#saved-count').textContent=String(state.saved.length);document.querySelectorAll('[data-save]').forEach(b=>{const saved=state.saved.includes(b.dataset.save),t=items.find(t=>t.id===b.dataset.save);b.setAttribute('aria-pressed',String(saved));if(b.classList.contains('favorite')){b.textContent=saved?'♥':'♡';b.setAttribute('aria-label',`${saved?'Remove':'Save'} ${t?.name||'tool'} ${saved?'from':'to'} my stack`)}else{b.textContent=saved?'Saved to my stack ♥':'Save to my stack ♡'}});document.querySelectorAll('[data-compare]').forEach(x=>x.checked=state.compare.includes(x.dataset.compare));const tray=document.querySelector('#compare-tray');tray.hidden=!state.compare.length||location.pathname==='/compare';tray.innerHTML=state.compare.length?`<span>${state.compare.length} of 3 tools selected</span><a href="/compare">Compare my tools ↗</a><button data-clear-compare>Clear</button>`:'';const search=document.querySelector('#search');search.value=new URL(location.href).searchParams.get('query')||'';document.dispatchEvent(new Event('site:navigate'));}
function render({focus=false}={}){delete state.searchRows;delete state.searchTotal;main.innerHTML=renderRoute(location.href,items,state);restoreBuyerDecision();updateSEO(document,pageSEO(location.href,items,main.innerHTML));sync();if(focus)main.focus({preventScroll:true});refreshSearch();refreshServices();refreshBusiness();refreshDiscovery();refreshUsefulWork()}
function navigate(url){const dialog=document.querySelector('#quick-view');if(dialog.open)dialog.close();history.pushState({},'',url);state.limit=12;if(new URL(url,location.origin).pathname==='/finder'){state.quizStep=1;state.answers={}}render({focus:true});window.scrollTo({top:0,behavior:'instant'})}
function setFilter(key,value){const u=new URL(location.href);if(value===''||value==='All'||value===false)u.searchParams.delete(key);else u.searchParams.set(key,String(value));history.replaceState({},'',u.pathname+u.search);state.limit=12;const active=document.activeElement?.id;render();if(active)document.getElementById(active)?.focus({preventScroll:true})}
function save(id){if(!known.has(id))return;const exists=state.saved.includes(id);state.saved=exists?state.saved.filter(x=>x!==id):[...state.saved,id];persist();sync();if(['/saved','/hq','/my-kit'].includes(location.pathname))render();toast(exists?'Removed from your stack.':'A new superpower, saved to your stack.')}
function saveMany(ids){state.saved=[...new Set([...state.saved,...ids.filter(x=>known.has(x))])];persist();sync();toast('Your tools are saved. Find them in My stack.')}
function downloadStack(){const tools=items.filter(t=>state.saved.includes(t.id)).map(({id,name,url,type,description,permissions,status,date})=>({id,name,url,type,description,permissions,reviewStatus:status,reviewDate:date}));if(!tools.length){toast('Save a tool first, then export your stack.');return}const blob=new Blob([JSON.stringify({title:'My AI Superpower stack',exportedAt:new Date().toISOString(),note:'Suggested tools; review publisher documentation and permissions before connecting.',tools},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='my-superpowers-stack.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
readState();restoreBuyerDecision();try{state.trial=cleanTrial(JSON.parse(localStorage.getItem(trialStorageKey)||'{}'))}catch{state.trial=cleanTrial()}sync();
if(location.pathname==='/tool-trial'){
 const brief=guideTrial(new URLSearchParams(location.search).get('guide'));
 if(brief)state.trial=cleanTrial(brief);
}
if(location.pathname.startsWith('/journeys/'))render();
if(/^\/(ai-tasks|explore-ai|events|jobs|news|start|playbooks|role-kits|field-tests|search|finder|my-kit|first-win|missions|comparisons|worksheets|community|journeys|kits|opportunity-finder|field-guide|prompts|workflow-lab|time-savings|tool-trial|submit|services|work-with-us|advertise)(\/|$)/.test(location.pathname))render();
document.addEventListener('click',async event=>{
 const target=event.target.closest('button,a');if(!target)return;
 if(target.matches('a[href]')){if(target.hasAttribute('data-editorial-link'))return;const url=new URL(target.href,location.origin);if(url.origin===location.origin&&!target.hasAttribute('download')&&target.target!=='_blank'&&!url.hash&&!url.pathname.startsWith('/go/')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!/\.[a-z0-9]+$/i.test(url.pathname)){event.preventDefault();if(target.dataset.guideTrial){const brief=guideTrial(target.dataset.guideTrial);if(brief)state.trial=cleanTrial(brief);}navigate(url.pathname+url.search)}return}
 if(target.hasAttribute('data-idea-copy')){
   const prompt=target.closest('details').querySelector('blockquote');
   try { await navigator.clipboard.writeText(prompt.textContent); toast('Prompt copied.'); }
   catch { const range=document.createRange(); range.selectNodeContents(prompt); const sel=window.getSelection(); sel.removeAllRanges(); sel.addRange(range); toast('Prompt selected. Use your device’s Copy command.'); }
   return;
 }
 if(target.matches('.close-dialog'))document.querySelector('#quick-view').close();
 if('shareStack' in target.dataset){const ids=(target.dataset.shareStack||state.saved.join(',')).split(',').filter(id=>known.has(id)).slice(0,50);if(!ids.length){toast('Save a tool first to create a share link.');return}const url=new URL('/shared',location.origin);url.searchParams.set('tools',ids.join(','));try{await navigator.clipboard.writeText(url.href);toast('Stack link copied. It shares tool choices only.')}catch{const field=document.querySelector('#share-link');if(field){field.hidden=false;field.value=url.href;field.focus();field.select()}else toast('Copy is unavailable in this browser.')}}
 if(target.dataset.favoritePrompt){const id=target.dataset.favoritePrompt;if(!promptTemplates.some(x=>x.id===id))return;const saved=state.promptSaved.includes(id);state.promptSaved=saved?state.promptSaved.filter(x=>x!==id):[...state.promptSaved,id];persist();target.setAttribute('aria-pressed',String(!saved));target.textContent=saved?'Save template ♡':'Saved to favorites ♥';toast(saved?'Template removed from favorites.':'Template saved. Find it in My powers.');}
 if(target.dataset.resetPrompt){const id=target.dataset.resetPrompt;state.promptDrafts[id]={};render();toast('Your prompt entries are cleared.');}
 if(target.dataset.copyCustom||target.dataset.downloadPrompt){const id=target.dataset.copyCustom||target.dataset.downloadPrompt;const m=promptTemplates.find(x=>x.id===id);if(!m)return;const prompt=buildPrompt(m,state.promptDrafts[id]||{});if(target.dataset.copyCustom){try{await navigator.clipboard.writeText(prompt);toast('Your personalized prompt is copied.')}catch{toast('Copy is unavailable. Select the preview text to copy it.')}}else{const blob=new Blob([prompt+'\n'],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='superpowers-'+id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}}
 if(target.dataset.copyMission){const m=promptTemplates.find(x=>x.id===target.dataset.copyMission);try{await navigator.clipboard.writeText(m.prompt);toast('Prompt copied.')}catch{toast('Select the prompt text to copy it.')}}
 if(target.dataset.save)save(target.dataset.save);
 if(target.dataset.quick){const t=items.find(t=>t.id===target.dataset.quick);if(t){document.querySelector('#quick-content').innerHTML=quickView(t,state);document.querySelector('#quick-view').showModal();sync()}}
 if('type' in target.dataset)setFilter('type',target.dataset.type);
 if(target.dataset.removeFilter)setFilter(target.dataset.removeFilter,target.dataset.removeFilter==='reviewed'?false:'All');
 if('reset' in target.dataset){history.replaceState({},'',location.pathname);state.limit=12;render()}
 if('more' in target.dataset){state.limit+=12;const y=scrollY;render();scrollTo(0,y)}
 if('clearCompare' in target.dataset){state.compare=[];persist();render();toast('Comparison cleared.')}
 if('export' in target.dataset)downloadStack();
 if('clearSaved' in target.dataset){state.saved=[];persist();render();toast('Your saved stack was cleared from this browser.')}
 if(target.dataset.saveRoutine)saveMany(workflows.find(w=>w.id===target.dataset.saveRoutine)?.tools||[]);
 if(target.dataset.saveIds)saveMany(target.dataset.saveIds.split(','));
 if(target.dataset.copy){const w=workflows.find(w=>w.id===target.dataset.copy);try{await navigator.clipboard.writeText(w.prompt);toast('Prompt copied. Make it your own.')}catch{toast('Copy is unavailable. Select the prompt text to copy it.')}}
 if(target.dataset.quizRole){state.answers.role=target.dataset.quizRole;state.quizStep=2;render({focus:true})}
 if(target.dataset.quizLevel){state.answers.level=target.dataset.quizLevel;state.quizStep=3;render({focus:true});scrollTo(0,0)}
 if('quizBack' in target.dataset){state.quizStep=1;state.answers={};render({focus:true})}
 if(target.dataset.demo){document.querySelectorAll('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));document.querySelector('#demo-content').innerHTML=demoPanel(target.dataset.demo)}
 if(target.dataset.runDemo){const tab=target.dataset.runDemo;let result;if(tab==='tools'){const name=document.querySelector('#demo-name').value.trim().slice(0,50)||'curious human';result={simulation:true,tool:'say_hello',content:[{type:'text',text:`Hi ${name}! Your next superpower starts with curiosity.`}]}}else if(tab==='resources')result={simulation:true,uri:'demo://project-brief',text:'Fictional project: improve a newsletter signup. Goal: a clear, keyboard-accessible form. Use synthetic test data.'};else result={simulation:true,prompt:'review_project',messages:[{role:'user',text:'Review the supplied project brief. Identify missing information, propose one next step, and list what needs human approval.'}]};document.querySelector('#demo-output').textContent=JSON.stringify(result,null,2)}
});
document.addEventListener('change',event=>{const t=event.target;if(t.dataset.compare){const id=t.dataset.compare;if(t.checked&&!state.compare.includes(id)){if(state.compare.length>=3){t.checked=false;toast('Compare up to three tools. Remove one to add another.');return}state.compare.push(id)}else state.compare=state.compare.filter(x=>x!==id);persist();sync()}if(t.dataset.filter)setFilter(t.dataset.filter,t.type==='checkbox'?t.checked:t.value)});
document.addEventListener('submit',event=>{const form=event.target;if(form.id==='search-form'||form.id==='directory-search'){event.preventDefault();const fd=new FormData(form);const q=String(fd.get('q')||fd.get('query')||'').trim();if(form.id==='directory-search')setFilter('query',q);else navigate('/search'+(q?'?query='+encodeURIComponent(q):''))}if(form.id==='inquiry-form'){event.preventDefault();const fd=new FormData(form);const subject=(form.dataset.submission==='true'?'AI Superpower tool suggestion: ':'AI Superpower inquiry: ')+fd.get('topic');const body=`Name: ${fd.get('name')}\n${fd.has('url')?'Tool URL: '+fd.get('url')+'\n':''}\n${fd.get('message')}\n\nSent from the AI Superpower inquiry form.`;const a=document.createElement('a');a.href='mailto:info@waymaker.cx?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);a.click();toast('Email draft prepared. Review and send it in your email app.')}});
window.addEventListener('popstate',()=>{
 // Fragment jumps inside the same Studio document use native scrolling.
 // Replacing the document here would erase the user's unsaved draft.
 if(keepStudioDraft(location.pathname,main))return;
 state.limit=12;
 render({focus:true});
});
window.addEventListener('storage',event=>{if(event.key===storageKey){readState();render()}});
document.querySelector('#quick-view').addEventListener('click',event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)event.currentTarget.close()}});


document.addEventListener('change',event=>{const el=event.target;if(!el.matches('[data-progress]'))return;const [id,index]=el.dataset.progress.split(':');const m=missions.find(x=>x.id===id&&x.steps);const n=Number(index);if(!m||!Number.isInteger(n)||n<0||n>3)return;const values=new Set(state.progress[id]||[]);if(el.checked)values.add(n);else values.delete(n);state.progress[id]=[...values];persist();const status=document.querySelector('#mission-progress');if(status)status.textContent=values.size+' of 4 checkpoints complete';});

document.addEventListener('submit',event=>{const form=event.target;if(!['power-planner','prompt-search'].includes(form.id))return;event.preventDefault();const fd=new FormData(form),params=new URLSearchParams();if(form.id==='prompt-search'&&new URL(location.href).searchParams.get('saved')==='true')params.set('saved','true');for(const [key,value]of fd){const v=String(value).trim();if(v&&v!=='All')params.set(key,v)}navigate((form.id==='power-planner'?'/planner':'/prompts')+(params.size?'?'+params.toString():''));});

document.addEventListener('input',event=>{const form=event.target.closest('#prompt-workshop');if(!form)return;const id=form.dataset.promptId,m=promptTemplates.find(x=>x.id===id);if(!m)return;const values=Object.fromEntries(new FormData(form));state.promptDrafts[id]=values;document.querySelector('#prompt-preview').textContent=buildPrompt(m,values);document.querySelector('#prompt-readiness').textContent=promptFields(m).filter((x,i)=>!values['field-'+i]?.trim()).length+' template fields still use placeholders.';});
document.addEventListener('submit',event=>{if(event.target.id==='prompt-workshop')event.preventDefault();});

function downloadText(contents,filename){const blob=new Blob([contents],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function collectLab(form){const w=labWorkflows.find(x=>x.id===form.dataset.workflow);if(!w)return;const fd=new FormData(form),plan={goal:String(fd.get('goal')||''),modes:{},notes:{}};w.steps.forEach((s,i)=>{plan.modes[i]=String(fd.get('mode-'+i)||s.mode);plan.notes[i]=String(fd.get('notes-'+i)||'')});state.labDrafts[w.id]=cleanLabPlans({[w.id]:plan})[w.id];return w;}
function updateLab(form){const w=collectLab(form);if(!w)return;w.steps.forEach((s,i)=>{const mode=state.labDrafts[w.id].modes[i]||s.mode,el=document.querySelector('#lab-rail-mode-'+i);if(el){el.textContent=workModes[mode];el.className='mode-badge mode-'+mode}});document.querySelector('#lab-save-status').textContent='Changes are ready to save. Save keeps your notes in this browser only.';}
document.addEventListener('input',event=>{const form=event.target.closest('form');if(form?.id==='lab-plan')updateLab(form);if(form?.id==='time-calculator'){state.labCalculator=Object.fromEntries(new FormData(form));document.querySelector('#time-result').innerHTML=timeResult(state.labCalculator);}});
document.addEventListener('change',event=>{const t=event.target;if(t.matches('[data-lab-workflow]'))navigate('/workflow-lab?workflow='+encodeURIComponent(t.value));else if(t.closest('#lab-plan'))updateLab(t.closest('form'));});
document.addEventListener('submit',event=>{if(['lab-plan','time-calculator'].includes(event.target.id))event.preventDefault();});
document.addEventListener('click',async event=>{const t=event.target.closest('button');if(!t)return;
 const id=t.dataset.saveLab||t.dataset.exportLab||t.dataset.copyLab||t.dataset.resetLab,w=labWorkflows.find(x=>x.id===id);
 if(w){const form=document.querySelector('#lab-plan');if(form)collectLab(form);const plan=state.labDrafts[id]||state.labPlans[id]||{};
  if(t.dataset.saveLab){state.labPlans[id]=cleanLabPlans({[id]:plan})[id];try{localStorage.setItem(storageKey,JSON.stringify({saved:state.saved,compare:state.compare,progress:state.progress,promptSaved:state.promptSaved,labPlans:state.labPlans,powerPath:state.powerPath}));document.querySelector('#lab-save-status').textContent='Saved in this browser. Download a copy to keep or share.';toast('Your workflow plan is saved.');}catch{document.querySelector('#lab-save-status').textContent='Browser storage is unavailable. Download your plan to keep a copy.';}}
  if(t.dataset.exportLab)downloadText(workflowMarkdown(w,plan,items),'superpowers-'+id+'-workflow.md');
  if(t.dataset.copyLab){try{await navigator.clipboard.writeText(workflowMarkdown(w,plan,items));toast('Workflow plan copied, including your notes.');}catch{toast('Copy is unavailable. Download the plan instead.');}}
  if(t.dataset.resetLab){delete state.labPlans[id];delete state.labDrafts[id];persist();render();toast('This workflow is reset to its starter plan.');}
 }
 if(t.dataset.copyLabStep){const [id,index]=t.dataset.copyLabStep.split(':'),step=labWorkflows.find(x=>x.id===id)?.steps[Number(index)];if(step){try{await navigator.clipboard.writeText(step.prompt);toast('Step prompt copied. Add your context before using it.');}catch{toast('Select the prompt text to copy it.');}}}
 if('timeExample' in t.dataset){state.labCalculator={before:'60',assisted:'20',review:'15',runs:'4',setup:'120'};render();toast('Hypothetical example loaded. Replace it with your own observations.');}
 if('timeClear' in t.dataset){state.labCalculator={};render();}
});

function collectTrial(form){const fd=new FormData(form);return cleanTrial({task:fd.get('task'),criteria:fd.get('criteria'),sample:fd.get('sample'),baseline:fd.get('baseline'),decision:fd.get('decision'),candidates:Array.from({length:3},(_,i)=>({toolId:fd.get('tool-'+i),verdict:fd.get('verdict-'+i),work:fd.get('work-'+i),review:fd.get('review-'+i),evidence:fd.get('evidence-'+i)}))});}
function updateTrialResults(){document.querySelector('#trial-results').innerHTML=trialSummary(state.trial,items);const disabled=trialIssues(state.trial,items).length>0;for(const b of document.querySelectorAll('[data-trial-download],[data-trial-copy]'))b.disabled=disabled;for(let i=0;i<3;i++)document.querySelector('#trial-tool-context-'+i).innerHTML=trialToolContext(state.trial.candidates[i],items);document.querySelector('#trial-save-status').textContent='Unsaved changes. Save this trial to keep it after reloading.';}
document.addEventListener('input',event=>{const form=event.target.closest('#tool-trial');if(!form||event.target.tagName==='SELECT')return;state.trial=collectTrial(form);updateTrialResults();});
document.addEventListener('change',event=>{const form=event.target.closest('#tool-trial');if(!form)return;const next=collectTrial(form),name=event.target.name;
 if(/^tool-[0-2]$/.test(name)){const i=Number(name.slice(-1));if(state.trial.candidates[i].toolId!==next.candidates[i].toolId){next.candidates[i]=cleanTrial({candidates:[{toolId:next.candidates[i].toolId}]}).candidates[0];state.trial=next;render();document.getElementById('trial-'+name)?.focus();updateTrialResults();toast('Tool changed. Its previous observations were cleared from this draft.');return;}}
 state.trial=next;updateTrialResults();
});
document.addEventListener('submit',event=>{if(event.target.id==='tool-trial')event.preventDefault();});
document.addEventListener('click',async event=>{const t=event.target.closest('button');if(!t)return;
 if('reportingChallenge' in t.dataset){state.trial=reportingTrial();navigate('/tool-trial');toast('Reporting challenge loaded. Choose your tools; saved trials are unchanged.');return;}
 if('trialCompare' in t.dataset){state.trial=trialFromTools(state.compare,items);navigate('/tool-trial');toast('A new trial draft is ready. Any previously saved trial stays unchanged until you save.');return;}
 if(!Object.keys(t.dataset).some(k=>k.startsWith('trial')))return;
 const form=document.querySelector('#tool-trial');if(!form)return;state.trial=collectTrial(form);
 if('trialSave' in t.dataset){try{localStorage.setItem(trialStorageKey,JSON.stringify(state.trial));document.querySelector('#trial-save-status').textContent='Saved in this browser. Download your report to keep or share a copy.';toast('Your trial is saved in this browser.');}catch{document.querySelector('#trial-save-status').textContent='Browser storage is unavailable. Download your report to keep a copy.';}return;}
 if('trialBlank' in t.dataset){state.trial=cleanTrial();render();document.querySelector('#trial-save-status').textContent='Blank draft. The previously saved trial has not been changed.';return;}
 if('trialClear' in t.dataset){if(!window.confirm('Remove the saved trial and this draft from this browser? Download a copy first if you need it.'))return;try{localStorage.removeItem(trialStorageKey);state.trial=cleanTrial();render();document.querySelector('#trial-save-status').textContent='The saved trial and draft were removed from this browser.';}catch{toast('Browser storage could not be changed.');}return;}
 if('trialDownload' in t.dataset||'trialCopy' in t.dataset){const issues=trialIssues(state.trial,items);if(issues.length){toast(issues.join(' '));return;}const report=trialMarkdown(state.trial,items);if('trialDownload' in t.dataset)downloadText(report,'my-superpowers-tool-trial.md');else try{await navigator.clipboard.writeText(report);toast('Report copied, including your notes.');}catch{toast('Copy is unavailable. Download your report instead.');}}
});
window.addEventListener('storage',event=>{if(event.key===trialStorageKey){toast('The saved trial changed in another tab. Reload to load it; this draft has been kept.');}});



async function refreshServices(){const target=document.querySelector('#service-results');if(!target)return;const request=++servicesRequest;try{const response=await fetch('/api/services');if(!response.ok)throw new Error();const rows=await response.json();if(request!==servicesRequest||!target.isConnected)return;const params=new URL(location.href).searchParams;target.innerHTML=serviceResults(rows,params.get('category')||'All',params.get('query')||'');}catch{if(target.isConnected)target.insertAdjacentHTML('beforeend','<p class="notice">Community submissions are temporarily unavailable.</p>');}}
document.addEventListener('submit',async event=>{
 const form=event.target;
 if(form.id==='service-search'){event.preventDefault();const params=new URLSearchParams(new FormData(form));navigate('/services?'+params);return;}
 if(form.id!=='listing-form')return;event.preventDefault();if(form.dataset.sending==='true')return;
 const data=Object.fromEntries(new FormData(form));data.consent=data.consent==='on';const status=form.querySelector('#submission-status'),button=form.querySelector('button[type="submit"]');
 const {errors}=validateSubmission(data);if(errors.length){status.textContent=errors.join(' ');status.focus();return;}
 form.dataset.requestId ||= crypto.randomUUID();data.request_id=form.dataset.requestId;form.dataset.sending='true';button.disabled=true;status.textContent='Sending your submission…';
 try{const response=await fetch('/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(30000)});const result=await response.json();if(!response.ok)throw new Error(result.error||'Submission could not be confirmed. Please retry.');status.innerHTML='<h2>Received. Your superpower is in the review queue.</h2><p>This is not a published listing yet. Your contact email stays private, and you have not been subscribed to marketing emails.</p><p>Save this receipt reference: <strong>'+e(result.reference)+'</strong></p><p>'+(result.email_sent?'A receipt was emailed.':'Email delivery is pending; keep this reference.')+' <a href="/maker">Track it in Maker Desk</a>.</p><p><a href="/submit">Submit another tool</a> · <a href="/advertise?offer=listing-help#request">Get support</a> · <a href="/services">Explore services</a></p><p>Review stays free. <a href="/advertise#launch-options">See optional copy and demo services</a>. Paid placement requires an approved listing.</p>'+(data.kind==='tool'?studioReceipt():'');form.querySelectorAll('input,select,textarea').forEach(x=>x.disabled=true);button.textContent='Submitted for review ✓';status.focus();}
 catch(error){status.textContent=error.name==='TimeoutError'?'Receipt could not be confirmed. Your entries are still here; retrying will use the same reference.':error.message;button.disabled=false;form.dataset.sending='false';status.focus();}
});

// Connected discovery and learning flow; all personalization stays browser-local.
document.addEventListener('submit',event=>{
 if(event.target.id==='power-quiz'){event.preventDefault();const profile=cleanProfile(Object.fromEntries(new FormData(event.target)));if(!recommend(profile,items))return;state.powerPath.profile=profile;const stored=persist();render();document.querySelector('#power-result')?.focus();document.querySelector('#power-result')?.scrollIntoView({block:'start'});if(!stored)toast('Your match is ready, but browser storage is unavailable. Download your kit to keep it.');}
 if(event.target.id==='mission-role'){event.preventDefault();navigate('/missions?role='+encodeURIComponent(new FormData(event.target).get('role')));}
});
document.addEventListener('change',event=>{const t=event.target;if(!t.matches('[data-first-win]'))return;const n=Number(t.dataset.firstWin);if(!Number.isInteger(n)||n<0||n>6)return;const values=new Set(state.powerPath.days);t.checked?values.add(n):values.delete(n);state.powerPath.days=[...values];persist();document.querySelector('#first-win-progress').textContent=values.size+' of 7 days complete';document.querySelector('.power-progress progress').value=values.size;});
document.addEventListener('click',event=>{const t=event.target.closest('button');if(!t)return;
 if(t.dataset.adoptKit){const r=recommend(state.powerPath.profile,items);if(!r||r.path.id!==t.dataset.adoptKit)return;state.saved=[...new Set([...state.saved,...r.tools.map(t=>t.id)])];state.promptSaved=[...new Set([...state.promptSaved,r.path.prompt])];state.powerPath.savedPaths=[...new Set([...state.powerPath.savedPaths,...[r.path.journey,r.path.kit].filter(saveablePath)])];const ok=persist();navigate('/my-kit');toast(ok?'Your starter kit is saved in this browser.':'Your kit is ready here. Download it because browser storage is unavailable.');}
 if(t.dataset.savePath&&saveablePath(t.dataset.savePath)){const p=t.dataset.savePath,was=state.powerPath.savedPaths.includes(p);state.powerPath.savedPaths=was?state.powerPath.savedPaths.filter(x=>x!==p):[...state.powerPath.savedPaths,p];const ok=persist();if(location.pathname==='/my-kit')render();else{t.textContent=was?'Save this resource to My kit ♡':'Saved to My kit ♥';t.setAttribute('aria-pressed',String(!was));}if(ok)toast(was?'Resource removed from My kit.':'Resource saved to My kit.');}
 if(t.dataset.kitRemoveTool){save(t.dataset.kitRemoveTool);}
 if(t.dataset.kitRemovePrompt){state.promptSaved=state.promptSaved.filter(x=>x!==t.dataset.kitRemovePrompt);persist();render();}
 if('kitDownload' in t.dataset)downloadText(kitMarkdown(items,state),'my-superpower-kit.md');
 if('winSave' in t.dataset){state.powerPath.notes=document.querySelector('#first-win-notes').value.slice(0,6000);document.querySelector('#win-status').textContent=persist()?'Notes saved in this browser.':'Could not save. Download your challenge record to keep it.';}
 if('winDownload' in t.dataset)downloadText(challengeMarkdown({...state.powerPath,notes:document.querySelector('#first-win-notes').value}),'my-seven-day-challenge.md');
 if('winReset' in t.dataset){if(!window.confirm('Clear your seven-day progress and notes from this browser? Download a copy first if you need it.'))return;state.powerPath.days=[];state.powerPath.notes='';persist();render();}
 if(t.dataset.comparisonTrial){const c=comparisons.find(c=>c.id===t.dataset.comparisonTrial);if(!c)return;const practice=playbooks.find(p=>p.id===demoForComparison[c.id]);state.trial=cleanTrial({...trialFromTools(c.ids,items),task:c.task,criteria:c.criteria,sample:c.sample||(practice?practice.sample:'')});navigate('/tool-trial');toast('Comparison trial loaded. Add the same input for both tools.');}
 if('printWorksheet' in t.dataset){document.querySelectorAll('.power-sheet-field').forEach(s=>{s.querySelector('.power-print-answer').textContent=s.querySelector('textarea').value;});window.print();}
});

function refreshCatalogView(){if(/^\/(founder-launch-studio|work-sample-builder|finder|first-win|worksheets|journeys|kits|opportunity-finder|field-guide|prompts|workflow-lab|time-savings|resources|how-to|submit|services)(\/|$)/.test(location.pathname)){sync();return}const draft=captureInputs(main);render();restoreInputs(main,draft);}
try{let response=await fetch('/api/catalog');let databaseCatalog=response.ok;if(!databaseCatalog)response=await fetch('/imported.json');if(!response.ok)throw new Error('Catalog unavailable');const imported=await response.json();items=databaseCatalog?imported:[...curated,...imported];items.forEach(t=>known.add(t.id));readState(true);refreshCatalogView()}catch(error){readState();refreshCatalogView();toast('The full catalog could not load. Featured tools are still available. Please refresh to retry.')}

async function refreshSearch(){
 const request=++searchRequest;
 if(location.pathname!=='/directory'){previousSearch=undefined;return}
 const locationKey=location.href;
 const active=()=>request===searchRequest&&location.href===locationKey;
 try{
   const result=await directoryResults(location.search,state.limit,previousSearch,active);
   if(!result||!active())return;
   previousSearch=result;
   const draft=captureInputs(main);
   state.searchRows=result.items;state.searchTotal=result.total;
   main.innerHTML=renderRoute(location.href,items,state);
   sync();restoreInputs(main,draft);refreshPromotions();
 }catch{
   if(active()){
     previousSearch=undefined;
     const count=document.querySelector('#result-count');
     if(count)count.textContent+=' · Offline catalog search';
   }
 }
}


document.addEventListener('input',event=>{const field=event.target.closest('.power-sheet-field');if(field)field.querySelector('.power-print-answer').textContent=field.querySelector('textarea').value;});

refreshBusiness();refreshDiscovery();refreshUsefulWork();
