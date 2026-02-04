/**
 * Fonction pour charger et afficher le contenu du panier
 */
function loadCart() {
    // Récupération des données depuis le localStorage
    const cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
    
    // Sélection des éléments du DOM
    const container = document.getElementById('cart-items-list');
    const summary = document.getElementById('cart-summary');
    const badge = document.getElementById('cart-count');
    const grandTotalElement = document.getElementById('grand-total');
    
    let total = 0;
    let itemCount = 0;

    // Cas où le panier est vide
    if (cart.length === 0) {
        if (container) {
            container.innerHTML = `
                <div class="empty-msg">
                    <h4>Votre panier est vide</h4>
                    <a href="menu.html" class="btn btn-warning mt-3">Voir le menu</a>
                </div>`;
        }
        if (summary) summary.style.display = 'none';
        if (badge) badge.innerText = '0';
        return;
    }

    // Affichage du résumé et vidage du conteneur pour reconstruction
    if (summary) summary.style.display = 'block';
    if (container) container.innerHTML = '';

    // Boucle sur les articles pour générer le HTML
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        itemCount += item.quantity;
        
        if (container) {
            container.innerHTML += `
                <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 0; border-bottom: 1px solid #eee;">
                    <div class="item-info">
                        <h5 style="font-weight: bold; margin-bottom: 5px;">${item.name}</h5>
                        <p class="mb-0">Prix: $${item.price} | Quantité: ${item.quantity}</p>
                    </div>
                    <div class="item-price" style="text-align: right;">
                        <span class="font-weight-bold" style="font-size: 1.1rem;">$${(item.price * item.quantity).toFixed(2)}</span>
                        <i class="fa fa-trash btn-remove ml-4" 
                           style="color: #ff0000; cursor: pointer;" 
                           onclick="removeItem(${index})"></i>
                    </div>
                </div>
            `;
        }
    });

    // Mise à jour des totaux affichés
    if (grandTotalElement) grandTotalElement.innerText = total.toFixed(2);
    if (badge) badge.innerText = itemCount;
}

/**
 * Fonction pour supprimer un article spécifique
 * @param {number} index - L'index de l'élément dans le tableau
 */
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
    
    // Optionnel : ajout d'une confirmation
    if (confirm("Retirer cet article ?")) {
        cart.splice(index, 1);
        localStorage.setItem('feane_cart', JSON.stringify(cart));
        loadCart(); // Rafraîchir l'affichage
    }
}

/**
 * Fonction pour vider tout le panier
 */
function clearCart() {
    if (confirm("Voulez-vous vraiment vider tout votre panier ?")) {
        localStorage.removeItem('feane_cart');
        loadCart();
    }
}

// --- RENDRE LES FONCTIONS GLOBALES ---
// Important pour que les 'onclick' du HTML fonctionnent avec un fichier JS externe
window.removeItem = removeItem;
window.clearCart = clearCart;
window.loadCart = loadCart;

// Lancement automatique au chargement du DOM
document.addEventListener('DOMContentLoaded', loadCart);




// Dans le <script> de cart.html
document.querySelector('.btn-checkout').addEventListener('click', async () => {
    const cart = JSON.parse(localStorage.getItem('feane_cart')) || [];
    
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    // On prépare l'objet pour le backend
    const orderData = {
        userId: 1, // Pour l'instant on simule l'utilisateur ID 1
        items: cart,
        totalPrice: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };

    try {
        const response = await fetch('http://localhost:3000/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        if (response.ok) {
            alert("Commande enregistrée avec succès !");
            localStorage.removeItem('feane_cart'); // On vide le panier après l'achat
            window.location.href = 'index.html'; // Retour à l'accueil
        }
    } catch (error) {
        console.error("Erreur lors de l'envoi:", error);
        alert("Impossible de contacter le serveur.");
    }
});