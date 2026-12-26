# Instructions pour l'icône TowerControl

## 🎨 Icône fournie

Un fichier **`icon.svg`** est inclus dans ce dépôt. Il représente une tour de contrôle stylisée en bleu.

## ⚠️ Problème : Android nécessite des fichiers PNG

Pour que l'icône s'affiche correctement sur Android (et dans les PWA), **les icônes doivent être au format PNG**, pas SVG.

## ✅ Solution : Convertir SVG en PNG

### Méthode 1 : Convertisseur en ligne (recommandé) 🌐

1. **Télécharge** le fichier `icon.svg` depuis ce dépôt
2. **Va sur un convertisseur en ligne** :
   - [https://svg2png.com/](https://svg2png.com/)
   - [https://convertio.co/svg-png/](https://convertio.co/svg-png/)
   - [https://www.online-convert.com/fr/convert/svg-to-png](https://www.online-convert.com/fr/convert/svg-to-png)
3. **Sélectionne le fichier** `icon.svg`
4. **Choisis les tailles** :
   - **192×192 px** (icône standard pour Android)
   - **512×512 px** (icône haute résolution pour le manifest)
5. **Télécharge les fichiers PNG**
6. **Renomme-les** :
   - `icon-192x192.png`
   - `icon-512x512.png`
7. **Place-les dans le dossier** `TowerControl_Smartphone`

### Méthode 2 : Avec GIMP (gratuit) 🎨

1. **Installe GIMP** : [https://www.gimp.org/](https://www.gimp.org/)
2. Ouvre `icon.svg` avec GIMP
3. **Fichier → Exporter sous**
4. Choisis le format **PNG**
5. Pour **192×192** :
   - Dans "Taille de l'image", entre **192** pour la largeur et la hauteur
   - Exporte sous le nom `icon-192x192.png`
6. Répète l'opération pour **512×512 px** → `icon-512x512.png`

### Méthode 3 : Avec Inkscape (gratuit) ✏️

1. **Installe Inkscape** : [https://inkscape.org/](https://inkscape.org/)
2. Ouvre `icon.svg` avec Inkscape
3. **Fichier → Exporter en PNG**
4. Clique sur "Exporter"
5. Choisis la taille **192×192** et exporte sous `icon-192x192.png`
6. Recommence pour **512×512** → `icon-512x512.png`

---

## 📄 Mettre à jour le manifest.json

Une fois les fichiers PNG générés, **modifie le fichier `manifest.json`** pour qu'il utilise les icônes PNG :

```json
{
  "name": "Tower Control",
  "short_name": "TowerControl",
  "description": "Gestion de missions et tâches avec priorités",
  "start_url": ".",
  "display": "standalone",
  "background_color": "#f8f9fa",
  "theme_color": "#2563eb",
  "icons": [
    {
      "src": "icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## 🔄 Pousser les modifications sur GitHub

Après avoir ajouté les fichiers PNG et mis à jour le manifest :

```bash
cd /c/Users/Administrateur/.vibe/scratch/2377494b-41f9-4237-8a71-0604e2ebb19d/TowerControl_Smartphone

# Ajoute les nouveaux fichiers
git add icon-192x192.png icon-512x512.png manifest.json

# Commit
git commit -m "Ajout des icônes PNG pour Android"

# Pousse sur GitHub
git push origin main
```

---

## ✨ Résultat final

Une fois ces étapes terminées :
- ✅ L'icône s'affichera correctement sur Android
- ✅ L'icône s'affichera dans le menu d'applications
- ✅ L'icône s'affichera dans la barre des tâches
- ✅ L'application aura une apparence professionnelle

---

## 💡 Astuce : Vérifier l'icône

Pour vérifier que ton icône est correcte, utilise :
- **[RealFaviconGenerator](https://realfavicongenerator.net/)**
- **[PWA Builder](https://www.pwabuilder.com/)**

Ces outils te diront si ton icône est valide pour les PWA.
