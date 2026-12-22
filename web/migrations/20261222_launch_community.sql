-- Only the AI Superpower server bridge can call this API. No public account data.
create table public.superpowers_launch_reactions (
  tool_id text references public.superpowers_tools(id) on delete cascade,
  actor text not null,
  voted boolean not null default false,
  rating smallint check (rating between 1 and 5),
  primary key(tool_id,actor)
);
create table public.superpowers_launch_comments (
  id uuid primary key default gen_random_uuid(),
  tool_id text not null references public.superpowers_tools(id) on delete cascade,
  actor text not null,
  body text not null check (length(body) between 10 and 1000),
  state text not null default 'pending' check(state in ('pending','published','declined','hidden')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
create index superpowers_launch_review on public.superpowers_launch_comments(state,created_at,id);
create index superpowers_launch_thread on public.superpowers_launch_comments(tool_id,state,created_at,id);
alter table public.superpowers_launch_reactions enable row level security;
alter table public.superpowers_launch_comments enable row level security;
revoke all on public.superpowers_launch_reactions,public.superpowers_launch_comments from public,anon,authenticated;
grant select,insert,update on public.superpowers_launch_reactions,public.superpowers_launch_comments to service_role;

create function public.superpowers_launch_stats(p_actor text, p_tool text) returns jsonb
language sql stable security invoker set search_path='' as $$
with dates as (
 select date_trunc('month',now() at time zone 'UTC')::date as m
), visits as (
 select tool_id, sum(count) as clicks,
  sum(count) filter(where day >= m and day < m+interval '1 month') as this_month,
  sum(count) filter(where day >= m-interval '1 month' and day < m) as last_month
 from public.superpowers_metrics cross join dates
 where kind='tool_click' and (p_tool is null or tool_id=p_tool) group by tool_id
), reactions as (
 select tool_id,count(*) filter(where voted) as votes, count(rating) as ratings, round(avg(rating),1) as rating,
  bool_or(voted) filter(where actor=p_actor) as voted, max(rating) filter(where actor=p_actor) as mine
 from public.superpowers_launch_reactions where (p_tool is null or tool_id=p_tool) and (voted or rating is not null) group by tool_id
), discussions as (
 select tool_id,count(*) as comments from public.superpowers_launch_comments
 where state='published' and (p_tool is null or tool_id=p_tool) group by tool_id
)
select coalesce(jsonb_agg(to_jsonb(summary) order by tool_id),'[]'::jsonb) from (
 select t.id as tool_id,coalesce(votes,0) as votes,coalesce(ratings,0) as ratings,rating,
  coalesce(voted,false) as voted,mine,coalesce(comments,0) as comments,
  coalesce(clicks,0) as clicks,coalesce(this_month,0) as this_month,coalesce(last_month,0) as last_month
 from public.superpowers_tools t left join visits v on t.id=v.tool_id
 left join reactions r on t.id=r.tool_id left join discussions d on t.id=d.tool_id
 where t.published and (t.id=p_tool or (p_tool is null and coalesce(v.tool_id,r.tool_id,d.tool_id) is not null))
) summary;
$$;

create function public.superpowers_launch_api(p_site text,p_session text,p_action text,p_data jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  who text;
  actor_key text;
  tid text:=p_data->>'tool_id';
  offset_n int:=0;
  rows_json jsonb;
  message text;
  review_state text:=p_data->>'state';
  is_review boolean:=p_action in ('moderate','queue');
begin
  if not exists(select 1 from public.superpowers_config where key='site_key_hash' and value=to_jsonb(p_site)) then
    return '{"status":401,"error":"Unauthorized"}';
  end if;
  if p_session is not null then
    select email into who from public.superpowers_sessions where token_hash=p_session and expires_at>now();
    actor_key:=encode(sha256(convert_to('launch:'||lower(who),'UTF8')),'hex');
  end if;
  if p_action='stats' then
    return jsonb_build_object('items',public.superpowers_launch_stats(actor_key,null));
  end if;
  if p_action<>'detail' and who is null then return '{"status":401,"error":"Sign in to participate."}'; end if;
  if is_review and not exists(select 1 from public.superpowers_admins where email=who) then
    return '{"status":403,"error":"Administrator access required."}';
  end if;
  if not is_review and not exists(select 1 from public.superpowers_tools where id=tid and published) then
    return '{"status":404,"error":"This tool is unavailable."}';
  end if;
  if p_action in ('detail','queue') and p_data->>'offset' ~ '^[0-9]{1,7}$' then
    offset_n:=(p_data->>'offset')::int;
  end if;
  if p_action='queue' then
    if review_state is null or review_state not in ('pending','published') then return '{"status":400,"error":"Invalid queue."}'; end if;
    select coalesce(jsonb_agg(to_jsonb(q)),'[]') into rows_json from (
      select id,tool_id,body,state,created_at from public.superpowers_launch_comments where state=review_state
      order by created_at desc,id desc limit 21 offset offset_n
    ) q;
    return jsonb_build_object('items',rows_json);
  elsif p_action='moderate' then
    if review_state is null or review_state not in ('published','declined','hidden') then return '{"status":400,"error":"Invalid decision."}'; end if;
    update public.superpowers_launch_comments set state=review_state,reviewed_at=now()
    where id=(p_data->>'id')::uuid and state=case when review_state='hidden' then 'published' else 'pending' end;
    if not found then return '{"status":409,"error":"This comment was already reviewed. Refresh the queue."}'; end if;
    return '{"ok":true}';
  elsif p_action='detail' then
    select coalesce(jsonb_agg(to_jsonb(q)),'[]') into rows_json from (
      select body,created_at from public.superpowers_launch_comments where tool_id=tid and state='published'
      order by created_at desc,id desc limit 21 offset offset_n
    ) q;
    return jsonb_build_object('signed_in',who is not null,'stats',public.superpowers_launch_stats(actor_key,tid)->0,'items',rows_json);
  end if;
  if p_action not in ('vote','rate','comment') then return '{"status":400,"error":"Invalid action."}'; end if;
  if not public.superpowers_rate('launch:'||p_action||':'||actor_key,case when p_action='comment' then 8 else 100 end,3600) then
    return '{"status":429,"error":"Too many submissions. Please try again later."}';
  end if;
  if p_action='vote' and jsonb_typeof(p_data->'voted')='boolean' then
    insert into public.superpowers_launch_reactions(tool_id,actor,voted) values(tid,actor_key,(p_data->>'voted')::boolean)
    on conflict(tool_id,actor) do update set voted=excluded.voted;
  elsif p_action='rate' and (p_data->>'rating') ~ '^[1-5]$' then
    insert into public.superpowers_launch_reactions(tool_id,actor,rating) values(tid,actor_key,(p_data->>'rating')::smallint)
    on conflict(tool_id,actor) do update set rating=excluded.rating;
  elsif p_action='comment' then
    message:=trim(p_data->>'body');
    if message is null or length(message) not between 10 and 1000 or message ~* '(@|https?://|www\.|[0-9][0-9 .()+-]{7,}[0-9])' then
      return '{"status":400,"error":"Use 10–1,000 characters. Leave out links, phone numbers and email addresses."}';
    end if;
    insert into public.superpowers_launch_comments(tool_id,actor,body) values(tid,actor_key,message);
    return '{"ok":true}';
  else
    return '{"status":400,"error":"Choose a vote or a rating of 1–5."}';
  end if;
  return jsonb_build_object('stats',public.superpowers_launch_stats(actor_key,tid)->0);
end;
$$;
revoke all on function public.superpowers_launch_stats(text,text), public.superpowers_launch_api(text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.superpowers_launch_stats(text,text), public.superpowers_launch_api(text,text,text,jsonb) to service_role;
