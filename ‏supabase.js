import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://rbvfzljzqvtrxdrarhjm.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_bVX9l4vY71yV0Rk0tKkkEw_im5K7ViH';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
