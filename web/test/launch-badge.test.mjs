import test from 'node:test';
import assert from 'node:assert/strict';
import {launchBadge,badgeHTML,checkBadge} from '../public/launch-badge.mjs';

const tool={id:'sample-one',name:'Tool & Co',url:'https://example.com'};
const canonical='https://aisuperpower.cc/tools/sample-one';
test('badge code is an optional first-party text link without trackers',()=>{
  const html=badgeHTML(tool.id);
  assert.ok(html.startsWith('<a href="'+canonical+'"'));
  assert.ok(html.endsWith('Listed on AI Superpower</a>'));
  assert.doesNotMatch(html,/<(?:script|img|iframe)|utm_|example\.com/);
  assert.match(launchBadge(tool),/optional link/);
});
test('local snippet check rejects changed links, injected HTML and unsupported identifiers',()=>{
  const snippet=badgeHTML(tool.id);
  assert.ok(checkBadge(tool.id,'\n'+snippet+' '));
  for(const input of ['',snippet+'<script>',snippet.replace(canonical,'https://example.com'),badgeHTML('other'),null]){
    assert.equal(checkBadge(tool.id,input),false);
  }
  for(const id of ['../admin','x?v=foo','x/extra','x" onclick="',null]){
    assert.equal(launchBadge({id}),'');
    assert.equal(checkBadge(id,''),false);
  }
});
test('sharing opens voluntary review links with encoded public details only',()=>{
  const html=launchBadge({...tool,name:'A & B </textarea><img src=x>'});
  const urls=[...html.matchAll(/href="(https:[^"]+)"/g)].map(([,u])=>new URL(u.replaceAll('&amp;','&')));
  assert.deepEqual(urls.map(x=>x.hostname),['x.com','www.linkedin.com','aisuperpower.cc']);
  for(const u of urls.slice(0,2))assert.equal(u.searchParams.get('url'),canonical);
  assert.match(urls[0].searchParams.get('text'),/A & B /);
  assert.doesNotMatch(html,/<script|<img|<form|example\.com/);
});
