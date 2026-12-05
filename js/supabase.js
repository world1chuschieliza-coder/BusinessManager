const SUPABASE_URL = new String("https://xifsjmfhzfwvplgrfdpx.supabase.co").trim();
const SUPABASE_KEY = "sb_publishable_pYuc5LdWlSnQv17lkbJrmA_B11WD-Z-";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
async function produkteLaden() {
    const { data, error } = await supabaseClient
        .from("produkte")
        .select("*");

    if (error) {
        console.error("Fehler:", error);
        return;
    }

    console.log("Unsere Produkte:", data);
}

produkteLaden();
