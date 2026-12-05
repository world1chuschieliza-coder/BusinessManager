const SUPABASE_URL = "'https://xifsjmfhzfwvplgrfdpx.supabase.co'";
const SUPABASE_KEY = "sb_publishable_pYuc5LdWlSnQv17lkbJrmA_B11WD-Z-";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
console.log("Supabase ist geladen!", supabaseClient);
