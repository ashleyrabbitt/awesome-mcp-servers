-- Run against a disposable PostgreSQL database only. This fixture uses no real submissions.
create role anon; create role authenticated; create role service_role bypassrls;
create table public.superpowers_tools (id text primary key,published boolean default true);
create table public.superpowers_submissions (kind text,status text, published_tool_id text);
grant select on public.superpowers_tools to anon,authenticated,service_role;
grant update,select on public.superpowers_submissions to service_role;
-- APPLY MIGRATION HERE
insert into public.superpowers_tools(id) select 'tool-'||i from generate_series(1,12) i;
insert into public.superpowers_submissions select 'tool','pending',id from public.superpowers_tools;
set role service_role;
update public.superpowers_submissions set status='accepted' where published_tool_id!='tool-12';
update public.superpowers_submissions set status='accepted' where status='accepted';
set role anon;
do $$ declare result jsonb:=public.superpowers_launch_calendar();begin
 if jsonb_array_length(result->'slots')<>11 or result->>'remaining'<>'9' or
  (result->>'next')::date<>date_trunc('week',now() at time zone 'UTC')::date+14
  then raise exception 'Capacity or rollover failed: %',result;end if;
end $$;
reset role;
update public.superpowers_tools set published=false where id='tool-1';
set role anon;
do $$ begin if jsonb_array_length(public.superpowers_launch_calendar()->'slots')<>10
 then raise exception 'Unpublished tool is visible';end if;end $$;
reset role;
