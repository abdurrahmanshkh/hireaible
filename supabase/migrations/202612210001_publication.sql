-- Initial reviewed walk-in notices. No browser grants or production identities.
create schema editorial;
revoke all on schema editorial from public;
create table editorial.curators (user_id uuid primary key);
create table editorial.jobs (
 id uuid primary key default gen_random_uuid(),
 source_ref text unique not null check (length(trim(source_ref))>0),
 title text not null check (length(trim(title))>0),
 company text not null check (length(trim(company))>0),
 venue text not null check (length(trim(venue))>0),
 reporting_at timestamptz not null,
 checked_at timestamptz not null default now(),
 approved_by uuid not null references editorial.curators,
 check (reporting_at > checked_at)
);
create table editorial.job_revisions (
 job_id uuid references editorial.jobs,
 revision int check (revision>0),
 snapshot jsonb not null,
 primary key(job_id,revision)
);
alter table editorial.curators enable row level security;
alter table editorial.jobs enable row level security;
alter table editorial.job_revisions enable row level security;

-- Private RPC. auth.uid() comes from Supabase Auth. Explicit grants deferred to P02.
create function editorial.publish_walkin(ref text, role_title text, employer text, address text, at_time timestamptz, reviewed boolean)
returns uuid language plpgsql security definer set search_path='' as $$
declare actor uuid := auth.uid(); item editorial.jobs;
begin
 perform 1 from editorial.curators where user_id=actor for share;
 if not found or reviewed is not true then raise exception 'Approval denied'; end if;
 insert into editorial.jobs(source_ref,title,company,venue,reporting_at,approved_by)
 values(ref,role_title,employer,address,at_time,actor)
 on conflict(source_ref) do nothing returning * into item;
 if found then
 insert into editorial.job_revisions values(item.id,1,to_jsonb(item));
 else
 select * into strict item from editorial.jobs where source_ref=ref;
 if (item.title,item.company,item.venue,item.reporting_at,item.approved_by) is distinct from (role_title,employer,address,at_time,actor)
 then raise exception 'Revision required'; end if;
 end if;
 return item.id;
end $$;
revoke all on function editorial.publish_walkin(text,text,text,text,timestamptz,boolean) from public;
