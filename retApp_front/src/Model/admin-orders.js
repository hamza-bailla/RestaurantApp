document.addEventListener('DOMContentLoaded', loadAllOrders);

async function loadAllOrders() {
    const tbody = document.getElementById('admin-orders-list');
    
    try {
        const response = await fetch('http://localhost:3000/orders'); // Route pour toutes les commandes
        const orders = await response.json();

        tbody.innerHTML = '';

        orders.forEach(order => {
            const date = new Date(order.createdAt).toLocaleDateString('fr-FR');
            
            const row = `
                <tr>
                    <td>#${order.id}</td>
                    <td>${order.user.name || order.user.email}</td>
                    <td>${date}</td>
                    <td>${order.total.toFixed(2)} €</td>
                    <td>
                        <select class="form-control form-control-sm" onchange="updateStatus(${order.id}, this.value)">
                            <option value="PENDING" ${order.status === 'PENDING' ? 'selected' : ''}>EN ATTENTE</option>
                            <option value="EN CUISINE" ${order.status === 'EN CUISINE' ? 'selected' : ''}>EN CUISINE</option>
                            <option value="LIVRÉE" ${order.status === 'LIVRÉE' ? 'selected' : ''}>LIVRÉE</option>
                            <option value="ANNULÉE" ${order.status === 'ANNULÉE' ? 'selected' : ''}>ANNULÉE</option>
                        </select>
                    </td>
                    <td>
                        <span class="status-badge ${getStatusClass(order.status)}">${order.status}</span>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error("Erreur Admin:", error);
    }
}

async function updateStatus(orderId, newStatus) {
    try {
        const response = await fetch(`http://localhost:3000/orders/${orderId}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });

        if (response.ok) {
            alert(`Commande #${orderId} mise à jour en : ${newStatus}`);
            loadAllOrders(); // Rafraîchir la liste
        }
    } catch (error) {
        alert("Erreur lors de la mise à jour");
    }
}

// Réutiliser la fonction de classe CSS
function getStatusClass(status) {
    if (status === 'PENDING') return 'status-pending';
    if (status === 'EN CUISINE') return 'status-cooking';
    if (status === 'LIVRÉE') return 'status-delivered';
    return 'status-cancelled';
}