import { user } from './data.js'; // Simulation locale pour le moment

const loginInput = document.getElementById("mail");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitbtn");

// Fonction pour gérer la connexion
const handleLogin = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // 1. Récupération des valeurs avec .value et .trim()
    const mailValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    // 2. Vérification des champs vides
    if (!mailValue || !passwordValue) {
        result.textContent = "Veuillez remplir tous les champs !";
        result.style.color = "red";
        return;
    }

    result.textContent = "Vérification...";
    result.style.color = "orange";

    // --- SECTION À ACTIVER QUAND TON NESTJS SERA PRÊT ---
    /*
    try {
        const response = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: mailValue, password: passwordValue })
        });
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            localStorage.setItem('token', data.access_token);
            window.location.href = "index.html";
            return;
        }
    } catch (error) {
        console.error("Erreur Backend:", error);
    }
    */
    // ----------------------------------------------------

    // 3. Simulation locale (en attendant le Backend)
    setTimeout(() => {
        const foundUser = user.find(u => u.mail === mailValue && u.password === passwordValue);

        if (foundUser) {
            result.textContent = "Connexion réussie ! Redirection...";
            result.style.color = "green";

            // On stocke l'utilisateur dans le navigateur
            localStorage.setItem('currentUser', JSON.stringify(foundUser));
            
            setTimeout(() => {
                window.location.href = "index.html";
            }, 800);
        } else {
            result.textContent = "Email ou mot de passe incorrect !";
            result.style.color = "red";
        }
    }, 1000);
};

// Écouteur d'événement sur le bouton
if (submitBtn) {
    submitBtn.addEventListener("click", handleLogin);
}