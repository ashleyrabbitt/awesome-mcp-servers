-- Run only in a disposable test database.
begin;
insert into public.superpowers_config values('site_key_hash','"testkey"');
insert into public.superpowers_sessions values('basic','maker@example.invalid',now()+interval '1 hour'),('expired','admin@example.invalid',now()-interval '1 hour'),('admin','admin@example.invalid',now()+interval '1 hour');
insert into public.superpowers_admins values('admin@example.invalid');
insert into public.superpowers_tools(id,data,published) select 'demo-'||i,jsonb_build_object('id','demo-'||i),true from generate_series(1,6) i;
insert into public.superpowers_orders(id,email,name,offer,details,tool_id,amount,status,scope,checkout_session)
 select gen_random_uuid(),'maker@example.invalid','Maker','launch-campaign',case when i=5 then 'Unrelated campaign' when i=2 then '[Monthly ad campaign quote] A campaign.' else '[30-day spotlight quote] A campaign.' end,'demo-'||i,34000,'paid','One approved campaign for a full month','session-'||i from generate_series(1,6) i;
insert into public.superpowers_payments(event_id,session_id,order_id,payment_intent,amount,email,outcome)
 select 'event-'||tool_id,checkout_session,id,'intent-'||tool_id,amount,email,'paid' from public.superpowers_orders where tool_id<>'demo-6';
set local role service_role;
do $$
declare
  payload jsonb;
  res jsonb;
  tid text;
begin
  assert public.superpowers_sponsor_api('wrong',null,'sponsors','{}')->>'status'='401';
  assert public.superpowers_sponsor_api('testkey','basic','sponsor-desk','{}')->>'status'='403';
  assert jsonb_array_length(public.superpowers_sponsor_api('testkey','admin','sponsor-desk','{}')->'orders')=4;
  for i in 1..6 loop
    tid:='demo-'||i;
    select jsonb_build_object('id',id,'tool_id',tool_id,'starts_at',now()+interval '1 day','confirmed',true)
      into payload from public.superpowers_orders where tool_id=tid;
    assert public.superpowers_sponsor_api('testkey','expired','schedule',payload)->>'status'='403';
    assert public.superpowers_sponsor_api('testkey','basic','schedule',payload)->>'status'='403';
    assert public.superpowers_sponsor_api('testkey','admin','schedule',payload||'{"confirmed":false}')->>'status'='400';
    res:=public.superpowers_sponsor_api('testkey','admin','schedule',payload);
    if i<=3 then
      assert res->>'ok'='true',res::text;
      assert (res->>'ends_at')::timestamptz-(res->>'starts_at')::timestamptz=interval '720 hours';
    else
      assert res->>'status'='409',res::text;
    end if;
    assert public.superpowers_sponsor_api('testkey','admin','schedule',payload)->>'status'='409';
  end loop;
  assert public.superpowers_sponsor_api('testkey',null,'sponsors','{}')->'placements'='[]';
end $$;
reset role;
update public.superpowers_launch_sponsors set starts_at=now()-interval '1 hour',ends_at=now()+interval '719 hours';
set local role service_role;
do $$
declare
  res jsonb;
  state text;
begin
  res:=public.superpowers_sponsor_api('testkey',null,'sponsors','{}');
  assert jsonb_array_length(res->'placements')=3 and res::text not like '%@%' and res::text not like '%order%';
  foreach state in array array['pending','approved','refunded','cancelled','disputed','payment_review'] loop
    update public.superpowers_orders set status=case when state='pending' then 'requested' else state end where tool_id='demo-1';
    assert jsonb_array_length(public.superpowers_sponsor_api('testkey',null,'sponsors','{}')->'placements')=2;
  end loop;
  insert into public.superpowers_reversals(payment_intent,disputed) values('intent-demo-2',true);
  update public.superpowers_tools set published=false where id='demo-3';
  assert public.superpowers_sponsor_api('testkey',null,'sponsors','{}')->'placements'='[]';
end $$;
rollback;
