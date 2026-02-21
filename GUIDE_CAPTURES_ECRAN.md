# 📸 Guide Pratique - Captures d'écran pour le Rapport

## 🎯 Captures requises (7 principales)

Voici les **7 captures essentielles** à prendre et où les insérer dans le rapport.

---

## 📋 Liste des captures à faire

### 1. Page d'authentification
**Fichier :** `01-auth-screen.png`  
**Section du rapport :** 2.3 Maquettes (page ~8)  
**Que montrer :**
- Formulaire d'inscription visible
- Onglets Connexion/Inscription
- Champs : Username, Email, Sexe, Password

**Comment faire :**
1. Démarrer l'app : `npm start`
2. Ne PAS vous connecter
3. Rester sur l'écran d'authentification
4. Cliquer sur l'onglet "Inscription"
5. Prendre la capture

---

### 2. Page Accueil (Light Mode)
**Fichier :** `02-home-light.png`  
**Section du rapport :** 4.4 Captures d'écran (page ~20)  
**Que montrer :**
- 3 cards statistiques (Semaine, Objectif, Progression)
- Conseil motivationnel du jour
- Navigation visible en haut

**Comment faire :**
1. Se connecter avec un compte
2. Ajouter quelques activités (30 min, 45 min, etc.)
3. Aller sur la page "Accueil"
4. Prendre la capture complète de la page

---

### 3. Page Tableau de Bord avec IMC
**Fichier :** `03-dashboard-bmi.png`  
**Section du rapport :** 2.3 Maquettes (page ~8)  
**Que montrer :**
- Formulaire "Calcul IMC"
- Formulaire "Ajouter une Activité"
- Section "Définir Objectif"
- Barre de progression
- Début de l'historique

**Comment faire :**
1. Aller dans "Activités"
2. Scroller pour voir toute la page
3. Prendre une capture longue (ou plusieurs captures à assembler)

---

### 4. Résultats IMC
**Fichier :** `04-bmi-results.png`  
**Section du rapport :** 4.3 Scénario 2 (page ~19)  
**Que montrer :**
- Résultats après calcul IMC
- IMC calculé (ex: 22.9)
- Catégorie (ex: Poids normal)
- Objectif recommandé
- Activités suggérées
- Bouton "Appliquer cet objectif"

**Comment faire :**
1. Dans "Activités", section "Calcul IMC"
2. Remplir : Poids 70 kg, Taille 175 cm, Niveau Intermédiaire
3. Cliquer "Calculer mon IMC"
4. Prendre la capture des résultats affichés

---

### 5. Page Exercices
**Fichier :** `05-exercises.png`  
**Section du rapport :** 2.3 Maquettes (page ~9)  
**Que montrer :**
- Filtres d'activités (Course, Vélo, Natation, etc.)
- Liste des exercices disponibles
- Cards avec durée, difficulté
- Boutons "Ajouter" et "Plus d'infos"

**Comment faire :**
1. Aller dans "Exercices"
2. Sélectionner "Course à pied"
3. Prendre la capture de la page complète

---

### 6. Page Paramètres
**Fichier :** `06-settings.png`  
**Section du rapport :** 4.3 Scénario 4 (page ~20)  
**Que montrer :**
- Section "Informations du Compte"
- Nom d'utilisateur, Email, Sexe
- Section "Résumé Hebdomadaire" avec toggle
- Section "Gestion du Compte"

**Comment faire :**
1. Aller dans "Paramètres"
2. Prendre la capture de toute la page

---

### 7. Mode Sombre
**Fichier :** `07-dark-mode.png`  
**Section du rapport :** 4.3 Scénario 7 (page ~21)  
**Que montrer :**
- N'importe quelle page en dark mode
- Navigation avec icône ☀️
- Contraste sombre bien visible

**Comment faire :**
1. Cliquer sur l'icône 🌙 dans la navigation
2. Prendre la capture d'une page (Accueil ou Activités)

---

## 🖥️ Comment prendre les captures

