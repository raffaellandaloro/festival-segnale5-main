// Indirizzo del progetto e publishable key: possono stare nel sito,
// i dati sono protetti dalle regole di sola lettura (RLS).
// La secret key NON va mai qui.
const SUPABASE_URL = 'https://axhkfuugguypmfidnrlv.supabase.co/rest/v1/;
const SUPABASE_KEY = 'sb_publishable_CbhbK5E-RM9NPCAQtkfF3g_LWfSsGeW';

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);