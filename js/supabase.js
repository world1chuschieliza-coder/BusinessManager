const SUPABASE_URL = "https://xifsjmfhzfwvplgrfdpx.supabase.co";
const SUPABASE_KEY = "sb_publishable_pYuc5LdWlSnQv17lkbJrmA_B11WD-Z-";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
async function produkteLaden() {
    const { data, error } = await supabaseClient
        .from("Produkte")
        .select("*");

    if (error) {
        console.error("Fehler:", JSON.stringify(error, null, 2));
        return;
    }

    console.log("Unsere Produkte:", data);
}

produkteLaden();
