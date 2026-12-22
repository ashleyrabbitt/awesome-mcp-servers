-- Inventory for 30-day sponsor orders only. Payment, approval and refunds remain
-- in the existing business system. Nothing here changes an order's payment status.
create table public.superpowers_launch_sponsors (
  order_id uuid primary key references public.superpowers_orders(id),
  tool_id text not null references public.superpowers_tools(id),
  slot smallint not null check (slot between 1 and 3),
  starts_at timestamptz not null,
  ends_at timestamptz not null check(ends_at=starts_at+interval '720 hours'),
  created_at timestamptz not null default now()
);
create index superpowers_launch_sponsors_period on public.superpowers_launch_sponsors(ends_at,starts_at);
alter table public.superpowers_launch_sponsors enable row level security;
revoke all on public.superpowers_launch_sponsors from public,anon,authenticated;
grant select,insert on public.superpowers_launch_sponsors to service_role;

-- Recheck grants and settlement every time, including when a refund or dispute
-- arrives after scheduling. Unpublishing immediately suppresses an ad.
create view public.superpowers_eligible_sponsors with (security_invoker=true) as
select o.id as order_id,o.status,o.tool_id,
  case when o.details like '[30-day spotlight quote] %' then 'spotlight' else 'monthly-ad' end as kind
from public.superpowers_orders o
join public.superpowers_tools t on t.id=o.tool_id and t.published
where o.offer='launch-campaign' and o.status in ('paid','fulfilled') and o.amount>0
  and (o.details like '[30-day spotlight quote] %' or o.details like '[Monthly ad campaign quote] %')
  and length(trim(o.scope))>=20
  and exists(
    select 1 from public.superpowers_payments p
    where p.order_id=o.id and p.session_id=o.checkout_session and p.outcome='paid'
      and p.amount=o.amount and lower(p.email)=lower(o.email)
      and nullif(btrim(p.payment_intent),'') is not null
      and not exists(select 1 from public.superpowers_reversals r where r.payment_intent=p.payment_intent)
  );
revoke all on public.superpowers_eligible_sponsors from public,anon,authenticated;
grant select on public.superpowers_eligible_sponsors to service_role;

create function public.superpowers_sponsor_api(p_site text,p_session text,p_action text,p_data jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  chosen uuid;
  tid text;
  starts timestamptz;
  ends timestamptz;
  free_slot int;
  inventory jsonb;
begin
  if not exists(select 1 from public.superpowers_config where key='site_key_hash' and value=to_jsonb(p_site)) then
    return '{"status":401,"error":"Unauthorized"}';
  end if;
  if p_action='sponsors' then
    select coalesce(jsonb_agg(jsonb_build_object('tool_id',s.tool_id,'kind',q.kind,'starts_at',s.starts_at,'ends_at',s.ends_at) order by s.slot),'[]')
      into inventory from public.superpowers_launch_sponsors s
      join public.superpowers_eligible_sponsors q using(order_id,tool_id)
      where s.starts_at<=now() and now()<s.ends_at;
    return jsonb_build_object('placements',inventory);
  end if;
  if not exists(select 1 from public.superpowers_sessions x join public.superpowers_admins a on a.email=x.email
                 where x.token_hash=p_session and x.expires_at>now()) then
    return '{"status":403,"error":"Administrator access required."}';
  end if;
  if p_action='sponsor-desk' then
    select coalesce(jsonb_agg(jsonb_build_object('id',e.order_id,'tool_id',e.tool_id,'kind',e.kind,'starts_at',s.starts_at,'ends_at',s.ends_at) order by s.starts_at nulls first),'[]')
      into inventory from public.superpowers_eligible_sponsors e
      left join public.superpowers_launch_sponsors s using(order_id,tool_id)
      where (s.order_id is null and e.status='paid') or s.ends_at>now();
    return jsonb_build_object('orders',inventory);
  end if;
  if p_action is distinct from 'schedule' or p_data->'confirmed' is distinct from 'true'::jsonb then
    return '{"status":400,"error":"Confirm the agreed 30-day placement."}';
  end if;
  begin
    chosen:=(p_data->>'id')::uuid;
    starts:=(p_data->>'starts_at')::timestamptz;
  exception when data_exception then
    return '{"status":400,"error":"Invalid order or date."}';
  end;
  if starts is null or not isfinite(starts) or starts<=now() then
    return '{"status":400,"error":"Choose a future start in UTC."}';
  end if;
  ends:=starts+interval '720 hours';
  perform pg_advisory_xact_lock(hashtext('superpowers-schedule'));
  perform 1 from public.superpowers_orders where id=chosen for update;
  select tool_id into tid from public.superpowers_eligible_sponsors where order_id=chosen and status='paid';
  if tid is null or tid is distinct from p_data->>'tool_id' then
    return '{"status":409,"error":"Requires an approved and settled campaign for the selected published tool."}';
  end if;
  if exists(select 1 from public.superpowers_launch_sponsors s where s.order_id=chosen or
      (s.tool_id=tid and s.starts_at<ends and s.ends_at>starts))
    or exists(select 1 from public.superpowers_placements p where p.tool_id=tid and p.starts_at<ends and p.ends_at>starts) then
    return '{"status":409,"error":"Order already scheduled or tool has a conflicting placement."}';
  end if;
  -- Preserve the reservation during temporary unpublishing or a payment review.
  -- A permanent reversal frees capacity and remains excluded by the read checks.
  select i into free_slot from generate_series(1,3) i where not exists(
    select 1 from public.superpowers_launch_sponsors s
    join public.superpowers_orders o on o.id=s.order_id
    where s.slot=i and s.starts_at<ends and s.ends_at>starts and o.status not in ('refunded','cancelled')
  ) order by i limit 1;
  if free_slot is null then return '{"status":409,"error":"No 30-day sponsor slot is free for these dates."}'; end if;
  insert into public.superpowers_launch_sponsors(order_id,tool_id,slot,starts_at,ends_at)
    values(chosen,tid,free_slot,starts,ends);
  update public.superpowers_orders set scheduled_at=starts where id=chosen;
  return jsonb_build_object('ok',true,'starts_at',starts,'ends_at',ends);
end $$;
revoke all on function public.superpowers_sponsor_api(text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.superpowers_sponsor_api(text,text,text,jsonb) to service_role;
