# Suivi des achats ETF IWDS

Une application web simple et légère pour suivre l'historique de vos achats d'ETF IWDS avec visualisation graphique.

## Fonctionnalités

- 📊 Graphique interactif montrant l'évolution de vos investissements
- 📝 Ajout facile de nouveaux achats avec date, nombre de parts et prix
- 💾 Stockage local des données (pas de serveur nécessaire)
- 📱 Interface responsive adaptée aux mobiles et tablettes
- 🎯 Résumé des investissements (total des parts, investissement total, prix moyen)

## Installation locale

1. Clonez le repository :
```bash
git clone https://github.com/votre-username/etf-iwds-tracker.git
cd etf-iwds-tracker
```

2. Ouvrez `index.html` dans votre navigateur web

## Déploiement sur GitHub Pages

### Étape 1 : Créer un repository GitHub

1. Allez sur [GitHub](https://github.com) et connectez-vous
2. Créez un nouveau repository nommé `etf-iwds-tracker` (ou le nom de votre choix)

### Étape 2 : Initialiser le repository local

```bash
cd etf-tracker
git init
git add .
git commit -m "Initial commit: ETF IWDS tracker"
git branch -M main
git remote add origin https://github.com/votre-username/etf-iwds-tracker.git
git push -u origin main
```

### Étape 3 : Activer GitHub Pages

1. Allez dans les **Settings** de votre repository sur GitHub
2. Descendez jusqu'à la section **Pages**
3. Sous "Source", sélectionnez **main** comme branche
4. Cliquez sur **Save**

Votre application sera disponible à l'adresse :
`https://votre-username.github.io/etf-iwds-tracker/`

## Utilisation

1. Ouvrez l'application dans votre navigateur
2. Remplissez le formulaire "Ajouter un achat" avec :
   - La date de l'achat
   - Le nombre de parts
   - Le prix par part (en €)
   - L'occasion (Noël, Anniversaire, etc.)
3. Cliquez sur "Ajouter l'achat"
4. Vos achats apparaîtront dans la liste et sur le graphique

## Stockage des données

Les données sont stockées localement dans votre navigateur (localStorage). Elles persisteront même après fermeture du navigateur, tant que vous utilisez le même navigateur et que vous ne supprimez pas les données du site.

**Note** : Les données ne sont pas synchronisées entre navigateurs ou appareils différents.

## Personnalisation

### Modifier les couleurs

Ouvrez `styles.css` et modifiez les variables CSS en haut du fichier :

```css
:root {
    --primary-color: #4a6fa5;
    --secondary-color: #6b8cae;
    --background-color: #f5f7fa;
    --text-color: #333;
    --card-bg: #fff;
    --border-color: #e1e4e8;
}
```

### Modifier le titre

Ouvrez `index.html` et changez le contenu de la balise `<h1>` dans la section `<header>`.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript (vanilla)
- [Chart.js](https://www.chartjs.org/) pour les graphiques

## Licence

MIT
