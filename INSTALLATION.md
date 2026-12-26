# Instructions pour déployer TowerControl_Smartphone sur GitHub

## 🚀 Création du dépôt GitHub

### Étape 1 : Créer le nouveau dépôt
1. Allez sur [GitHub](https://github.com) et connectez-vous
2. Cliquez sur **"New"** (ou **"Nouveau dépôt"**)
3. Configurez le dépôt :
   - **Repository name** : `TowerControl_Smartphone`
   - **Description** : `Application Tower Control pour smartphone - PWA avec stockage local`
   - **Public/Private** : Public (ou Private selon votre préférence)
   - **Initialize this repository with a README** : ❌ Désactivez cette option
4. Cliquez sur **"Create repository"**

### Étape 2 : Pousser le code sur GitHub

Ouvrez un terminal et exécutez ces commandes :

```bash
cd /chemin/vers/TowerControl_Smartphone

git remote add origin https://github.com/JFT49/TowerControl_Smartphone.git
git branch -M main
git push -u origin main
```

### Étape 3 : Activer GitHub Pages (optionnel)

Si vous voulez héberger l'application sur GitHub Pages :

1. Allez dans les **Settings** de votre dépôt
2. Cliquez sur **"Pages"** dans le menu de gauche
3. Sous **"Source"**, sélectionnez **"main"** branch
4. Cliquez sur **"Save"**
5. Votre application sera disponible à l'adresse : `https://jft49.github.io/TowerControl_Smartphone/`

## 📱 Installation sur Android

Une fois le dépôt créé et les fichiers poussés :

### Méthode 1 : Depuis GitHub Pages (si activé)
1. Ouvrez `https://jft49.github.io/TowerControl_Smartphone/` dans Chrome sur Android
2. Appuyez sur ⋮ (menu) → **"Ajouter à l'écran d'accueil"**

### Méthode 2 : Depuis un hébergement local
1. Installez un serveur web local (ex: Python, XAMPP, etc.)
2. Servez le dossier TowerControl_Smartphone
3. Ouvrez `http://localhost:port/TowerControl_Smartphone/` dans Chrome
4. Appuyez sur ⋮ → **"Ajouter à l'écran d'accueil"**

## 📋 Contenu du dépôt

Le dépôt contient :
- `index.html` - Page principale
- `style.css` - Styles CSS
- `script.js` - Logique JavaScript (avec localStorage)
- `manifest.json` - Configuration PWA
- `service-worker.js` - Service Worker pour le mode hors ligne
- `icon.svg` - Icône de l'application
- `README.md` - Documentation
- `INSTALLATION.md` - Ce fichier

## ⚙️ Configuration PWA

L'application est déjà configurée comme PWA avec :
- Nom : Tower Control
- Icône : icon.svg (vous pouvez la convertir en PNG 192x192 et 512x512 pour une meilleure compatibilité)
- Couleur du thème : Bleu (#2563eb)
- Mode : Standalone (s'affiche comme une app native)

## 🎨 Personnalisation de l'icône

Pour convertir l'icône SVG en PNG :
1. Ouvrez `icon.svg` dans un éditeur d'images (ex: GIMP, Figma, Photoshop)
2. Exportez en PNG aux tailles 192x192 et 512x512
3. Mettez à jour le `manifest.json` avec les chemins des fichiers PNG
4. Remplacez l'icône SVG par les fichiers PNG

```json
"icons": [
  {
    "src": "icon-192x192.png",
    "sizes": "192x192",
    "type": "image/png"
  },
  {
    "src": "icon-512x512.png",
    "sizes": "512x512",
    "type": "image/png"
  }
]
```

## 💾 Stockage

- Toutes les données sont stockées dans `localStorage`
- Pas de base de données externe nécessaire
- Les données persistent même après la fermeture du navigateur
- Export possible en JSON pour sauvegarde

---

**Besoin d'aide ?** Contactez-moi ou consultez la documentation officielle des PWA.
