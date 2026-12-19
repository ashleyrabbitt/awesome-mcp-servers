alter table public.superpowers_submissions
  add column if not exists feature_offer_seen_at timestamptz;

create or replace view public.superpowers_feature_pilot
with (security_invoker = true) as
with first_viewers as (
  select lower(contact_email) as email, min(feature_offer_seen_at) as first_seen
  from public.superpowers_submissions
  where feature_offer_seen_at is not null
  group by lower(contact_email)
  order by first_seen, email
  limit 25
), maker_outcomes as (
  select v.email, count(o.id) > 0 as requested,
         coalesce(bool_or(o.status in ('paid','fulfilled')), false) as paid,
         coalesce(bool_or(o.status = 'fulfilled'), false) as fulfilled
  from first_viewers v
  left join public.superpowers_orders o
    on lower(o.email) = v.email and o.offer = 'featured' and o.created_at >= v.first_seen
    and exists (
      select 1 from public.superpowers_submissions s
      where lower(s.contact_email) = v.email and s.published_tool_id = o.tool_id
        and s.feature_offer_seen_at <= o.created_at
    )
  group by v.email
)
select count(*) as viewers,
       count(*) filter (where requested) as requesters,
       count(*) filter (where paid) as buyers,
       count(*) filter (where fulfilled) as fulfilled
from maker_outcomes;

revoke all on public.superpowers_feature_pilot from public, anon, authenticated;
grant select on public.superpowers_feature_pilot to service_role;
