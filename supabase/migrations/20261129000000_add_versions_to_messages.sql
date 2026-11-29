-- Persist message edit/retry version history across reloads and past chats
ALTER TABLE public.messages
  ADD COLUMN IF NOT EXISTS versions JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS version_index INTEGER DEFAULT 0;
