import {escapeHTML as escape} from './catalog.mjs';
import {affiliateFor} from './tool-links.mjs';

const studio='/founder-launch-studio';
const external='target="_blank" rel="noopener noreferrer"';


export const demoFields=[
 ['tool','Tool name','Quote Follow-up Desk',70],
 ['who','Who is it for?','a contractor',85],
 ['question','What question keeps coming up?','Which estimate needs a follow-up today?',160,2],
 ['start','What do you start with?','three open estimates and a notebook full of reminders',120,2],
 ['steps','What will you do on screen?','I open the quote queue, pick the kitchen project and check the last conversation. The customer wanted time to compare bids. I set a reminder for Friday.',265,4],
 ['result','What changed?','Now I can see exactly who needs a call, what we discussed and when to follow up.',170,2],
 ['next','What should the viewer try?','Open the sample queue and plan your first follow-up.',125,2]
];
export const cues=[
 ['Question',0,7,'Start with the customer’s question over the finished result.'],
 ['Before',7,16,'Show the starting point. Hide customer names and notifications.'],
 ['Action',16,39,'Show one action. Pause between clicks so viewers can follow.'],
 ['Result',39,52,'Hold on the change and point out what the viewer can verify.'],
 ['Next step',52,60,'Leave one button or URL visible on screen.']
];
export const demoSample=Object.fromEntries(demoFields.map(([key,,sample])=>[key,sample]));
const end=s=>/[.?!…]$/.test(s)?s:s+'.';
export function demoDraft(values){
 const clean=Object.fromEntries(demoFields.map(([k,,,max])=>[k,String(values[k]||'').slice(0,max).trim().replace(/\s+/g,' ')]));
 const {tool,who,question,start,steps,result,next}=clean;
 const name=tool||'[tool name]';
 const lines=[
   end(question||'[customer question]'),
   'Imagine you’re '+(who||'[customer]')+' starting with '+end(start||'[starting point]'),
   'Here’s how it works in '+name+'. '+end(steps||'[one action]'),
   end(result||'[visible change]'),
   end(next||'[one next step]')
 ];
 const missing=Object.values(clean).filter(v=>!v).length;
 const words=lines.join(' ').split(/\s+/).length;
 const long=lines.flatMap((line,i)=>line.split(/\s+/).length>(cues[i][2]-cues[i][1])*2.5?[cues[i][0].toLowerCase()]:[]);
 const hint=missing?'Complete '+missing+' more '+(missing===1?'field':'fields')+' to finish your script.':words+' words · '+(long.length?'Try shortening the following sections — '+long.join(', ')+'.':'Rehearse aloud and leave room to show the result.');
 const email=`Subject — ${question||'[customer question]'}

Hi [first name],

If you’re ${who||'[customer]'} working with ${(start||'[starting point]').replace(/\.$/,'')}, this quick demo is for you.

In one minute, I’ll show you how I use ${name}. ${lines[3]}

Watch the demo → [your link]

${lines[4]}

[Your name]`;
 const script=name+'\n\n'+lines.map((line,i)=>{
   const [title,a,b,shot]=cues[i];
   return a+'–'+b+' seconds · '+title+'\n'+line+'\nOn screen — '+shot;
 }).join('\n\n');
 return {name,lines,hint,email,script,missing};
}

function recordingGuide(placement){
 const partner=affiliateFor('descript');
 return `<details class="fls-record" ${partner?'data-placement="'+placement+'"':''}>
   <summary>How to record a clean demo with captions</summary>
   <ol><li>Open a sample account and turn off notifications. Record only the product window.</li>
   <li>Read your five cues while you show one real change. Rewatch the clip with sound off.</li>
   <li>Correct captions, hide personal details and test your final link on a phone. Your usual screen recorder and caption editor are enough.</li></ol>
   ${partner?`<p>If you prefer editing a video through its transcript, try Descript with a short sample recording first. ${escape(partner.disclosure)}</p>
   <a href="${escape(partner.url)}" data-partner-link target="_blank" rel="sponsored nofollow noreferrer noopener">Explore Descript · Affiliate link ↗</a>`:''}
 </details>`;
}

