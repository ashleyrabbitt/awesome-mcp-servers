import test from 'node:test';
import assert from 'node:assert/strict';
import {curated} from '../public/catalog.mjs';
import {playbooks} from '../public/useful-work.mjs';
import {taskDecisions} from '../public/task-paths.mjs';
import {renderRoute} from '../public/views.mjs';
import {starterChoice,readStarter,starterView} from '../public/starter-plan.mjs';

test('15 task priorities lead to the corresponding tool, check, printable and optional inquiry',()=>{
  for(const p of playbooks){
    const task=taskDecisions.find(t=>t.id===p.id);
    for(const [id] of task.candidates){
      const params={task:p.task,need:id,level:'comfortable',budget:'free'};
      const choice=starterChoice(params);
      assert.equal(choice.tool.id,id);
      assert.equal(readStarter(choice.query).tool.id,id);
      const html=renderRoute('/start?'+choice.query,curated);
      for(const fragment of ['Check for a free option', 'Test the sample','/tools/'+id,'/playbooks/'+p.id,'/downloads/'+p.id+'.md','offer=working-session&amp;workflow='+p.id+'#request']){
        assert.ok(html.includes(fragment),fragment);
      }
      assert.ok(!html.includes('undefined')&&!html.includes('buy.stripe.com'));
    }
  }
});
test('fixed choices only and no paid request by default',()=>{
  const params={task:'research',need:'otter-ai',level:'private',budget:'test@example.org'};
  assert.equal(starterChoice(params).tool.id,'notebooklm');
  assert.doesNotMatch(starterView(params),/test@example.org|PRIVATE NOTES/);
  const safe=starterChoice(params).query;
  for(const invalid of ['',null,{},'https://example.invalid','task=unknown',safe+'&email=private',safe+'&task=research'])assert.equal(readStarter(invalid),null);
  assert.doesNotMatch(starterView({}),/offer=working-session/);
  assert.match(renderRoute('/',curated),/Get a personal tool plan/);
});
