import test from 'node:test';
import assert from 'node:assert/strict';
import {searchParameters,overlaySearchPage} from '../catalog-api.mjs';
import {directoryResults} from '../public/directory-pages.mjs';
import {directoryStudio} from '../public/directory-studio.mjs';

const active = () => true;
const tool = i => ({id:'tool-'+i,name:'Sample '+i,description:'A sample tool.',type:'AI apps',
  category:'Research',level:'Guided setup',roles:['Marketers'],status:'Documentation reviewed'});
const all = Array.from({length:1177},(_,i)=>tool(i+1));
const source = (rows, calls) => async path => {
  const u = new URL(path,'https://example.test');
  assert.equal(u.pathname,'/api/search');
  const args = searchParameters(u.searchParams);
  calls.push(args);
  const {page_offset:start,page_limit:len} = args;
  return {ok:true,json:async()=>({total:rows.length,items:rows.slice(start,start+len)})};
};

test('load more reaches all 1,177 tools across the 500-row boundary and stops',async()=>{
  const calls=[],fetcher=source(all,calls);
  let result;
  for(let limit=12;limit<=1188;limit+=12){
    result=await directoryResults('',limit,result,active,fetcher);
    assert.deepEqual(result.items.map(t=>t.id),all.slice(0,limit).map(t=>t.id));
  }
  assert.equal(calls.length,99);
  assert.equal(calls[42].page_offset,504);
  assert.ok(calls.every(c=>c.page_limit===12));
  const html=directoryStudio(all,{limit:1188,searchRows:result.items,searchTotal:result.total,
    saved:['tool-1177'],compare:['tool-1177']});
  assert.match(html,/href="\/tools\/tool-1177"/);
  assert.match(html,/data-save="tool-1177"[^>]+aria-pressed="true"/);
  assert.match(html,/data-compare="tool-1177" checked/);
  assert.doesNotMatch(html,/data-more/);
  assert.match(html,/id="business-promotions"/);
});

test('large jumps fetch bounded pages and preserve filters, sort and URL',async()=>{
  const calls=[],fetcher=source(all,calls);
  const search='?query=sales+plan&category=Research&role=Marketers&type=AI+apps&level=Guided+setup&pricing=Free&reviewed=true&sort=recent&utm_source=test';
  const result=await directoryResults(search,1020,null,active,fetcher);
  assert.equal(result.search,search);
  assert.equal(result.items.length,1020);
  assert.deepEqual(calls.map(c=>[c.page_offset,c.page_limit]),[[0,500],[500,500],[1000,20]]);
  for(const c of calls){
    assert.equal(c.q,'sales plan');
    assert.equal(c.pricing_filter,'Free');
    assert.equal(c.type_filter,'AI apps');
    assert.equal(c.category_filter,'Research');
    assert.equal(c.level_filter,'Guided setup');
    assert.equal(c.role_filter,'Marketers');
    assert.equal(c.reviewed_only,true);
    assert.equal(c.sort_by,'recent');
  }
  const reset=await directoryResults('?sort=az',12,result,active,fetcher);
  assert.equal(reset.items.length,12);
  assert.equal(calls.at(-1).sort_by,'az');
  assert.equal(calls.at(-1).page_offset,0);
  assert.match(directoryStudio(all,{limit:1020,searchRows:result.items,searchTotal:result.total}),/Showing 1020 of 1177/);
});

test('a new publication during pagination refreshes the prefix without duplicates',async()=>{
  const calls=[];
  const previous=await directoryResults('',12,null,active,source(all,calls));
  const changed=[tool(2000),...all];
  const next=await directoryResults('',24,previous,active,source(changed,calls));
  assert.deepEqual(next.items,changed.slice(0,24));
  assert.deepEqual(calls.map(c=>c.page_offset),[0,12,0]);
  assert.equal(previous.items.length,12);
});

test('stale and failed searches do not apply partial rows or spin forever',async()=>{
  const calls=[];
  const result=await directoryResults('',612,null,()=>calls.length===0,source(all,calls));
  assert.equal(result,null);
  assert.equal(calls.length,1);
  await assert.rejects(directoryResults('',612,null,active,async()=>({ok:false})),/unavailable/);
  await assert.rejects(directoryResults('',612,null,active,async()=>({ok:true,json:async()=>({items:[],total:8})})),/advance/);
  const empty=await directoryResults('?query=absent',12,null,active,source([],[]));
  assert.equal(empty.total,0);
  assert.deepEqual(empty.items,[]);
});

test('offset stays bounded and local fallback lets visitors continue past 500',()=>{
  for(const [raw,expected] of [['-17',0],['not-a-number',0],['999999',100000],['501',501]]){
    assert.equal(searchParameters(new URLSearchParams({offset:raw,limit:'900'})).page_offset,expected);
  }
  assert.equal(searchParameters(new URLSearchParams()).page_offset,0);
  const offline=directoryStudio(all,{limit:504});
  assert.match(offline,/Showing 504 of 1177/);
  assert.match(offline,/href="\/tools\/tool-504"/);
  assert.doesNotMatch(offline,/href="\/tools\/tool-505"/);
});

test('search keeps the database total and applies editorial overrides to the current page only', async()=>{
  const page = {items:[tool(505),tool(506)],total:1810};
  const result = overlaySearchPage(page, row => row.id === 'tool-505' ? {...row,availability:'discontinued'} : row);
  assert.equal(result.total,1810);
  assert.equal(result.items[0].availability,'discontinued');
  assert.deepEqual(result.items[1],tool(506));
  assert.deepEqual(page.items[0],tool(505));
  assert.deepEqual(overlaySearchPage({total:0,items:[]},x=>x),{total:0,items:[]});
  assert.throws(()=>overlaySearchPage([],x=>x),/Invalid catalog search response/);
});
