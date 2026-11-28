-- Run once in your Postgres provider's SQL editor (Supabase: SQL Editor -> New query).
-- Safe to run again: nothing is created twice.

create table if not exists contact_submissions (
  id          uuid primary key,                    -- same reference as in the email and the sheet
  received_at timestamptz not null default now(),  -- stored in UTC
  name        text not null,
  reach       text not null,                       -- phone or email, as the visitor typed it
  message     text,
  lang        text not null default 'en',          -- 'en' or 'ar': the language they used the site in
  handled     boolean not null default false       -- tick it once you've replied
);

create index if not exists contact_submissions_received_at_idx
  on contact_submissions (received_at desc);

-- Supabase exposes tables in the public schema through its REST API.
-- Row level security with no policies keeps visitors' details unreadable there;
-- the backend connects as the database owner, which isn't affected.
alter table contact_submissions enable row level security;
