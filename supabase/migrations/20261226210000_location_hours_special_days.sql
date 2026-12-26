-- Dated holiday hours from Google, kept apart from the regular week.
alter table public.location_hours
  add column if not exists special_days jsonb not null default '[]'::jsonb;
