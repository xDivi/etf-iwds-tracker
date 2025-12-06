// Références aux éléments du DOM
const purchasesList = document.getElementById('purchasesList');
const purchaseForm = document.getElementById('purchaseForm');
const purchaseDateInput = document.getElementById('purchaseDate');
const sharesInput = document.getElementById('shares');
const priceInput = document.getElementById('price');
const occasionInput = document.getElementById('occasion');

// Initialisation du graphique
let etfChart;

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    // Définir la date d'aujourd'hui comme valeur par défaut
    const today = new Date().toISOString().split('T')[0];
    purchaseDateInput.value = today;
    
    // Charger et afficher les achats
    updatePurchasesList();
    updateChart();
    
    // Ajouter un écouteur d'événement pour le formulaire
    purchaseForm.addEventListener('submit', addPurchase);
});

// Fonction pour ajouter un nouvel achat
function addPurchase(e) {
    e.preventDefault();
    
    const newPurchase = {
        date: purchaseDateInput.value,
        shares: parseFloat(sharesInput.value),
        price: parseFloat(priceInput.value),
        occasion: occasionInput.value
    };
    
    // Ajouter l'achat au tableau
    purchases.unshift(newPurchase);
    
    // Sauvegarder les achats
    savePurchases();
    
    // Mettre à jour l'interface
    updatePurchasesList();
    updateChart();
    
    // Réinitialiser le formulaire
    purchaseForm.reset();
    purchaseDateInput.value = new Date().toISOString().split('T')[0];
}

// Fonction pour mettre à jour la liste des achats
function updatePurchasesList() {
    // Trier les achats par date (du plus récent au plus ancien)
    purchases.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Vider la liste actuelle
    purchasesList.innerHTML = '';
    
    if (purchases.length === 0) {
        purchasesList.innerHTML = '<p>Aucun achat enregistré pour le moment.</p>';
        return;
    }
    
    // Ajouter chaque achat à la liste
    purchases.forEach((purchase, index) => {
        const purchaseElement = document.createElement('div');
        purchaseElement.className = 'purchase-item';
        
        const date = new Date(purchase.date);
        const formattedDate = date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        purchaseElement.innerHTML = `
            <div class="purchase-details">
                <strong>${formattedDate}</strong>
                <div>${purchase.occasion}</div>
            </div>
            <div class="purchase-amount">
                ${purchase.shares} part${purchase.shares > 1 ? 's' : ''} × ${purchase.price.toFixed(2)} €
                <div>Total: ${(purchase.shares * purchase.price).toFixed(2)} €</div>
            </div>
            <button onclick="deletePurchase(${index})" class="delete-btn">Supprimer</button>
        `;
        
        purchasesList.appendChild(purchaseElement);
    });
}

// Fonction pour supprimer un achat
function deletePurchase(index) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet achat ?')) {
        purchases.splice(index, 1);
        savePurchases();
        updatePurchasesList();
        updateChart();
    }
}

// Fonction pour mettre à jour le graphique
function updateChart() {
    // Trier les achats par date (du plus ancien au plus récent pour le graphique)
    const sortedPurchases = [...purchases].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Préparer les données pour le graphique
    const labels = [];
    const data = [];
    let cumulativeShares = 0;
    let totalInvestment = 0;
    
    // Calculer la valeur cumulée pour chaque date
    sortedPurchases.forEach(purchase => {
        cumulativeShares += purchase.shares;
        totalInvestment += purchase.shares * purchase.price;
        
        const date = new Date(purchase.date);
        labels.push(date.toLocaleDateString('fr-FR'));
        data.push(parseFloat((purchase.shares * purchase.price).toFixed(2)));
    });
    
    // Créer ou mettre à jour le graphique
    const ctx = document.getElementById('etfChart').getContext('2d');
    
    if (etfChart) {
        // Mettre à jour les données du graphique existant
        etfChart.data.labels = labels;
        etfChart.data.datasets[0].data = data;
        etfChart.update();
    } else {
        // Créer un nouveau graphique
        etfChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Valeur des achats (€)',
                    data: data,
                    borderColor: 'rgba(74, 111, 165, 1)',
                    backgroundColor: 'rgba(74, 111, 165, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.parsed.y.toFixed(2)} €`;
                            }
                        }
                    },
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Évolution de la valeur des investissements IWDS',
                        font: {
                            size: 16
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Valeur (€)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Date d\'achat'
                        }
                    }
                }
            }
        });
    }
    
    // Mettre à jour le résumé
    updateSummary(cumulativeShares, totalInvestment);
}

// Fonction pour mettre à jour le résumé
function updateSummary(totalShares, totalInvestment) {
    const summaryElement = document.getElementById('summary') || document.createElement('div');
    summaryElement.id = 'summary';
    summaryElement.className = 'summary';
    
    const averagePrice = totalShares > 0 ? (totalInvestment / totalShares).toFixed(2) : 0;
    
    summaryElement.innerHTML = `
        <h3>Résumé</h3>
        <div class="summary-item">
            <span>Total des parts :</span>
            <span>${totalShares.toFixed(2)}</span>
        </div>
        <div class="summary-item">
            <span>Investissement total :</span>
            <span>${totalInvestment.toFixed(2)} €</span>
        </div>
        <div class="summary-item">
            <span>Prix moyen d'achat :</span>
            <span>${averagePrice} € / part</span>
        </div>
    `;
    
    // Ajouter le résumé avant la liste des achats s'il n'existe pas déjà
    if (!document.getElementById('summary')) {
        const purchasesSection = document.querySelector('.purchases');
        purchasesSection.insertBefore(summaryElement, purchasesList);
    }
}
