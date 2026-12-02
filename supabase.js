import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kvrwgcvcdieahxbeaxcc.supabase.co';
const supabaseKey = 'sb_publishable_V_ROy6eDcMZN1u9o04okfg_apMe-vsX';

export const supabase = createClient(supabaseUrl, supabaseKey);
