console.log("auth.js wurde geladen!");

document.addEventListener("DOMContentLoaded", function() {

    const registerForm = document.getElementById("registerForm");

    console.log("Formular gefunden:", registerForm);
});
alert("Registrierungs-Code erreicht!");
console.log("Formular gefunden:", registerForm);
if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        console.log("Registrierungsformular abgeschickt!");
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    full_name: name
                },
                emailRedirectTo: new URL("index.html", window.location.href).href
            }
        });

        if (error) {
            alert("Registrierungsfehler: " + error.message);
            return;
        }

        if (data.session) {
            alert("Registrierung erfolgreich!");
            window.location.href = "index.html";
        } else {
            alert("Konto erstellt! Bitte bestätige deine E-Mail-Adresse.");
        }
    });
}


// Anmeldung
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert("Anmeldefehler: " + error.message);
            return;
        }

        alert("Erfolgreich angemeldet!");
        window.location.href = "index.html";
    });
}
