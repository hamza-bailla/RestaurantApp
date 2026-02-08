// profile.js
async function fetchProfile() {
    // 1. On récupère l'objet stocké par login.js
    const storedUser = localStorage.getItem('currentUser');

    if (!storedUser) {
        console.warn("Aucun utilisateur connecté. Redirection...");
        window.location.href = "login.html";
        return;
    }

    // 2. On transforme le texte JSON en objet JavaScript
    const currentUser = JSON.parse(storedUser);
    const userEmail = currentUser.email; 

    try {
        const res = await fetch('http://localhost:3000/auth/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail })
        });

        const user = await res.json();
        
        // 3. Mise à jour du HTML avec les vraies coordonnées
        document.getElementById('user-name').innerText = user.name;
        document.getElementById('user-email').innerText = user.email;
        document.getElementById('user-phone').innerText = user.phone || "Non renseigné";
        document.getElementById('user-role').innerText = user.role;
        
        // Si tu as un champ adresse dans ton HTML
        const addrElem = document.getElementById('user-address');
        if(addrElem) addrElem.innerText = user.address || "Non renseignée";

    } catch (error) {
        console.error("Erreur lors de la récupération du profil :", error);
    }
}

fetchProfile();