create table guests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  website_url text,
  created_at timestamptz default now()
);

create table episodes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text,
  status text default 'draft',
  published_at timestamptz,
  stream_url text,
  audio_url text,
  video_url text,
  thumbnail_url text,
  transcript text,
  topic text,
  tags text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table episode_guests (
  episode_id uuid references episodes(id) on delete cascade,
  guest_id uuid references guests(id) on delete cascade,
  primary key (episode_id, guest_id)
);

create table media_assets (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references episodes(id) on delete set null,
  asset_type text not null,
  storage_provider text not null,
  storage_key text not null,
  public_url text,
  file_size_bytes bigint,
  created_at timestamptz default now()
);

create table articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text,
  summary text,
  body markdown,
  status text default 'draft',
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table clips (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references episodes(id) on delete cascade,
  title text not null,
  start_time_seconds integer,
  end_time_seconds integer,
  clip_url text,
  notes text,
  created_at timestamptz default now()
);

create table moderator_notes (
  id uuid primary key default gen_random_uuid(),
  episode_id uuid references episodes(id) on delete cascade,
  note_type text,
  body text not null,
  created_at timestamptz default now()
);
