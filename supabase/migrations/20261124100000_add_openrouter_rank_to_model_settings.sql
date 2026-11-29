-- Add OpenRouter popularity ranking and volume columns to model_settings
ALTER TABLE model_settings
  ADD COLUMN IF NOT EXISTS openrouter_rank INTEGER DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS openrouter_tokens BIGINT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS openrouter_volume_str TEXT DEFAULT NULL;

CREATE INDEX IF NOT EXISTS idx_model_settings_openrouter_rank ON model_settings(openrouter_rank);
