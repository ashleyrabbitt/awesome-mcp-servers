import {keepStudioDraft} from '../public/founder-client.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {demoDraft,demoSample,studioReceipt,cues} from '../public/founder-studio.mjs';
import {renderRoute} from '../public/views.mjs';
import {curated} from '../public/catalog.mjs';
import {pageSEO} from '../public/seo.mjs';
import {createServer} from '../server.mjs';
import {createOfferCheck} from '../founder-offers.mjs';
const route='/founder-launch-studio';
test('maker script, timed cues, launch email and downloadable shot list share one brief',()=>{
 const draft=demoDraft({...demoSample,tool:'Desk One',contact_email:'private@example.org'});
 assert.equal(draft.missing,0);
 for(const data of [draft.email,draft.script]){
   assert.match(data,/Desk One/);
   assert.doesNotMatch(data,/private@example/);
 }
 assert.equal(cues.reduce((total,[,a,b])=>total+b-a,0),60);
 assert.equal(demoDraft({}).missing,7);
 assert.equal(draft.lines.length,5);
});
test('optional tool demo preserves free submission and separate newsletter consent',()=>{
 const tool=renderRoute('/submit',curated);
 assert.match(tool,/data-placement="submit_demo"/);
 assert.match(tool,/data-studio-link="demo_field"/);
 assert.match(tool,/sponsored nofollow/);
 assert.doesNotMatch(tool,/data-studio-link="receipt"/);
 assert.match(studioReceipt(),/data-studio-link="receipt"/);
 assert.match(studioReceipt(),/newsletter/);
 assert.doesNotMatch(renderRoute('/submit?kind=service',curated),/data-placement="submit_demo"/);
 const html=renderRoute(route,curated);
 assert.equal((html.match(/<h1>/g)||[]).length,1);
 assert.match(html,/advertise\?offer=launch-kit#request/);
 assert.match(html,/advertise\?offer=featured#request/);
 assert.match(html,/data-founder-kit="founder-templates"/);
 assert.match(html,/data-founder-kit="founder-toolkit"/);
 assert.match(renderRoute('/launch-lab',curated),/founder-launch-studio/);
});
test('activation is cached and requires the exact product plus a checkout action',async()=>{
 let n=0,t=0;
 const available=createOfferCheck(async(url,options)=>{
    n++;
    assert.equal(options.credentials,'omit');
    assert.equal(options.redirect,'error');
    assert.match(url,/^https:\/\/waymaker\.cx\/growth-kits\/founder-(templates|toolkit)$/);
    return new Response(n>2?'Maintenance':'<input type="hidden" name="product" value="founder-templates">Continue to secure checkout',{headers:{'Content-Type':'text/html'}});
 },()=>t);
 assert.deepEqual(await Promise.all([available(),available()]),[['founder-templates'],['founder-templates']]);
 t=899999;await available();assert.equal(n,2);
 t=900000;assert.deepEqual(await available(),[]);assert.equal(n,4);
 assert.deepEqual(await createOfferCheck(async()=>{throw new Error('offline');})(),[]);
});
test('public routes have one canonical, clean sitemap entries and matching GET/HEAD lengths',async t=>{
 const app=createServer();await new Promise(r=>app.listen(0,'127.0.0.1',r));
 t.after(()=>new Promise(r=>app.close(r)));
 const base='http://127.0.0.1:'+app.address().port;
 const sitemap=await (await fetch(base+'/sitemap.xml')).text();
 for(const path of [route,'/learn/lovable','/launch-lab','/guides/after-hours-hvac-ai-receptionist-test']){
   const text=await readFile(new URL('../dist'+path+'/index.html',import.meta.url),'utf8');
   assert.equal(sitemap.split('<loc>https://aisuperpower.cc'+path+'</loc>').length,2);
   assert.equal((text.match(/rel="canonical"/g)||[]).length,1);
   assert.equal(pageSEO(path+'?utm_source=chatgpt.com',curated,text).noindex,false);
   const page=await fetch(base+path+'?utm_source=chatgpt.com');
   assert.equal(page.status,200);assert.equal(page.headers.get('x-robots-tag'),null);
   assert.match(text,/name="robots" content="index, follow/);
 }
 for(const path of ['/robots.txt','/sitemap.xml']){
   const get=await fetch(base+path),head=await fetch(base+path,{method:'HEAD'});
   assert.equal(get.status,200);assert.equal(head.status,200);
   assert.equal((await get.arrayBuffer()).byteLength,Number(head.headers.get('content-length')));
 }
 const alias=await new Promise((resolve,reject)=>http.get(base+'/launch-lab?utm_source=x',{headers:{host:'www.aisuperpower.cc'}},r=>{resolve(r);r.resume();}).on('error',reject));
 assert.equal(alias.statusCode,308);
 assert.equal(alias.headers.location,'https://aisuperpower.cc/launch-lab?utm_source=x');
 assert.match((await fetch(base+'/directory?utm_source=y&query=private')).headers.get('x-robots-tag'),/noindex/);
});

test('Studio anchors preserve an existing draft without suppressing navigation to or from other pages',()=>{
 const studio={querySelector:q=>q==='#founder-studio'},other={querySelector:()=>null};
 for(const hash of ['#fls-script','#templates','#toolkit','']){
   const url=new URL(route+hash,'https://aisuperpower.cc');
   assert.equal(keepStudioDraft(url.pathname,studio),true);
   assert.equal(keepStudioDraft(url.pathname,other),false);
 }
 assert.equal(keepStudioDraft('/advertise',studio),false);
});
