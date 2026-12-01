import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
test('analytics loads only on the custom production hosts with the correct measurement ID',async()=>{
 const code=await readFile(new URL('../public/analytics.js',import.meta.url),'utf8');
 for(const hostname of ['aisuperpower.cc','www.aisuperpower.cc','localhost','superpowers-complete-production.up.railway.app']){
  const scripts=[],listeners={},window={};const context={window,location:{hostname},document:{addEventListener:(name,handler)=>{listeners[name]=handler;},createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}}};vm.runInNewContext(code,context);
  if(hostname==='aisuperpower.cc'||hostname==='www.aisuperpower.cc'){
   assert.equal(scripts.length,1);assert.equal(scripts[0].src,'https://www.googletagmanager.com/gtag/js?id=G-R9X4RKWE12');
   assert.equal(window.dataLayer[1][0],'config');assert.equal(window.dataLayer[1][1],'G-R9X4RKWE12');assert.equal(window.dataLayer[1][2].allow_google_signals,false);
   listeners.click({target:{closest:()=>({dataset:{jobApply:'example-role'}})}});
   assert.equal(window.dataLayer[2][1],'job_employer_click');
   assert.equal(window.dataLayer[2][2].job_id,'example-role');
  }else assert.equal(scripts.length,0);
 }
});

test('submitted queries use a fixed vocabulary and result clicks contain an editorial ID',async()=>{
 const code=await readFile(new URL('../public/analytics.js',import.meta.url),'utf8');
 const window={},listeners={};
 const location={hostname:'aisuperpower.cc',origin:'https://aisuperpower.cc',pathname:'/search',search:'?query=private%40example.com'};
 const document={addEventListener:(name,fn)=>(listeners[name]??=[]).push(fn),createElement:()=>({}),head:{appendChild(){}}};
 vm.runInNewContext(code,{window,location,document,URL,URLSearchParams});
 for(const value of ['Shopify MCP','private@example.com']){
   listeners.submit[0]({target:{id:value==='Shopify MCP'?'task-search':'directory-search',querySelector:()=>({value})}});
 }
 const result={href:'https://aisuperpower.cc/guides/shopify-ai-mcp-practical-guide'};
 for(const fn of listeners.click)fn({target:{closest:selector=>selector==='main a[href]'?result:null}});
 const commands=window.dataLayer.filter(command=>command[0]==='event');
 assert.deepEqual(Array.from(commands,c=>c[2].search_term),['shopify mcp','other','other']);
 assert.equal(commands[2][2].content_id,'shopify-ai-mcp-practical-guide');
 assert.equal(JSON.stringify(window.dataLayer).includes('private'),false);
});
