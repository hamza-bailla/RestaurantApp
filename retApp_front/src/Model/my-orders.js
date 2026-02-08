document.addEventListener('DOMContentLoaded', async () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const tbody = document.getElementById('orders-tbody');

    if (!user || !user.id) {
        window.location.href = 'login.html';
        return;
    }

    try {
        // On récupère les commandes spécifiques à l'utilisateur
        const response = await fetch(`http://localhost:3000/orders/user/${user.id}`);
        const orders = await response.json();

        if (!orders || orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">Aucune commande trouvée.</td></tr>';
            return;
        }

        tbody.innerHTML = ''; // Nettoyage du message de chargement

        orders.forEach(order => {
            const date = new Date(order.createdAt).toLocaleDateString('fr-FR', {
                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            // Détails des produits
            const itemsHtml = order.items.map(item => 
                `<div class="small">${item.product.name} <span class="text-muted">x${item.quantity}</span></div>`
            ).join('');

            // Gestion des couleurs de statut
            const statusClass = getStatusClass(order.status);

            const row = `
                <tr>
                    <td><strong>#${order.id}</strong></td>
                    <td>${date}</td>
                    <td>${itemsHtml}</td>
                    <td><strong>${order.total.toFixed(2)} €</strong></td>
                    <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error("Erreur de chargement:", error);
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Erreur serveur.</td></tr>';
    }
});

function getStatusClass(status) {
    switch (status) {
        case 'PENDING': return 'status-pending';
        case 'EN CUISINE': return 'status-cooking';
        case 'LIVRÉE': return 'status-delivered';
        case 'ANNULÉE': return 'status-cancelled';
        default: return 'status-pending';
    }
}