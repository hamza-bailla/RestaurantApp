// login.js

// Sélection des éléments du DOM
const loginInput = document.getElementById("mail");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitbtn");

/**
 * Fonction principale pour gérer la connexion via le Backend NestJS
 */
const handleLogin = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // 1. Récupération et nettoyage des valeurs
    const mailValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    // 2. Validation simple côté client
    if (!mailValue || !passwordValue) {
        displayMessage("Veuillez remplir tous les champs !", "red");
        return;
    }

    // 3. État de chargement
    displayMessage("Vérification en cours...", "orange");

    try {
        // 4. Appel API vers ton serveur NestJS
        const response = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({ 
                email: mailValue, 
                password: passwordValue 
            })
        });

        const data = await response.json();

        // 5. Traitement de la réponse
        if (response.ok) {
            console.log("Données reçues du serveur :", data); // <--- AJOUTE CECI

            displayMessage("Connexion réussie ! Redirection...", "green");

            // On stocke l'utilisateur
            localStorage.setItem('currentUser', JSON.stringify(data.user || { email: mailValue }));

            // On cherche le token (soit access_token, soit token)
            const token = data.access_token || data.token; 
            
            if (token) {
                localStorage.setItem('access_token', token);
                console.log("Token enregistré avec succès !");
            } else {
                console.error("ALERTE : Le serveur n'a pas envoyé de token !");
            }

            // Redirection
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        } else {
            // Erreur renvoyée par le serveur (ex: 401 Unauthorized)
            const errorMsg = data.message || "Email ou mot de passe incorrect.";
            displayMessage(errorMsg, "red");
        }

    } catch (error) {
        // Erreur réseau ou serveur éteint
        console.error("Erreur Fetch:", error);
        displayMessage("Impossible de contacter le serveur. Vérifiez qu'il est lancé !", "red");
    }
};

/**
 * Fonction utilitaire pour afficher les messages
 */
function displayMessage(text, color) {
    if (result) {
        result.textContent = text;
        result.style.color = color;
    }
}

// 6. Écouteur d'événement
if (submitBtn) {
    submitBtn.addEventListener("click", handleLogin);
}