### Windows
**Méthode 1 : Outil Capture d'écran**
1. Appuyer sur `Windows + Shift + S`
2. Sélectionner la zone à capturer
3. L'image est copiée dans le presse-papier
4. Ouvrir Paint : `Windows + R` → `mspaint`
5. Coller : `Ctrl + V`
6. Enregistrer sous : `01-auth-screen.png`

**Méthode 2 : Outil Capture (ancien)**
1. Chercher "Outil Capture" dans le menu Démarrer
2. Nouveau → Capture rectangulaire
3. Sélectionner la zone
4. Enregistrer

### Mac
1. Appuyer sur `Cmd + Shift + 4`
2. Cliquer et glisser pour sélectionner la zone
3. L'image est sauvegardée sur le Bureau
4. Renommer le fichier

### Linux
**Méthode 1 : Gnome Screenshot**
1. Appuyer sur `Print Screen`
2. Sélectionner la zone
3. Enregistrer

**Méthode 2 : Shutter**
1. Installer : `sudo apt install shutter`
2. Lancer Shutter
3. Selection → Capturer
4. Enregistrer

---

## 📁 Où placer les images

Créez un dossier `captures/` dans le projet :

```bash
cd fittracker-project
mkdir captures
```

Placez toutes vos captures dans ce dossier :
```
fittracker-project/
└── captures/
    ├── 01-auth-screen.png
    ├── 02-home-light.png
    ├── 03-dashboard-bmi.png
    ├── 04-bmi-results.png
    ├── 05-exercises.png
    ├── 06-settings.png
    └── 07-dark-mode.png
```

---

## 📝 Comment insérer dans le rapport Markdown

### Syntaxe Markdown pour images

```markdown
![Texte alternatif](chemin/vers/image.png)
```

### Exemples d'insertion

**Dans la section 2.3 (Maquettes) :**

Remplacez la ligne :
```markdown
### Page d'authentification
```

Par :
```markdown
### Page d'authentification

![Page d'authentification](captures/01-auth-screen.png)
```

**Dans la section 4.3 (Scénario 1) :**

Après :
```markdown
✅ **Message** : "✅ Activité ajoutée avec succès !"
```

Ajoutez :
```markdown
![Activité ajoutée](captures/03-dashboard-bmi.png)
```

### Liste complète des insertions

Voici où insérer chaque image dans `RAPPORT_TECHNIQUE.md` :

**Section 2.3 - Maquettes (ligne ~XXX) :**
```markdown
### Page d'authentification

![Écran d'authentification](captures/01-auth-screen.png)

### Page Tableau de bord

![Tableau de bord](captures/03-dashboard-bmi.png)
```

**Section 4.3 - Scénario 1 (ligne ~XXX) :**
```markdown
**Résultat :** Votre activité est enregistrée...

![Activité ajoutée avec succès](captures/03-dashboard-bmi.png)
```

**Section 4.3 - Scénario 2 (ligne ~XXX) :**
```markdown
5. **Consulter les résultats**

![Résultats du calcul IMC](captures/04-bmi-results.png)
```

**Section 4.3 - Scénario 3 (ligne ~XXX) :**
```markdown
**Résultat :** Exercice ajouté directement à votre historique.

![Page des exercices](captures/05-exercises.png)
```

**Section 4.3 - Scénario 4 (ligne ~XXX) :**
```markdown
**Résultat :** Profil mis à jour...

![Page paramètres](captures/06-settings.png)
```

**Section 4.3 - Scénario 7 (ligne ~XXX) :**
```markdown
**Résultat :**
- Interface passe en mode sombre

![Mode sombre activé](captures/07-dark-mode.png)
```

**Section 4.4 - Captures d'écran (ligne ~XXX) :**
```markdown
### Interface principale

**Page d'accueil (Light Mode)**

![Page d'accueil](captures/02-home-light.png)

**Page d'accueil (Dark Mode)**

![Page d'accueil en mode sombre](captures/07-dark-mode.png)
```

---

## 🔄 Reconvertir en PDF avec images

