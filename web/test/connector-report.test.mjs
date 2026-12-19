import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {serveEditorial} from '../editorial/server.mjs';
import {period,compare,installReport} from '../public/connector-report.mjs';
import {materialAccess} from '../material-access.mjs';

const file='/downloads/connector-report.csv';
const route='/guides/windsor-ai-and-data-connectors';
const worksheet=readFileSync(new URL('../editorial/connector-report.html',import.meta.url),'utf8');
const sample=readFileSync(new URL('../public'+file,import.meta.url),'utf8').trim().split(/\r?\n/);
const fields=[...worksheet.matchAll(/<input [^>]*?value="([^"]+)"/g)].map(m=>m[1]);

test('CSV, calculator and published totals agree on weighted CTR',()=>{
  assert.equal(sample[0],'period,date,impressions,clicks');
  assert.deepEqual(sample.slice(1).flatMap(line=>line.split(',').slice(2)),fields);
  const before=period(fields.slice(0,4)),after=period(fields.slice(4));
  assert.equal(before.rate,1);
  assert.equal(after.clicks,14);
  assert.equal(after.impressions,1000);
  assert.equal(after.rate,1.4);
  assert.equal(compare(before,after),'CTR rose by 0.4 percentage points.');
  assert.equal(compare(before,period([100,5,'1,900',9])),'CTR fell by 0.3 percentage points.');
  assert.equal(compare(after,after),'CTR stayed at 1.4%.');
});

test('Missing counts, zero denominators and invalid inputs cannot turn into a false result',()=>{
  const valid=period([100,5,900,9]);
  for(const entry of ['','-1','1.2','1e6','10,00','x','9999999999999999']){
    const bad=period([entry,5,900,9]);
    assert.deepEqual(bad.invalid,[0]);
    assert.match(compare(bad,valid),/highlighted/);
  }
  assert.match(compare(period([0,0,0,0]),valid),/at least one impression/);
  assert.deepEqual(period([100,5,0,3]).invalid,[2,3]);
  assert.equal(period([100,0,0,0]).rate,0);
});

test('Try, correct and reset the fictional shop data. Actions contain no numeric input.',()=>{
  const events=[], controls={}, totals=[{},{}], status={}, wrapper={hidden:true};
  const inputs=fields.map(value=>({value,defaultValue:value,setAttribute(k,v){this[k]=v;}}));
  const pairs=totals.map((label,i)=>({querySelectorAll:()=>inputs.slice(i*4,i*4+4),querySelector:()=>label}));
  const root={
    querySelectorAll:key=>key==='fieldset'?pairs:inputs,
    querySelector:key=>key==='.cr-reset'?{addEventListener:(_,cb)=>controls.reset=cb}:key==='.cr-interactive'?wrapper:status,
    addEventListener:(event,callback,options)=>controls[options?.once?'once':event]=callback
  };
  installReport(root,(...args)=>events.push(args));
  assert.equal(wrapper.hidden,false);
  assert.match(status.textContent,/rose by 0.4/);
  inputs[6].value='1900';
  controls.input(); controls.once();
  assert.match(status.textContent,/fell by 0.3/);
  inputs[6].value='';
  controls.input();
  assert.equal(inputs[6]['aria-invalid'],'true');
  controls.reset();
  assert.equal(inputs[6]['aria-invalid'],'false');
  assert.match(status.textContent,/rose by 0.4/);
  for(const reportAction of ['sample','starter','other']) controls.click({target:{closest:()=>({dataset:{reportAction}})}});
  assert.deepEqual(events,[['connector_calculator_use'],['connector_csv_click'],['connector_starter_click']]);
});

test('The canonical guide includes the comparison, sample, setup and search metadata',async()=>{
  let html='';
  const response={writeHead(code){assert.equal(code,200);},end(body){html=body;}};
  assert.equal(await serveEditorial({method:'GET',url:route},response),true);
  assert.ok(html.includes('rel="canonical" href="https://aisuperpower.cc'+route+'"'));
  assert.match(html,/<title>Windsor.ai vs Supermetrics for Google Search Console/);
  assert.match(html,/href="\/tools\/askgsc"/);
  assert.match(html,/href="https:\/\/agency.waymaker.cx\/agent-workflows\/starter\?utm_source=aisuperpower/);
  assert.match(html,/href="\/tool-tests\/marketing-data-connectors"/);
  assert.ok(html.includes('href="/free-material?file='+encodeURIComponent(file)+'"'));
  assert.equal((html.match(/id="connector-report"/g)||[]).length,1);
  assert.ok(html.includes('src="/connector-report.mjs"'));
  assert.ok(html.includes('href="/connector-report.css"'));
  assert.ok(html.includes('href="#connector-report"'));
  assert.ok(html.includes('2026-12-19'));
});

test('The sample uses the same material access path as other downloadable resources',async()=>{
  const site={id:'aisuperpower',files:new Set([file])};
  const check=async()=>{throw new Error('No access call expected')};
  const base='https://aisuperpower.cc', gate='/free-material?file='+encodeURIComponent(file);
  const r=await materialAccess(new Request(base+file),site,check);
  assert.equal(r.status,303);
  assert.equal(r.headers.get('location'),gate);
  const page=await materialAccess(new Request(base+gate),site,check);
  assert.equal(page.status,200);
  assert.match(await page.text(),/email address/i);
});
