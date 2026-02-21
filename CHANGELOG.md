# 📝 Changelog - FitTracker

## Version 3.0.0 - Dernière mise à jour

### ✨ Nouvelles fonctionnalités

#### 🌓 Mode Sombre/Clair
- **Toggle Dark/Light mode** ajouté dans la barre de navigation
- Icône soleil ☀️ (mode clair) / lune 🌙 (mode sombre)
- Thème sauvegardé dans localStorage
- Styles complets pour tous les composants en mode sombre
- Service `themeService.js` pour gérer les préférences

#### ✏️ Modification du profil
- **Édition du nom d'utilisateur** depuis les paramètres
- **Édition de l'email** depuis les paramètres
- Validation des données avant sauvegarde
- Messages de confirmation/erreur
- Rafraîchissement automatique après modification

#### 🔄 Réinitialisation de l'historique
- **Bouton de réinitialisation** dans le tableau de bord
- Supprime toutes les activités
- Réinitialise la barre de progression
- Modal de confirmation avant suppression
- Design avec alerte visuelle (fond jaune)

### 🧹 Nettoyage du code

#### Fichiers supprimés (inutilisés)
- ❌ `src/components/Settings.js` - Remplacé par SettingsPage
- ❌ `src/components/WeeklySummary.js` - Email géré dans App.js
- ❌ `src/utils/` - Répertoire vide

#### Imports et fonctions nettoyés
- ❌ `Link` dans Home.js (inutilisé)
- ❌ `useNavigate` dans SettingsPage.js (inutilisé)
- ❌ `scheduleWeeklySummary()` dans emailService.js (inutilisé)

### 🗑️ Suppressions

#### Yoga
- ❌ Option **Yoga** supprimée de :
  - Formulaire d'ajout d'activités
  - Page Exercices (filtres)
  - Service API (`apiService.js`)
  - Service BMI (`bmiService.js`)
  - Recommandations d'activités

#### Champs du formulaire d'activités
- ❌ **Notes** supprimées (textarea)
- ❌ **Intensité** supprimée (select faible/moyen/intense/extrême)
- Formulaire simplifié : Type + Durée + Distance (optionnel)

### 🐛 Corrections de bugs

#### Barre de progression
- ✅ **Correction** : La barre de progression se met à jour correctement
- Mise à jour en temps réel lors de l'ajout d'activités
- Mise à jour lors de l'ajout d'exercices
- Synchronisation avec Redux Store

### 🎨 Modifications UI/UX

#### Formulaire IMC
- Champ **Sexe** retiré (auto-rempli depuis l'inscription)
- Affichage en lecture seule du sexe
- Message : "Défini lors de l'inscription"

#### Paramètres
- Version changée : `FitTracker v2.0.0` → `FitTracker`
- Section d'édition de profil ajoutée
- Toggle email hebdomadaire redessiné
- Meilleure organisation des sections

### 📦 Fichiers ajoutés

```
src/
├── services/
│   └── themeService.js          ⭐ NOUVEAU - Gestion dark/light mode
```

### 🔧 Fichiers modifiés

```
src/
├── components/
│   ├── ActivityForm.js          - Suppression notes/intensité
│   ├── BMICalculator.js         - Sexe auto-rempli
│   └── Navigation.js            - Toggle dark/light mode
├── pages/
│   ├── Dashboard.js             - Bouton réinitialisation
│   ├── Exercises.js             - Suppression yoga
│   └── SettingsPage.js          - Édition profil + version
├── services/
│   ├── apiService.js            - Suppression yoga
│   ├── authService.js           - updateUserProfile()
│   └── bmiService.js            - Suppression yoga
└── styles/
    └── App.css                  - Dark mode + nouveaux composants
```

### 📊 Structure des activités

**Avant :**
```javascript
{
  id, type, duration, distance,
  notes, intensity, date  // ❌ Supprimés
}
```

**Maintenant :**
```javascript
{
  id, type, duration, distance, date
}
```

### 🎯 Types d'activités disponibles

- 🏃 Course à pied
- 🚴 Vélo
- 🏊 Natation
- 💪 Musculation
- 🚶 Marche
- ~~🧘 Yoga~~ (supprimé)

### 🔑 Nouvelles fonctions API

#### authService.js
```javascript
updateUserProfile(username, newEmail)  // Modifier profil
```

#### themeService.js
```javascript
getTheme()        // Récupérer thème actuel
setTheme(theme)   // Définir thème (light/dark)
applyTheme(theme) // Appliquer thème au DOM
initTheme()       // Initialiser au chargement
```

### 💾 Données localStorage

```javascript
// Nouvelles clés
fittracker_theme           // 'light' ou 'dark'

// Données utilisateur mises à jour
users[username] = {
  password: string,
  email: string,          // Modifiable
  gender: string,
  emailEnabled: boolean,  // Toggle email hebdomadaire
  data: { ... }
}
```

### 🎨 Classes CSS Dark Mode

Toutes les classes suivantes ont des styles pour `.dark-mode` :
- `.card`, `.stat-card`, `.navigation`
- `.form-group`, `input`, `select`, `textarea`
- `.btn`, `.filter-btn`, `.exercise-card`
- `.modal`, `.info-item`, `.activity-item`
- Et bien plus...

### ⚙️ Configuration

#### Thème par défaut
```javascript
// Light mode par défaut
// Change avec le toggle dans la navigation
```

#### Validation du profil
```javascript
// Username : min 3 caractères
// Email : doit contenir @
// Nom d'utilisateur unique
```

### 🧪 Tests recommandés

1. **Dark Mode**
   - ✅ Cliquer sur le toggle (🌙/☀️)
   - ✅ Vérifier que tous les composants changent
   - ✅ Rafraîchir la page (thème conservé)

2. **Modification profil**
   - ✅ Cliquer sur "Modifier mes informations"
   - ✅ Changer username et email
   - ✅ Tester validation (email invalide, username existant)
   - ✅ Vérifier rechargement après succès

3. **Réinitialisation**
   - ✅ Ajouter des activités
   - ✅ Cliquer sur "Réinitialiser"
   - ✅ Confirmer dans le modal
   - ✅ Vérifier que tout est effacé

4. **Barre de progression**
   - ✅ Objectif : 300 min
   - ✅ Ajouter activité 100 min → 33%
   - ✅ Ajouter exercice 50 min → 50%
   - ✅ Vérifier mise à jour en temps réel

5. **Formulaire simplifié**
   - ✅ Vérifier absence de Notes
   - ✅ Vérifier absence d'Intensité
   - ✅ Vérifier absence de Yoga

### 📱 Compatibilité

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Responsive (mobile, tablette, desktop)
- ✅ Dark mode sur tous les appareils
- ✅ localStorage compatible tous navigateurs modernes

### 🚀 Performance

- Thème appliqué instantanément (pas de flash)
- Mise à jour Redux optimisée
- Pas de re-render inutiles
- Sauvegarde localStorage asynchrone

---

## Version 2.0.0 - Précédente

### Fonctionnalités principales
- Authentification multi-utilisateurs
- Calcul IMC et objectifs personnalisés
- Email hebdomadaire automatique (EmailJS)
- React Router (4 routes)
- Redux Toolkit
- Validation formulaire complexe

---

## Version 1.0.0 - Initiale

### Fonctionnalités de base
- Ajout d'activités
- Objectif hebdomadaire
- Barre de progression
- Historique des activités
- Stockage localStorage