### Avec Typora
1. Ouvrir `RAPPORT_TECHNIQUE.md` (avec images insérées)
2. Fichier → Exporter → PDF
3. Les images sont automatiquement incluses

### Avec VS Code + Markdown PDF
1. Ouvrir `RAPPORT_TECHNIQUE.md`
2. Sauvegarder le fichier
3. Clic droit → "Markdown PDF: Export (pdf)"
4. Le PDF contient les images

### Avec un convertisseur en ligne
1. Créer un fichier ZIP contenant :
   - `RAPPORT_TECHNIQUE.md`
   - Le dossier `captures/`
2. Certains convertisseurs supportent les images relatives

---

## 💡 Conseils pour de belles captures

### Taille et qualité
- **Résolution** : Utilisez un écran 1920x1080 minimum
- **Zoom navigateur** : 100% (ni zoomé ni dézoomé)
- **Format** : PNG pour la qualité (pas JPG)

### Contenu
- **Données réalistes** : Utilisez un vrai nom d'utilisateur, pas "test"
- **Activités variées** : Ajoutez 3-5 activités avant capture
- **Progression visible** : Assurez-vous que la barre montre un pourcentage
- **Pas d'informations sensibles** : Utilisez un email de test

### Cadrage
- **Pas de barre d'adresse** : Masquez la barre du navigateur
- **Pas de barres de scroll** : Capturez quand c'est bien visible
- **Centré** : La capture doit être bien cadrée

### Exemples de bonnes captures

✅ **BON** :
- Formulaire complet visible
- Données remplies
- Boutons visibles
- Interface propre

❌ **MAUVAIS** :
- Coupé au milieu
- Données "test test test"
- Barre de scroll visible
- Flou ou pixelisé

---

## 📊 Alternative : Captures avec annotations

Si vous voulez annoter vos captures (flèches, texte, etc.) :

**Outils recommandés :**
- **Windows** : Paint, Snagit, Greenshot
- **Mac** : Aperçu (Preview), Skitch
- **Linux** : GIMP, Shutter
- **En ligne** : Photopea.com

**Annotations utiles :**
- Flèches rouges pointant les éléments importants
- Encadrés pour mettre en valeur
- Numéros pour séquences d'étapes

---

## ✅ Checklist finale

Avant de reconvertir en PDF :

- [ ] 7 captures prises
- [ ] Images renommées correctement (01-xxx.png, 02-xxx.png...)
- [ ] Dossier `captures/` créé
- [ ] Images placées dans le dossier
- [ ] Syntaxe Markdown ajoutée dans le rapport
- [ ] Chemins vérifiés (`captures/01-auth-screen.png`)
- [ ] Rapport sauvegardé
- [ ] Test de conversion PDF
- [ ] Images visibles dans le PDF généré

---

## 🆘 Problèmes courants

### Les images ne s'affichent pas dans le PDF

**Cause 1 : Chemin incorrect**
- Vérifiez : `captures/01-auth-screen.png` (pas `./captures` ou `/captures`)

**Cause 2 : Outil ne supporte pas les images**
- Utilisez Typora ou VS Code + Markdown PDF

**Cause 3 : Images trop grandes**
- Redimensionnez à max 1200px de largeur

### Les images sont floues dans le PDF

**Solution :**
- Prenez des captures en haute résolution
- Utilisez PNG (pas JPG)
- Exportez le PDF en haute qualité (300 DPI)

### Les images débordent de la page

**Solution :**
- Redimensionnez les images avant insertion
- Ajoutez des attributs de taille en Markdown (si supporté) :
  ```markdown
  ![Alt](image.png){ width=80% }
  ```

---

## 🎯 Résultat final

Votre rapport PDF de **20-25 pages** avec :
- ✅ Toutes les sections textuelles
- ✅ 7 captures d'écran professionnelles
- ✅ Diagrammes et tableaux
- ✅ Code commenté
- ✅ Mise en page soignée

**Temps estimé pour les captures : 15-20 minutes**

Bon courage ! 🚀
