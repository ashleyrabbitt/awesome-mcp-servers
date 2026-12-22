-- Run in a disposable database with the catalog and business schemas and launch migration.
begin;
insert into public.superpowers_config values('site_key_hash','"testkey"');
insert into public.superpowers_tools(id,data,published) values('example','{"id":"example"}',true),('private','{"id":"private"}',false);
insert into public.superpowers_sessions values('valid','tester@example.invalid',now()+interval '1 hour'),('expired','tester@example.invalid',now()-interval '1 hour'),('admin','admin@example.invalid',now()+interval '1 hour');
insert into public.superpowers_admins values('admin@example.invalid');
insert into public.superpowers_metrics values(current_date,'example','tool_click',4),(date_trunc('month',now())::date-1,'example','tool_click',3),(current_date,'private','tool_click',9),(current_date,'example','featured_click',4);
set local role service_role;
do $$
declare
  item jsonb:='{"tool_id":"example"}';
  ret jsonb;
  cid uuid;
begin
  assert public.superpowers_launch_api('badkey',null,'stats','{}')->>'status'='401';
  assert public.superpowers_launch_api('testkey',null,'detail','{"tool_id":"private"}')->>'status'='404';
  assert public.superpowers_launch_api('testkey','expired','vote',item)->>'status'='401';
  assert public.superpowers_launch_api('testkey','valid','queue','{}')->>'status'='403';
  assert public.superpowers_launch_api('testkey','valid','rate',item||'{"rating":0}')->>'status'='400';
  assert public.superpowers_launch_api('testkey','valid','vote',item||'{"voted":true}')->'stats'->>'votes'='1';
  assert public.superpowers_launch_api('testkey','valid','vote',item||'{"voted":true}')->'stats'->>'votes'='1';
  assert public.superpowers_launch_api('testkey','valid','rate',item||'{"rating":4}')->'stats'->>'ratings'='1';
  assert public.superpowers_launch_api('testkey','valid','rate',item||'{"rating":3}')->'stats'->>'ratings'='1';
  assert public.superpowers_launch_api('testkey','valid','comment',item||'{"body":"test@example.invalid"}')->>'status'='400';
  assert public.superpowers_launch_api('testkey','valid','comment',item||'{"body":"My setup was simple."}')->>'ok'='true';
  assert public.superpowers_launch_api('testkey',null,'detail',item)->'items'='[]'::jsonb;
  ret:=public.superpowers_launch_api('testkey','admin','queue','{"state":"pending"}');
  cid:=(ret->'items'->0->>'id')::uuid;
  assert public.superpowers_launch_api('testkey','admin','moderate',jsonb_build_object('id',cid,'state','published'))->>'ok'='true';
  ret:=public.superpowers_launch_api('testkey',null,'stats','{}');
  assert jsonb_array_length(ret->'items')=1;
  assert ret->'items'->0 @> '{"comments":1,"votes":1,"voted":false,"mine":null,"rating":3,"ratings":1,"clicks":7,"this_month":4,"last_month":3}';
  ret:=public.superpowers_launch_api('testkey',null,'detail',item);
  assert ret->'items'->0->>'body'='My setup was simple.' and ret::text not like '%@%' and ret::text not like '%actor%';
  assert public.superpowers_launch_api('testkey','admin','moderate',jsonb_build_object('id',cid,'state','hidden'))->>'ok'='true';
  assert public.superpowers_launch_api('testkey',null,'detail',item)->'items'='[]'::jsonb;
  assert public.superpowers_launch_api('testkey','valid','vote',item||'{"voted":false}')->'stats'->>'votes'='0';
end $$;
rollback;
