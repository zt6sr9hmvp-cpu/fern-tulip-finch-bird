-- Encrypted chambers. Rows are unowned. Message bodies are ciphertext only.
-- No names, no addresses, no plaintext.

create table if not exists grove_rooms (
  id text primary key,
  mode text not null check (mode in ('chat', 'voice', 'video')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create table if not exists grove_messages (
  id bigserial primary key,
  room_id text not null references grove_rooms (id) on delete cascade,
  iv text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists grove_messages_room_idx on grove_messages (room_id, id);

create table if not exists grove_peers (
  room_id text not null references grove_rooms (id) on delete cascade,
  peer_id text not null,
  last_seen timestamptz not null default now(),
  primary key (room_id, peer_id)
);

create table if not exists grove_signals (
  id bigserial primary key,
  room_id text not null references grove_rooms (id) on delete cascade,
  to_peer text not null,
  from_peer text not null,
  kind text not null,
  payload text not null,
  created_at timestamptz not null default now()
);

create index if not exists grove_signals_inbox_idx on grove_signals (room_id, to_peer, id);
