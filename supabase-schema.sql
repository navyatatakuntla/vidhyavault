-- VidhyaVault — Supabase SQL Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query → Run
-- This replaces all Django migrations

-- ── Users (extends Supabase auth.users) ───────────────────────────────────
create table if not exists public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text unique not null,
  name          text not null,
  role          text not null default 'student' check (role in ('student','faculty','admin')),
  -- Student fields
  year_of_study text,
  regulation    text,
  semester      text,
  branch        text,
  -- Faculty fields
  department    text,
  teaching_role text,
  created_at    timestamptz default now()
);

-- ── Documents ──────────────────────────────────────────────────────────────
create table if not exists public.documents (
  id           bigserial primary key,
  title        text not null,
  subject      text not null,
  branch       text not null,
  semester     int  not null,
  regulation   text not null,
  doc_type     text not null check (doc_type in ('Notes','PYQ','Lab Manual','Question Bank','Assignments')),
  description  text default '',
  tags         jsonb default '[]',
  file_url     text,
  file_size    text,
  pages        int default 0,
  uploader_id  uuid references public.users(id) on delete set null,
  verified     boolean default false,
  faculty_doc  boolean default false,
  rating       float   default 0,
  downloads    int     default 0,
  score        int     default 50,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- ── Bookmarks ──────────────────────────────────────────────────────────────
create table if not exists public.bookmarks (
  id          bigserial primary key,
  user_id     uuid references public.users(id) on delete cascade,
  document_id bigint references public.documents(id) on delete cascade,
  created_at  timestamptz default now(),
  unique(user_id, document_id)
);

-- ── Download History ───────────────────────────────────────────────────────
create table if not exists public.download_history (
  id          bigserial primary key,
  user_id     uuid references public.users(id) on delete cascade,
  document_id bigint references public.documents(id) on delete cascade,
  downloaded_at timestamptz default now(),
  unique(user_id, document_id)
);

-- ── Feedback ───────────────────────────────────────────────────────────────
create table if not exists public.feedback (
  id         bigserial primary key,
  user_id    uuid references public.users(id) on delete set null,
  rating     int default 0,
  message    text not null,
  created_at timestamptz default now()
);

-- ── Notifications ──────────────────────────────────────────────────────────
create table if not exists public.notifications (
  id         bigserial primary key,
  user_id    uuid references public.users(id) on delete cascade,
  title      text not null,
  body       text not null,
  icon       text default 'bell',
  is_read    boolean default false,
  created_at timestamptz default now()
);

-- ── Row Level Security ─────────────────────────────────────────────────────
-- Documents are public to read; only uploader or admin can modify
alter table public.documents       enable row level security;
alter table public.users           enable row level security;
alter table public.bookmarks       enable row level security;
alter table public.download_history enable row level security;
alter table public.feedback        enable row level security;
alter table public.notifications   enable row level security;

-- Service role (used by Netlify Functions) bypasses RLS automatically ✅
-- No extra policies needed for server-side access

-- ── Storage Bucket ─────────────────────────────────────────────────────────
-- Run this separately if the bucket doesn't exist yet:
-- insert into storage.buckets (id, name, public) values ('vidhyavault-files', 'vidhyavault-files', true);