export function demoFieldHelp(){
 return `<div class="fls-demo-tip"><a href="${studio}" ${external} data-studio-link="demo_field">Need a demo? Build a free 60-second script ↗</a>
 <small>Opens in a separate tab. Your submission stays here.</small>${recordingGuide('submit_demo')}</div>`;
}
export function studioReceipt(){
 return `<aside class="fls-receipt"><h3>Your tool is ready. Is your marketing?</h3>
 <p>Turn your product into a 60-second demo and a launch email. Bring one customer question and a sample account.</p>
 <a class="button" href="${studio}" ${external} data-studio-link="receipt">Build my free demo script ↗</a>
 <p>Optional. Your listing review runs separately. For marketing updates, <a href="/newsletter" ${external} data-studio-link="newsletter_receipt">join Power Notes separately</a>.</p></aside>`;
}
function kit(slug,name,price,copy){
 const id=slug.split('-')[1];
 return `<article id="${id}"><b>$${price} · One-time download</b><h3>${name}</h3><p>${copy}</p>
 <span data-founder-kit="${slug}">Checking availability…</span><noscript>Enable JavaScript to check availability.</noscript></article>`;
}
function control([id,label,sample,max,rows]){
 const attrs=`id="fls-${id}" maxlength="${max}" placeholder="${escape(sample)}"`;
 return `<label>${label}${rows?`<textarea ${attrs} rows="${rows}">${escape(sample)}</textarea>`:`<input ${attrs} value="${escape(sample)}">`}</label>`;
}
export function founderStudio(){
 const example=demoDraft(demoSample);
 return `<div id="founder-studio" class="wrap">
   <div class="fls-head">
    <div><a href="/launch-lab">Launch Lab</a> / Founder Launch Studio
      <h1>Show what your tool does in 60 seconds.</h1>
      <p>Write a script, rehearse it here and download your shot list. Free to use. No signup or recording required.</p></div>
    <svg class="reel" viewBox="0 0 168 160" aria-hidden="true"><circle cx="82" cy="81" r="70" fill="#dcf571" stroke="#162523" stroke-width="2"/><circle cx="82" cy="81" r="60" stroke="#162523" fill="none" stroke-width="7" stroke-dasharray="1.6 4.683"/><path d="M82 28V19M82 134v9M29 81h-9M135 81h9" stroke="#162523" stroke-width="3"/><circle cx="82" cy="81" r="43" fill="#144e40"/><path d="M73 61l28 20-28 20z" fill="#fffef8"/><circle cx="128" cy="32" r="13" fill="#db6245" stroke="#162523" stroke-width="2"/></svg>
   </div>
   <noscript>The sample script is available below. Enable JavaScript to customize, rehearse and download it.</noscript>
   <div class="fls-grid">
    <section class="fls-controls"><div class="fls-row"><h2>Your example</h2>
      <div><button id="fls-clear" type="button">Clear</button> <button id="fls-example" type="button">Load sample</button></div></div>
     <div id="fls-fields">${demoFields.map(control).join('')}</div>
     <p class="fls-fine">Use fictional data. Edits stay on this page. Download your draft before leaving.</p>
     <a class="fls-next" href="#fls-script">See my timed script ↓</a>
    </section>
    <div><section id="fls-script" aria-label="Timed demo script">
     <div class="fls-top fls-row"><h2 id="fls-title">${escape(example.name)}</h2><span id="fls-clock">00:00 / 01:00</span></div>
     <progress max="60" value="0" aria-label="Rehearsal progress"></progress>
     ${cues.map(([label,a,b,shot],i)=>`<div class="fls-cue"><div><b>${label}</b><small>${a}–${b} sec</small></div><div><p>${escape(example.lines[i])}</p><small>${shot}</small></div></div>`).join('')}
     <div class="fls-actions"><button id="fls-play">▶ Rehearse</button><button id="fls-reset">Reset</button><button id="fls-save">Download script</button><button id="fls-print">Print</button></div>
     <div id="fls-status" class="fls-fine" role="status">${example.hint}</div>
    </section>
    ${recordingGuide('studio_recording')}
    <details id="fls-email"><summary>Preview your launch email</summary>
     <p>Replace the brackets and check every claim before sharing.</p>
     <div id="fls-draft">${escape(example.email)}</div><button id="fls-download-email">Download email</button>
    </details></div>
   </div>
   <section class="fls-shop">
    <h2>Ready to share your demo?</h2>
    <p>Choose a self-guided workbook or have Ashley write the launch materials with you. All prices in USD.</p>
    <div class="fls-offers">
     ${kit('founder-templates','Founder Launch Templates',29,'Use 21 editable entries to plan your demo, check your recording, write a listing and launch email, and draft three kinds of social posts.')}
     ${kit('founder-toolkit','Founder Launch Toolkit',97,'Add a 14-day plan, customer interview guide, positioning, follow-up emails and measurement examples. Includes the $29 templates.')}
     <article><b>$497 · Personal service</b><h3>Founder Launch Kit</h3>
     <p>Get a positioning review, directory copy, demo outline, launch email, three social posts and one revision. We agree on scope and timing before payment.</p>
     <a class="button" href="/advertise?offer=launch-kit#request" ${external} data-studio-link="launch_kit">Ask about the $497 kit ↗</a></article>
    </div>
    <h3>Listing and implementation options</h3>
    <p><a href="/submit" ${external} data-studio-link="free_listing">Submit your tool for free</a>. Purchases have no bearing on review. Once approved, you can <a href="/advertise?offer=featured#request" data-studio-link="featured" ${external}>request a labeled sponsored spot for $49 for seven days</a>.</p>
    <p>Ask Waymaker for a quote on <a href="https://agency.waymaker.cx/digital-product-launch#founder-implementation" ${external} data-studio-link="implementation">positioning and implementation from $2,500</a> or <a href="https://agency.waymaker.cx/digital-product-launch#founder-support" ${external} data-studio-link="support">ongoing growth support from $1,500 per month</a>.</p>
    <p>Still building? <a href="/learn/lovable" ${external}>Try a free Lovable lesson</a>. Selling a download or course? <a href="https://aisidehustle.cc/digital-products" ${external} data-studio-link="course">Explore the separate $97 Digital Product Launch Lab</a>.</p>
    <p>Want practical AI tips? <a href="/newsletter" ${external} data-studio-link="newsletter_studio">Opt in to Power Notes separately</a>.</p>
   </section>
 </div>`;
}
