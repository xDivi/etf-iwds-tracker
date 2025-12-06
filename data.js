// Données des achats
let purchases = [
    // Format : { date: 'YYYY-MM-DD', shares: nombre, price: prix, occasion: 'Occasion' }
    // Exemple :
    // { date: '2023-12-25', shares: 1.5, price: 45.20, occasion: 'Noël 2023' },
    // { date: '2024-06-15', shares: 2, price: 47.80, occasion: 'Anniversaire 2024' }
];

// Fonction pour sauvegarder les achats dans le localStorage
function savePurchases() {
    localStorage.setItem('iwdsPurchases', JSON.stringify(purchases));
}

// Fonction pour charger les achats depuis le localStorage
function loadPurchases() {
    const savedPurchases = localStorage.getItem('iwdsPurchases');
    if (savedPurchases) {
        purchases = JSON.parse(savedPurchases);
        // S'assurer que les dates sont des objets Date
        purchases.forEach(purchase => {
            purchase.date = new Date(purchase.date).toISOString().split('T')[0];
        });
        // Trier les achats par date (du plus récent au plus ancien)
        purchases.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
}

// Charger les achats au démarrage
document.addEventListener('DOMContentLoaded', () => {
    loadPurchases();
});
