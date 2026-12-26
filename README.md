# Tower Control - Application Smartphone

Une application de gestion de missions et tâches avec priorités, conçue pour être installable sur Android comme une PWA (Progressive Web App).

## 📱 Installation sur Android

### Méthode 1 : Installation via navigateur (recommandé)

1. **Ouvrez** [l'application dans votre navigateur](https://jft49.github.io/TowerControl_Smartphone/)
2. Dans Chrome (ou Edge) sur Android :
   - Appuyez sur le menu **⋮** (trois points)
   - Sélectionnez **"Ajouter à l'écran d'accueil"** ou **"Installer l'application"**
   - Confirmez l'installation
3. L'application s'installe comme une app native et apparaît dans votre liste d'applications

### Méthode 2 : Installation manuelle

1. Téléchargez ou clonez ce dépôt
2. Hébergez les fichiers sur un serveur web (GitHub Pages, Netlify, etc.)
3. Ouvrez l'URL dans Chrome sur Android
4. Suivez les étapes ci-dessus pour installer

## 🎯 Fonctionnalités

- **Gestion des missions** avec 3 niveaux de priorité (Essentiel, Important, Standard)
- **Statut des missions** : Complété ou non
- **Dates** : Date butoir et date de création avec affichage relatif (Aujourd'hui, Demain, Hier, etc.)
- **Notes** : Ajoutez des notes détaillées à vos missions
- **Filtres** : Filtrez par priorité, En retard, ou Complété
- **Export/Import** : Sauvegardez et restaurez vos missions en JSON
- **Tri intelligent** : Tâches en retard en premier, puis par priorité, puis par date de création
- **Drag & Drop** : Réorganisez vos missions par glisser-déposer
- **Recherche** : Trouvez facilement vos missions

## 💾 Stockage Local

Toutes vos données sont **stockées localement** dans votre navigateur (localStorage).
- **Pas de base de données externe**
- **Pas de connexion internet requise**
- **Vos données restent sur votre appareil**

## 🛠 Technologie

- **PWA** (Progressive Web App) - Installable sur Android
- **HTML5, CSS3, JavaScript** - Pas de framework requis
- **localStorage** - Stockage persistant dans le navigateur
- **Font Awesome** - Icônes

## 📝 Notes

- Les données sont sauvegardées automatiquement quand vous quittez l'application
- L'export crée un fichier JSON que vous pouvez sauvegarder et réimporter plus tard
- L'import fonctionne avec les fichiers JSON exportés par l'application

## 🎨 Personnalisation

Pour personnaliser l'icône ou le nom de l'application, modifiez le fichier `manifest.json`.

## 📄 Licence

Application gratuite et open source.

---

**Créé avec ❤️ pour une gestion efficace des tâches**
