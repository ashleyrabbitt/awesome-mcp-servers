-- A publication and a weekly feature are separate events. Only an approval
-- transition reserves a free place. Editorial imports never consume the queue.
create table public.superpowers_launch_slots (
  tool_id text primary key references public.superpowers_tools(id) on delete cascade,
  monday date not null check (extract(isodow from monday)=1),
  slot smallint not null check(slot between 1 and 10),
  unique(monday,slot)
);
alter table public.superpowers_launch_slots enable row level security;
revoke all on public.superpowers_launch_slots from public,anon,authenticated;
grant select on public.superpowers_launch_slots to anon,authenticated;
grant select,insert on public.superpowers_launch_slots to service_role;
create policy "Only dates for published tools" on public.superpowers_launch_slots
 for select to anon,authenticated using (exists (
 select 1 from public.superpowers_tools t where t.id=tool_id and t.published
 ));

create function public.superpowers_reserve_launch() returns trigger
 language plpgsql security invoker set search_path='' as $$
declare
 target_week date := date_trunc('week',now() at time zone 'UTC')::date+7;
 available smallint;
begin
 perform pg_advisory_xact_lock(hashtext('superpowers-queue'));
 if exists(select 1 from public.superpowers_launch_slots where tool_id=new.published_tool_id)
    or not exists(select 1 from public.superpowers_tools where id=new.published_tool_id and published)
    then return new; end if;
 loop
   select i into available from generate_series(1,10) i
   where not exists (select 1 from public.superpowers_launch_slots where monday=target_week and slot=i)
   order by i limit 1;
   exit when available is not null;
   target_week:=target_week+7;
 end loop;
 insert into public.superpowers_launch_slots(tool_id,monday,slot)
 values(new.published_tool_id,target_week,available);
 return new;
end;
$$;
revoke all on function public.superpowers_reserve_launch() from public,anon,authenticated;
grant execute on function public.superpowers_reserve_launch() to service_role;
create trigger superpowers_queue_approved after update of status,published_tool_id on public.superpowers_submissions
 for each row when (new.kind='tool' and new.status='accepted' and old.status is distinct from 'accepted'
     and new.published_tool_id is not null) execute function public.superpowers_reserve_launch();

create function public.superpowers_launch_calendar() returns jsonb
language sql stable security invoker set search_path='' as $$
 with start_day as (select date_trunc('week',now() at time zone 'UTC')::date+7 as first_day),
 open_week as (
   select first_day+7*n as monday,10-count(slot) as remaining
   from start_day cross join generate_series(0,(select count(*)::int/10+1 from public.superpowers_launch_slots)) n
   left join public.superpowers_launch_slots s on s.monday=first_day+7*n
   group by first_day,n having count(slot)<10 order by n limit 1
 )
 select jsonb_build_object('next',monday,'remaining',remaining,'slots',coalesce(
   (select jsonb_agg(jsonb_build_object('id',s.tool_id,'week',s.monday) order by s.monday desc,s.slot)
    from public.superpowers_launch_slots s join public.superpowers_tools t on t.id=s.tool_id and t.published),'[]'::jsonb))
 from open_week;
$$;
revoke all on function public.superpowers_launch_calendar() from public;
grant execute on function public.superpowers_launch_calendar() to anon,authenticated,service_role;
