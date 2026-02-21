# 🎯 MÉTHODE SIMPLE - Insérer les images dans le PDF

## Option 1 : Utiliser Word/Google Docs (LE PLUS SIMPLE)

### Étape 1 : Convertir le Markdown en Word

1. **Ouvrir** le fichier `RAPPORT_TECHNIQUE.md` avec un éditeur de texte
2. **Copier tout** le contenu (`Ctrl+A` puis `Ctrl+C`)
3. **Ouvrir** Microsoft Word ou Google Docs
4. **Coller** le contenu
5. Le formatage est automatiquement converti

### Étape 2 : Prendre les captures d'écran

**7 captures à faire :**

1. **Écran d'authentification**
   - Démarrer l'app (`npm start`)
   - Rester sur la page de connexion
   - Capture : `Windows + Shift + S` (Windows) ou `Cmd + Shift + 4` (Mac)

2. **Page Accueil** (après connexion)

3. **Page Activités** (avec formulaire et historique)

4. **Résultats IMC** (après avoir calculé votre IMC)

5. **Page Exercices**

6. **Page Paramètres**

7. **Mode Sombre** (n'importe quelle page après avoir cliqué sur 🌙)

### Étape 3 : Insérer les images dans Word

Dans Word/Google Docs :

1. Placer le curseur où vous voulez l'image
2. Insertion → Images → À partir du fichier
3. Sélectionner votre capture d'écran
4. Redimensionner si nécessaire (clic droit → Taille)

**Où insérer les images :**

- **Page 8** (Section Maquettes) : Images 1, 3, 5
- **Page 19-21** (Guide Utilisateur) : Images 2, 4, 6, 7

### Étape 4 : Exporter en PDF

**Dans Word :**
- Fichier → Enregistrer sous → Type : PDF

**Dans Google Docs :**
- Fichier → Télécharger → PDF

---

## Option 2 : Utiliser Typora (RECOMMANDÉ)

### Étape 1 : Installer Typora

- Télécharger : https://typora.io/
- Version d'essai gratuite disponible

### Étape 2 : Préparer les captures

1. Créer un dossier `captures` dans `fittracker-project`
2. Prendre vos 7 captures d'écran
3. Les sauvegarder avec ces noms :
   ```
   01-auth-screen.png
   02-home-light.png
   03-dashboard.png
   04-bmi-results.png
   05-exercises.png
   06-settings.png
   07-dark-mode.png
   ```

### Étape 3 : Modifier le rapport

Ouvrir `RAPPORT_TECHNIQUE.md` avec Typora et ajouter ces lignes :

**Après "### Page d'authentification" (ligne ~180) :**
```markdown
![Écran d'authentification](captures/01-auth-screen.png)
```

**Après "### Page Tableau de bord" (ligne ~190) :**
```markdown
![Tableau de bord](captures/03-dashboard.png)
```

**Dans la section "Scénario 2 : Calculer votre IMC" (ligne ~650) :**
```markdown
![Résultats IMC](captures/04-bmi-results.png)
```

**Et ainsi de suite pour les autres images...**

### Étape 4 : Exporter en PDF

Dans Typora :
- Fichier → Export → PDF
- Choisir les options
- Enregistrer

---

## Option 3 : Insérer manuellement dans le PDF (SIMPLE MAIS LIMITÉ)

Si vous avez déjà un PDF généré :

### Utiliser Adobe Acrobat Reader (version payante nécessaire)

1. Ouvrir votre PDF
2. Outils → Modifier le PDF
3. Ajouter → Image
4. Placer l'image
5. Enregistrer

### Alternative gratuite : PDF-XChange Editor

1. Télécharger : https://www.tracker-software.com/product/pdf-xchange-editor
2. Ouvrir votre PDF
3. Insertion → Image
4. Placer et enregistrer

---

## 🎯 MÉTHODE LA PLUS RAPIDE (5 minutes)

### Utiliser PowerPoint !

1. **Créer une présentation PowerPoint**
2. **Copier-coller** le contenu du rapport (section par section)
3. **Insérer** les images directement (Insertion → Images)
4. **Enregistrer en PDF** (Fichier → Enregistrer sous → PDF)

**Avantages :**
- ✅ Très rapide
- ✅ Contrôle total sur la mise en page
- ✅ Images faciles à placer
- ✅ Export PDF de qualité

---

## 📸 Guide ultra-rapide des captures

### Préparation (2 minutes)

```bash
npm start
# Attendre que l'app se charge
```

### Captures (10 minutes)

**Capture 1 - Authentification (1 min)**
- NE PAS se connecter
- Cliquer sur "Inscription"
- Capture d'écran

**Capture 2 - Accueil (1 min)**
- Se connecter
- Aller sur "Accueil"
- Capture d'écran

**Capture 3 - Activités (2 min)**
- Aller sur "Activités"
- Ajouter 2-3 activités
- Capture d'écran de la page complète

**Capture 4 - IMC (2 min)**
- Dans "Activités", section IMC
- Entrer : Poids 70, Taille 175
- Cliquer "Calculer"
- Capture des résultats

**Capture 5 - Exercices (1 min)**
- Aller sur "Exercices"
- Cliquer sur "Course"
- Capture d'écran

**Capture 6 - Paramètres (1 min)**
- Aller sur "Paramètres"
- Capture d'écran

**Capture 7 - Dark Mode (2 min)**
- Cliquer sur 🌙 (en haut)
- Aller sur n'importe quelle page
- Capture d'écran

---

## ✅ Checklist Finale

- [ ] 7 captures prises
- [ ] Images sauvegardées
- [ ] Rapport ouvert dans Word/Typora/PowerPoint
- [ ] Images insérées aux bons endroits
- [ ] PDF généré
- [ ] PDF vérifié (images visibles et de bonne qualité)

---

## 💡 Mon conseil

**La méthode Word est la plus simple :**

1. Ouvrir `RAPPORT_TECHNIQUE.md` avec Notepad/TextEdit
2. Copier tout (`Ctrl+A`, `Ctrl+C`)
3. Ouvrir Word
4. Coller (`Ctrl+V`)
5. Prendre les 7 captures d'écran
6. Les insérer directement dans Word (Insertion → Images)
7. Enregistrer en PDF

**Temps total : 30 minutes maximum**

Pas besoin de Markdown compliqué, Word fait tout automatiquement ! 🚀
