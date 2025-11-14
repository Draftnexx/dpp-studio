import { createClient } from '@supabase/supabase-js';

// Supabase-URL und Anon-Key aus .env-Datei (Create React App nutzt process.env)
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Fehlende Umgebungsvariablen:', {
    url: supabaseUrl,
    key: supabaseKey,
  });
  throw new Error(
    'Bitte setze REACT_APP_SUPABASE_URL und REACT_APP_SUPABASE_ANON_KEY in .env'
  );
}

// Erstelle Supabase-Client
export const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
