# Rapport Technique - FitTracker

**Application de Suivi d'Activités Sportives**

*Projet React avec Redux Toolkit et EmailJS*

---

**Auteur :** Équipe FitTracker  
**Date :** Février 2025  
**Version :** 3.0.0  
**Technologies :** React 18, Redux Toolkit, React Router, EmailJS

---

## Table des Matières

1. [Introduction](#1-introduction)
   - 1.1 Contexte du projet
   - 1.2 Objectifs
   - 1.3 Périmètre fonctionnel

2. [Analyse & Conception](#2-analyse--conception)
   - 2.1 Analyse des besoins
   - 2.2 Architecture de l'application
   - 2.3 Maquettes (Wireframes)
   - 2.4 Diagramme des composants
   - 2.5 Schéma du Store Redux

3. [Réalisation](#3-réalisation)
   - 3.1 Justification des choix techniques
   - 3.2 Architecture du code
   - 3.3 Extraits de code clés
   - 3.4 Gestion des difficultés

4. [Guide Utilisateur](#4-guide-utilisateur)
   - 4.1 Installation
   - 4.2 Inscription et connexion
   - 4.3 Scénarios d'utilisation
   - 4.4 Captures d'écran

5. [Tests et Validation](#5-tests-et-validation)
   - 5.1 Tests fonctionnels
   - 5.2 Tests de validation

6. [Conclusion](#6-conclusion)
   - 6.1 Bilan du projet
   - 6.2 Perspectives d'évolution
   - 6.3 Retour d'expérience

---

# 1. Introduction

## 1.1 Contexte du projet

Dans un contexte de digitalisation croissante des services de santé et de bien-être, **FitTracker** répond au besoin de suivre et d'analyser ses activités sportives de manière simple et efficace. L'application web permet aux utilisateurs de :

- **Enregistrer** leurs activités sportives quotidiennes
- **Suivre** leur progression hebdomadaire
- **Atteindre** leurs objectifs de santé
- **Recevoir** des recommandations personnalisées

Le projet s'inscrit dans une démarche d'apprentissage des technologies web modernes (React, Redux) tout en proposant une solution pratique et utilisable.

## 1.2 Objectifs

### Objectifs pédagogiques

- Maîtriser **React** et ses hooks (useState, useEffect)
- Implémenter la gestion d'état avec **Redux Toolkit**
- Développer une **Single Page Application (SPA)** avec React Router
- Consommer des **APIs externes** avec gestion asynchrone
- Mettre en place une **validation de formulaire** complexe

### Objectifs fonctionnels

- Créer un système d'**authentification multi-utilisateurs**
- Permettre le **suivi en temps réel** des activités sportives
- Calculer l'**IMC** et proposer des objectifs personnalisés
- Envoyer des **résumés hebdomadaires** automatiques par email
- Offrir une interface **responsive** et moderne avec mode sombre

## 1.3 Périmètre fonctionnel

### Fonctionnalités principales

1. **Authentification sécurisée**
   - Inscription avec email, sexe et mot de passe
   - Connexion persistante
   - Modification du profil utilisateur

2. **Gestion des activités**
   - Ajout d'activités (course, vélo, natation, musculation, marche)
   - Historique complet avec possibilité de suppression
   - Réinitialisation de l'historique

3. **Suivi des objectifs**
   - Définition d'objectifs hebdomadaires
   - Barre de progression en temps réel
   - Suggestions basées sur l'IMC

4. **Fonctionnalités avancées**
   - Calcul de l'IMC avec recommandations personnalisées
   - Exercices recommandés avec ajout rapide
   - Envoi automatique d'emails hebdomadaires
   - Mode sombre/clair

### Contraintes techniques

- Application **100% frontend** (pas de backend)
- Stockage local via **localStorage**
- Compatible desktop et mobile
- Respect des exigences du cahier des charges

---

# 2. Analyse & Conception

## 2.1 Analyse des besoins

### Besoins fonctionnels

| ID | Besoin | Priorité | Statut |
|----|--------|----------|--------|
| BF01 | Authentification multi-utilisateurs | Haute | ✅ Réalisé |
| BF02 | Ajout/suppression d'activités | Haute | ✅ Réalisé |
| BF03 | Suivi de progression hebdomadaire | Haute | ✅ Réalisé |
| BF04 | Calcul IMC et objectifs personnalisés | Moyenne | ✅ Réalisé |
| BF05 | Email hebdomadaire automatique | Moyenne | ✅ Réalisé |
| BF06 | Mode sombre/clair | Basse | ✅ Réalisé |
| BF07 | Exercices recommandés | Basse | ✅ Réalisé |

### Besoins non-fonctionnels

- **Performance** : Temps de chargement < 2 secondes
- **Utilisabilité** : Interface intuitive, accessible
- **Fiabilité** : Sauvegarde automatique des données
- **Sécurité** : Hash des mots de passe (niveau démo)
- **Maintenabilité** : Code modulaire et commenté

## 2.2 Architecture de l'application

### Architecture globale

```
┌─────────────────────────────────────────────────┐
│           Interface Utilisateur (React)          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Pages   │  │Components│  │ Services │      │
│  └──────────┘  └──────────┘  └──────────┘      │
└─────────────────┬───────────────────────────────┘
                  │
         ┌────────▼────────┐
         │  Redux Store    │
         │  (État global)  │
         └────────┬────────┘
                  │
         ┌────────▼────────┐
         │  localStorage   │
         │  (Persistance)  │
         └─────────────────┘
```

### Flux de données

```
Action Utilisateur
       ↓
   Composant
       ↓
   Dispatch Action (Redux)
       ↓
   Reducer (mise à jour état)
       ↓
   Store Redux
       ↓
   Re-render Composants
       ↓
   localStorage (sauvegarde)
```

## 2.3 Maquettes (Wireframes)

### Page d'authentification

```
┌────────────────────────────────────┐
│        💪 FitTracker               │
│                                    │
│  ┌──────────┐  ┌──────────┐      │
│  │ Connexion│  │Inscription│      │
│  └──────────┘  └──────────┘      │
│                                    │
│  ┌──────────────────────────┐    │
│  │ Nom d'utilisateur        │    │
│  └──────────────────────────┘    │
│                                    │
│  ┌──────────────────────────┐    │
│  │ Email                    │    │
│  └──────────────────────────┘    │
│                                    │
│  ┌──────────────────────────┐    │
│  │ Mot de passe             │    │
│  └──────────────────────────┘    │
│                                    │
│  ┌──────────────────────────┐    │
│  │   ✨ Créer un compte     │    │
│  └──────────────────────────┘    │
└────────────────────────────────────┘
```

### Page Tableau de Bord

```
┌────────────────────────────────────────────────┐
│ 🏠 Accueil │ 📊 Activités │ 💪 Exercices │ ⚙️  │
├────────────────────────────────────────────────┤
│                                                 │
│  📏 Calcul IMC & Objectifs                     │
│  ┌──────────┐  ┌──────────┐                   │
│  │ Poids    │  │ Taille   │                   │
│  └──────────┘  └──────────┘                   │
│  [📊 Calculer mon IMC]                         │
│                                                 │
│  ┌───────────────────┬────────────────────┐   │
│  │ Ajouter Activité  │  Définir Objectif  │   │
│  │ Type: Course      │  300 min/semaine   │   │
│  │ Durée: 30 min     │  [Enregistrer]     │   │
│  │ [Ajouter]         │                    │   │
│  └───────────────────┴────────────────────┘   │
│                                                 │
│  Progression: ██████░░░░ 60% (180/300 min)    │
│                                                 │
│  🔄 [Réinitialiser l'historique]               │
│                                                 │
│  📋 Historique des activités                   │
│  • Course - 30 min - 5 km - Aujourd'hui       │
│  • Vélo - 45 min - 15 km - Hier               │
│  • Natation - 60 min - Avant-hier             │
└────────────────────────────────────────────────┘
```

### Page Exercices

```
┌────────────────────────────────────────────────┐
│ 🏠 Accueil │ 📊 Activités │ 💪 Exercices │ ⚙️  │
├────────────────────────────────────────────────┤
│                                                 │
│  🎯 Choisissez votre activité                  │
│  [🏃 Course] [🚴 Vélo] [🏊 Natation]           │
│  [💪 Musculation] [🚶 Marche]                  │
│                                                 │
│  📋 Exercices disponibles                      │
│                                                 │
│  ┌──────────────────────────────┐             │
│  │ Interval Training            │             │
│  │ ⏱️ 30 minutes                 │             │
│  │ Niveau: Moyen                │             │
│  │ [➕ Ajouter] [Plus d'infos]  │             │
│  └──────────────────────────────┘             │
│                                                 │
│  ┌──────────────────────────────┐             │
│  │ Long Run                     │             │
│  │ ⏱️ 60 minutes                 │             │
│  │ Niveau: Difficile            │             │
│  │ [➕ Ajouter] [Plus d'infos]  │             │
│  └──────────────────────────────┘             │
└────────────────────────────────────────────────┘
```

### Page Paramètres

```
┌────────────────────────────────────────────────┐
│ 🏠 Accueil │ 📊 Activités │ 💪 Exercices │ ⚙️  │
├────────────────────────────────────────────────┤
│                                                 │
│  👤 Informations du Compte                     │
│  ┌──────────────────────────────┐             │
│  │ Username: john_doe           │             │
│  │ Email: john@example.com      │             │
│  │ Sexe: 👨 Homme                │             │
│  └──────────────────────────────┘             │
│  [✏️ Modifier mes informations]                │
│                                                 │
│  📧 Résumé Hebdomadaire                        │
│  ┌──────────────────────────────┐             │
│  │ ✅ Résumé activé      [🔘]   │             │
│  └──────────────────────────────┘             │
│                                                 │
│  🔐 Gestion du Compte                          │
│  [🚪 Se déconnecter]                           │
│  [🗑️ Supprimer mon compte]                     │
│                                                 │
│  ℹ️ À propos                                    │
│  FitTracker - Suivi d'activités sportives      │
└────────────────────────────────────────────────┘
```

## 2.4 Diagramme des composants

### Architecture des composants React

```
App.js (Router + Auth)
├── Navigation.js
│   ├── NavLink (Accueil)
│   ├── NavLink (Activités)
│   ├── NavLink (Exercices)
│   ├── NavLink (Paramètres)
│   └── ThemeToggle
│
├── Pages
│   ├── Home.js
│   │   ├── StatCard (×3)
│   │   └── MotivationCard (API)
│   │
│   ├── Dashboard.js
│   │   ├── BMICalculator.js
│   │   ├── ActivityForm.js
│   │   ├── GoalSettings.js
│   │   ├── ProgressBar.js
│   │   ├── ResetButton
│   │   └── ActivitiesList.js
│   │
│   ├── Exercises.js
│   │   ├── ActivityFilters
│   │   └── ExerciseCard (×n)
│   │
│   ├── ExerciseDetail.js
│   │   ├── ExerciseInfo
│   │   ├── BenefitsList
│   │   ├── EquipmentList
│   │   ├── StepsList
│   │   └── TipsList
│   │
│   ├── SettingsPage.js
│   │   ├── ProfileInfo
│   │   ├── ProfileEditForm
│   │   ├── EmailToggle
│   │   └── AccountActions
│   │
│   └── NotFound.js
│
└── AuthForm.js (si non authentifié)
    ├── LoginTab
    └── RegisterTab
```

### Hiérarchie Redux

```
Store
└── fitTracker (slice)
    ├── State
    │   ├── activities: []
    │   └── weeklyGoal: 300
    │
    ├── Actions
    │   ├── addActivity
    │   ├── removeActivity
    │   ├── setWeeklyGoal
    │   ├── clearAllData
    │   └── loadUserData
    │
    └── Selectors
        ├── selectWeekActivities
        ├── selectWeeklyGoal
        └── selectWeekProgress
```

## 2.5 Schéma du Store Redux

### Structure de l'état Redux

```javascript
{
  fitTracker: {
    activities: [
      {
        id: 1234567890,
        type: "course",           // course, velo, natation, musculation, marche
        duration: 30,             // en minutes
        distance: 5.5,            // en km (optionnel)
        date: "2025-02-09T10:30:00.000Z"
      },
      // ... autres activités
    ],
    weeklyGoal: 300              // Objectif en minutes par semaine
  }
}
```

### Flux Redux détaillé

```
1. Utilisateur clique sur "Ajouter activité"
   ↓
2. ActivityForm dispatch addActivity(newActivity)
   ↓
3. Reducer traite l'action
   fitTrackerSlice.reducers.addActivity
   ↓
4. State mis à jour
   activities: [...oldActivities, newActivity]
   ↓
5. Composants abonnés re-render
   - ProgressBar (via selectWeekProgress)
   - ActivitiesList (via activities)
   ↓
6. App.js sauvegarde dans localStorage
   authService.saveUserData(state.fitTracker)
```

### Sélecteurs Redux

```javascript
// Sélecteur des activités de la semaine
export const selectWeekActivities = (state) => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1); // Lundi
  
  return state.fitTracker.activities.filter(activity => {
    const activityDate = new Date(activity.date);
    return activityDate >= weekStart;
  });
};

// Sélecteur de progression
export const selectWeekProgress = (state) => {
  const weekActivities = selectWeekActivities(state);
  const totalMinutes = weekActivities.reduce(
    (sum, act) => sum + act.duration, 
    0
  );
  const goal = state.fitTracker.weeklyGoal;
  return Math.min((totalMinutes / goal) * 100, 100);
};
```

---

# 3. Réalisation

## 3.1 Justification des choix techniques

### React 18

**Choix :** Framework JavaScript pour l'interface utilisateur

**Justifications :**
- ✅ **Composants réutilisables** : Architecture modulaire
- ✅ **Virtual DOM** : Performance optimale
- ✅ **Hooks** : Gestion d'état simplifiée
- ✅ **Écosystème riche** : Nombreuses librairies disponibles
- ✅ **Communauté active** : Support et documentation

**Alternative considérée :** Vue.js (écarté pour la courbe d'apprentissage React)

### Redux Toolkit

**Choix :** Gestion d'état global

**Justifications :**
- ✅ **État centralisé** : Une seule source de vérité
- ✅ **Prédictibilité** : Flux de données unidirectionnel
- ✅ **DevTools** : Debugging facilité
- ✅ **Boilerplate réduit** : Redux Toolkit simplifie le code
- ✅ **Performance** : Optimisations intégrées

**Alternative considérée :** Context API (écartée pour la scalabilité)

### React Router v6

**Choix :** Navigation SPA

**Justifications :**
- ✅ **Routing déclaratif** : Routes claires et lisibles
- ✅ **Lazy loading** : Chargement des pages à la demande
- ✅ **Hooks de navigation** : useNavigate, useParams
- ✅ **Page 404** : Gestion des routes inexistantes

### EmailJS

**Choix :** Service d'envoi d'emails

**Justifications :**
- ✅ **Sans backend** : Pas besoin de serveur
- ✅ **Gratuit** : 200 emails/mois
- ✅ **Simple** : Configuration rapide
- ✅ **Templates** : Emails personnalisables

**Alternative considérée :** Nodemailer (nécessite backend)

### localStorage

**Choix :** Persistance des données

**Justifications :**
- ✅ **Natif** : Pas de dépendance externe
- ✅ **Simple** : API straightforward
- ✅ **Synchrone** : Pas de complexité async

**Limitations acceptées :**
- ⚠️ Limité à 5-10MB
- ⚠️ Non sécurisé (acceptable pour démo)
- ⚠️ Pas de synchronisation multi-device

**Alternative future :** Backend avec API REST + base de données

### CSS3 pur

**Choix :** Styling sans framework CSS

**Justifications :**
- ✅ **Contrôle total** : Personnalisation complète
- ✅ **Performance** : Pas de CSS inutile
- ✅ **Apprentissage** : Maîtrise des fondamentaux

**Alternative considérée :** Tailwind CSS (écartée pour l'apprentissage)

## 3.2 Architecture du code

### Structure des dossiers

```
src/
├── components/           # Composants réutilisables
│   ├── ActivitiesList.js
│   ├── ActivityForm.js   # Validation complexe
│   ├── AuthForm.js
│   ├── BMICalculator.js
│   ├── GoalSettings.js
│   ├── Navigation.js     # + Toggle thème
│   └── ProgressBar.js
│
├── pages/                # Pages de l'application
│   ├── Dashboard.js
│   ├── ExerciseDetail.js
│   ├── Exercises.js
│   ├── Home.js
│   ├── NotFound.js
│   └── SettingsPage.js
│
├── services/             # Logique métier
│   ├── apiService.js     # Consommation API
│   ├── authService.js    # Authentification
│   ├── bmiService.js     # Calcul IMC
│   ├── emailService.js   # EmailJS
│   └── themeService.js   # Dark mode
│
├── redux/                # État global
│   ├── store.js
│   └── slices/
│       └── fitTrackerSlice.js
│
├── styles/
│   └── App.css           # + Dark mode
│
├── App.js                # Point d'entrée + Router
└── index.js              # Render + Provider
```

### Principes de conception

1. **Séparation des responsabilités**
   - Composants : UI uniquement
   - Services : Logique métier
   - Redux : État global

2. **Composants fonctionnels**
   - 100% hooks (useState, useEffect, useSelector, useDispatch)
   - Pas de composants classe

3. **Code réutilisable**
   - Composants génériques
   - Fonctions utilitaires
   - Services partagés

4. **Documentation**
   - JSDoc pour les fonctions
   - Commentaires explicatifs
   - README complet

## 3.3 Extraits de code clés

### 1. Validation de formulaire complexe

```javascript
// src/components/ActivityForm.js

/**
 * Valide tous les champs du formulaire
 * @returns {Object} Objet contenant les erreurs de validation
 */
const validateForm = () => {
  const newErrors = {};

  // Validation de la durée (obligatoire)
  if (!duration) {
    newErrors.duration = 'La durée est obligatoire';
  } else if (parseFloat(duration) <= 0) {
    newErrors.duration = 'La durée doit être supérieure à 0';
  } else if (parseFloat(duration) > 600) {
    newErrors.duration = 'La durée ne peut pas dépasser 600 minutes (10h)';
  }

  // Validation de la distance (si renseignée)
  if (distance) {
    if (parseFloat(distance) <= 0) {
      newErrors.distance = 'La distance doit être supérieure à 0';
    } else if (parseFloat(distance) > 500) {
      newErrors.distance = 'La distance ne peut pas dépasser 500 km';
    }
    
    // Validation croisée durée/distance (cohérence)
    if (duration && distance) {
      const speed = (parseFloat(distance) / parseFloat(duration)) * 60; // km/h
      
      if (activityType === 'course' && speed > 30) {
        newErrors.distance = 'Vitesse irréaliste pour la course (>30 km/h)';
      } else if (activityType === 'marche' && speed > 10) {
        newErrors.distance = 'Vitesse irréaliste pour la marche (>10 km/h)';
      }
    }
  }

  return newErrors;
};

// Validation temps réel lors du blur
const handleBlur = (field) => {
  setTouched({ ...touched, [field]: true });
  setErrors(validateForm());
};

// Affichage conditionnel des erreurs
{touched.duration && errors.duration && (
  <span className="error-message">⚠️ {errors.duration}</span>
)}
```

**Points clés :**
- ✅ Validation multi-règles (obligatoire, min, max)
- ✅ Validation croisée (vitesse réaliste)
- ✅ Validation temps réel (onBlur)
- ✅ Messages d'erreur contextuels

### 2. Redux Slice avec Toolkit

```javascript
// src/redux/slices/fitTrackerSlice.js

import { createSlice } from '@reduxjs/toolkit';

const fitTrackerSlice = createSlice({
  name: 'fitTracker',
  
  initialState: {
    activities: [],
    weeklyGoal: 300
  },
  
  reducers: {
    // Action : Ajouter une activité
    addActivity: (state, action) => {
      state.activities.push(action.payload);
    },
    
    // Action : Supprimer une activité
    removeActivity: (state, action) => {
      state.activities = state.activities.filter(
        act => act.id !== action.payload
      );
    },
    
    // Action : Définir l'objectif
    setWeeklyGoal: (state, action) => {
      state.weeklyGoal = action.payload;
    },
    
    // Action : Réinitialiser
    clearAllData: (state) => {
      state.activities = [];
      state.weeklyGoal = 300;
    },
    
    // Action : Charger les données utilisateur
    loadUserData: (state, action) => {
      state.activities = action.payload.activities || [];
      state.weeklyGoal = action.payload.weeklyGoal || 300;
    }
  }
});

// Export des actions
export const { 
  addActivity, 
  removeActivity, 
  setWeeklyGoal, 
  clearAllData, 
  loadUserData 
} = fitTrackerSlice.actions;

// Sélecteur : Activités de la semaine
export const selectWeekActivities = (state) => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1);
  
  return state.fitTracker.activities.filter(activity => {
    const activityDate = new Date(activity.date);
    return activityDate >= weekStart;
  });
};

// Export du reducer
export default fitTrackerSlice.reducer;
```

**Points clés :**
- ✅ createSlice simplifie le boilerplate
- ✅ Mutations directes grâce à Immer
- ✅ Actions auto-générées
- ✅ Sélecteurs pour données dérivées

### 3. Consommation d'API avec états Loading/Error

```javascript
// src/pages/Exercises.js

const Exercises = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadExercises = async () => {
      setLoading(true);
      setError(null);
      
      const result = await fetchRecommendedExercises(selectedType);
      
      if (result.success) {
        setExercises(result.data);
      } else {
        setError(result.error);
      }
      
      setLoading(false);
    };
    
    loadExercises();
  }, [selectedType]);

  // Rendu conditionnel : Loading
  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Chargement des exercices...</p>
      </div>
    );
  }

  // Rendu conditionnel : Error
  if (error) {
    return (
      <div className="error-state">
        <p>❌ {error}</p>
        <button onClick={() => loadExercises()}>
          🔄 Réessayer
        </button>
      </div>
    );
  }

  // Rendu conditionnel : Success
  return (
    <div className="exercises-grid">
      {exercises.map(exercise => (
        <ExerciseCard key={exercise.id} exercise={exercise} />
      ))}
    </div>
  );
};
```

**Points clés :**
- ✅ 3 états distincts (loading, error, success)
- ✅ Gestion d'erreur gracieuse
- ✅ Bouton réessayer
- ✅ UX optimale

### 4. Service d'authentification avec localStorage

```javascript
// src/services/authService.js

const USERS_KEY = 'fittracker_users';
const CURRENT_USER_KEY = 'fittracker_current_user';

/**
 * Hash simple du mot de passe (démo uniquement)
 */
const hashPassword = (password) => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString();
};

/**
 * Inscription d'un nouvel utilisateur
 */
export const register = (username, password, email, gender) => {
  // Validation
  if (!username || username.length < 3) {
    return { 
      success: false, 
      message: 'Le nom d\'utilisateur doit contenir au moins 3 caractères' 
    };
  }

  if (!password || password.length < 6) {
    return { 
      success: false, 
      message: 'Le mot de passe doit contenir au moins 6 caractères' 
    };
  }

  if (!email || !email.includes('@')) {
    return { 
      success: false, 
      message: 'Email valide requis' 
    };
  }

  const users = getUsers();

  // Vérifier si l'utilisateur existe déjà
  if (users[username]) {
    return { 
      success: false, 
      message: 'Ce nom d\'utilisateur existe déjà' 
    };
  }

  // Créer le compte
  users[username] = {
    password: hashPassword(password),
    email,
    gender,
    emailEnabled: true,
    createdAt: new Date().toISOString(),
    data: {
      activities: [],
      weeklyGoal: 300
    }
  };

  saveUsers(users);

  return { success: true, message: 'Compte créé avec succès' };
};

/**
 * Connexion
 */
export const login = (username, password) => {
  const users = getUsers();
  const user = users[username];

  if (!user || user.password !== hashPassword(password)) {
    return { 
      success: false, 
      message: 'Nom d\'utilisateur ou mot de passe incorrect' 
    };
  }

  // Sauvegarder la session
  localStorage.setItem(CURRENT_USER_KEY, username);

  return { 
    success: true, 
    message: 'Connexion réussie',
    user: {
      username,
      email: user.email,
      gender: user.gender,
      data: user.data
    }
  };
};
```

**Points clés :**
- ✅ Validation complète des entrées
- ✅ Hash des mots de passe
- ✅ Messages d'erreur explicites
- ✅ Session persistante

### 5. Dark Mode avec service dédié

```javascript
// src/services/themeService.js

const THEME_KEY = 'fittracker_theme';

/**
 * Applique le thème au document
 */
export const applyTheme = (theme) => {
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
};

/**
 * Sauvegarde le thème
 */
export const setTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
};

/**
 * Récupère le thème
 */
export const getTheme = () => {
  return localStorage.getItem(THEME_KEY) || 'light';
};

/**
 * Initialise le thème au chargement
 */
export const initTheme = () => {
  const theme = getTheme();
  applyTheme(theme);
};

// src/components/Navigation.js

const [isDarkMode, setIsDarkMode] = useState(false);

useEffect(() => {
  const theme = getTheme();
  setIsDarkMode(theme === 'dark');
}, []);

const toggleTheme = () => {
  const newTheme = isDarkMode ? 'light' : 'dark';
  setTheme(newTheme);
  setIsDarkMode(!isDarkMode);
};

return (
  <button onClick={toggleTheme} className="theme-toggle">
    {isDarkMode ? '☀️' : '🌙'}
  </button>
);
```

**Points clés :**
- ✅ Service centralisé
- ✅ Persistance localStorage
- ✅ Toggle simple
- ✅ Styles CSS complets

## 3.4 Gestion des difficultés

### Difficulté 1 : Synchronisation Redux ↔ localStorage

**Problème :** Les données Redux ne se sauvegardaient pas automatiquement dans localStorage.

**Solution :**
```javascript
// App.js
useEffect(() => {
  if (!isAuthenticated) return;

  const unsubscribe = store.subscribe(() => {
    const state = store.getState();
    saveUserData(state.fitTracker);
  });

  return () => unsubscribe();
}, [isAuthenticated]);
```

**Résultat :** Sauvegarde automatique à chaque changement d'état.

### Difficulté 2 : Barre de progression ne se mettait pas à jour

**Problème :** Après ajout d'activité, la barre restait figée.

**Cause :** Sélecteur mal connecté.

**Solution :**
```javascript
// ProgressBar.js
const weekActivities = useSelector(selectWeekActivities); // ✅
const weeklyGoal = useSelector(selectWeeklyGoal);

const totalMinutes = weekActivities.reduce(
  (sum, act) => sum + act.duration, 
  0
);
const progress = Math.min((totalMinutes / weeklyGoal) * 100, 100);
```

**Résultat :** Mise à jour en temps réel.

### Difficulté 3 : Configuration EmailJS complexe

**Problème :** Utilisateurs confus sur la configuration EmailJS.

**Solution :**
1. Documentation détaillée (DIAGNOSTIC_EMAIL.md)
2. Messages d'erreur explicites
3. Console logs pour debugging
4. Mode TEST pour tester immédiatement

**Résultat :** Configuration guidée et testable.

### Difficulté 4 : Validation formulaire complexe

**Problème :** Validation croisée durée/distance difficile.

**Solution :**
```javascript
// Calcul de vitesse pour vérifier cohérence
const speed = (distance / duration) * 60; // km/h

if (activityType === 'course' && speed > 30) {
  error = 'Vitesse irréaliste';
}
```

**Résultat :** Validation intelligente et contextuelle.

### Difficulté 5 : Code inutilisé s'accumulait

**Problème :** Fichiers obsolètes (Settings.js, WeeklySummary.js).

**Solution :**
- Audit complet du code
- Suppression des imports inutilisés
- Nettoyage des dépendances

**Résultat :** Code clean et maintenable.

---

# 4. Guide Utilisateur

## 4.1 Installation

### Prérequis

- Node.js 14+ et npm
- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- Compte EmailJS (optionnel, pour emails)

### Installation

```bash
# 1. Extraire l'archive
unzip fittracker-v3.0.0-final.zip
cd fittracker-project

# 2. Installer les dépendances
npm install

# 3. Démarrer l'application
npm start

# L'application s'ouvre sur http://localhost:3000
```

### Configuration EmailJS (optionnel)

Si vous voulez recevoir des emails hebdomadaires :

1. Créez un compte sur https://www.emailjs.com/
2. Ouvrez `src/services/emailService.js`
3. Remplacez les lignes 13-15 par vos clés
4. Consultez `DIAGNOSTIC_EMAIL.md` pour le guide complet

## 4.2 Inscription et connexion

### Première utilisation - Inscription

**Étape 1 :** Accédez à l'application

![Écran d'accueil - Auth](captures/01-auth-screen.png)

**Étape 2 :** Cliquez sur l'onglet "Inscription"

**Étape 3 :** Remplissez le formulaire :
- **Nom d'utilisateur** : Min. 3 caractères (ex: john_doe)
- **Email** : Votre email réel (pour les résumés)
- **Sexe** : Homme ou Femme (pour calcul IMC)
- **Mot de passe** : Min. 6 caractères

**Étape 4 :** Cliquez sur "✨ Créer un compte"

✅ **Message de succès** : "Compte créé avec succès"

**Étape 5 :** Passez à l'onglet "Connexion" et entrez vos identifiants

![Inscription réussie](captures/02-register-success.png)

### Connexion

**Étape 1 :** Entrez vos identifiants
- Nom d'utilisateur
- Mot de passe

**Étape 2 :** Cliquez sur "🔐 Se connecter"

✅ **Résultat** : Vous êtes connecté et redirigé vers l'accueil

![Connexion](captures/03-login.png)

## 4.3 Scénarios d'utilisation

### Scénario 1 : Ajouter votre première activité

**Contexte :** Vous venez de faire un jogging et voulez l'enregistrer.

**Étapes :**

1. **Aller dans "Activités"** (barre de navigation)

![Navigation](captures/04-navigation.png)

2. **Remplir le formulaire "Ajouter une Activité"**
   - Type : 🏃 Course à pied
   - Durée : 30 (minutes)
   - Distance : 5 (km) - optionnel

![Formulaire activité](captures/05-add-activity.png)

3. **Cliquer sur "Ajouter l'activité"**

✅ **Message** : "✅ Activité ajoutée avec succès !"

4. **Observer la mise à jour**
   - Barre de progression : +30 min (10% si objectif = 300 min)
   - Historique : Nouvelle activité apparaît

![Activité ajoutée](captures/06-activity-added.png)

**Résultat :** Votre activité est enregistrée et compte dans votre progression hebdomadaire.

### Scénario 2 : Calculer votre IMC et obtenir un objectif personnalisé

**Contexte :** Vous voulez un objectif adapté à votre profil.

**Étapes :**

1. **Scroller jusqu'à "Calcul IMC & Objectifs Personnalisés"**

2. **Entrer vos données**
   - Poids : 70 (kg)
   - Taille : 175 (cm)
   - Sexe : Auto-rempli (de l'inscription)
   - Niveau : 💪 Intermédiaire

![Formulaire IMC](captures/07-bmi-form.png)

3. **Cliquer sur "📊 Calculer mon IMC"**

4. **Consulter les résultats**
   - IMC : 22.9
   - Catégorie : ✅ Poids normal
   - Objectif recommandé : 150 min/semaine
   - Activités suggérées : Course, vélo, natation...

![Résultats IMC](captures/08-bmi-results.png)

5. **Appliquer l'objectif**
   - Cliquer sur "✅ Appliquer cet objectif"
   - Objectif hebdomadaire mis à jour

✅ **Résultat** : Objectif personnalisé défini automatiquement.

### Scénario 3 : Ajouter un exercice recommandé

**Contexte :** Vous cherchez de l'inspiration pour votre prochaine séance.

**Étapes :**

1. **Aller dans "Exercices"**

2. **Sélectionner une activité**
   - Cliquer sur 🏃 Course

![Filtres exercices](captures/09-exercise-filters.png)

3. **Parcourir les exercices disponibles**
   - Interval Training - 30 min - Moyen
   - Long Run - 60 min - Difficile
   - Easy Jog - 20 min - Facile

4. **Ajouter un exercice**
   - Cliquer sur "➕ Ajouter" sur "Interval Training"

![Exercices disponibles](captures/10-exercises-list.png)

✅ **Message** : "✅ 'Interval Training' ajouté à votre historique !"

5. **Voir les détails (optionnel)**
   - Cliquer sur "Plus d'infos"
   - Page de détails complète : description, bénéfices, équipement, étapes

![Détails exercice](captures/11-exercise-detail.png)

**Résultat :** Exercice ajouté directement à votre historique.

### Scénario 4 : Modifier votre profil

**Contexte :** Vous voulez changer votre email.

**Étapes :**

1. **Aller dans "Paramètres"**

2. **Section "Informations du Compte"**

![Profil utilisateur](captures/12-profile-info.png)

3. **Cliquer sur "✏️ Modifier mes informations"**

4. **Modifier vos données**
   - Nouveau nom d'utilisateur (optionnel)
   - Nouvel email

![Édition profil](captures/13-edit-profile.png)

5. **Cliquer sur "✅ Enregistrer"**

✅ **Message** : "✅ Profil mis à jour avec succès"

6. **Page se recharge** avec les nouvelles données

**Résultat :** Profil mis à jour, emails envoyés au nouvel email.

### Scénario 5 : Activer/Désactiver les emails hebdomadaires

**Contexte :** Vous ne voulez plus recevoir d'emails automatiques.

**Étapes :**

1. **Aller dans "Paramètres"**

2. **Section "Résumé Hebdomadaire"**

![Toggle email](captures/14-email-toggle.png)

3. **Cliquer sur le toggle**
   - ✅ Activé (vert) → ❌ Désactivé (gris)

**Résultat :** Plus d'emails automatiques le dimanche.

### Scénario 6 : Réinitialiser votre historique

**Contexte :** Nouvelle année, vous voulez repartir à zéro.

**Étapes :**

1. **Aller dans "Activités"**

2. **Scroller jusqu'à "🔄 Réinitialiser l'historique"**

![Bouton reset](captures/15-reset-button.png)

3. **Cliquer sur "🗑️ Réinitialiser"**

4. **Confirmer dans la fenêtre**
   - "Êtes-vous sûr ?"
   - "Oui, réinitialiser"

![Confirmation reset](captures/16-reset-confirm.png)

✅ **Résultat :**
- Historique vide
- Barre de progression à 0%
- Objectif conservé

### Scénario 7 : Changer de thème (Dark Mode)

**Contexte :** Vous préférez un thème sombre le soir.

**Étapes :**

1. **Cliquer sur l'icône thème** dans la navigation
   - 🌙 (mode clair) → Passe en mode sombre
   - ☀️ (mode sombre) → Passe en mode clair

![Dark mode](captures/17-dark-mode.png)

**Résultat :**
- Interface passe en mode sombre
- Préférence sauvegardée (conservée après fermeture)

## 4.4 Captures d'écran

### Interface principale

**Page d'accueil (Light Mode)**
```
┌────────────────────────────────────────┐
│ 💪 FitTracker        🌙  👤 john_doe   │
├────────────────────────────────────────┤
│                                         │
│           🏠 Accueil                    │
│    Bienvenue, john_doe !                │
│                                         │
│  ┌──────────┐ ┌──────────┐ ┌─────────┐│
│  │📊 Semaine│ │🎯 Objectif│ │🔥 Prog. ││
│  │ 180 min  │ │ 300 min   │ │  60%    ││
│  └──────────┘ └──────────┘ └─────────┘│
│                                         │
│  💡 Conseil du Jour                     │
│  "Keep moving forward..."               │
└────────────────────────────────────────┘
```

**Page d'accueil (Dark Mode)**
```
┌────────────────────────────────────────┐
│ 💪 FitTracker        ☀️  👤 john_doe   │
├────────────────────────────────────────┤
│  [Fond sombre avec accents violets]    │
│                                         │
│  Tous les composants en dark mode      │
│  - Cartes grises foncées               │
│  - Texte blanc/gris clair              │
│  - Gradients adaptés                   │
└────────────────────────────────────────┘
```

### Responsive Design

**Mobile (320px - 480px)**
- Navigation en colonne
- Cards empilées
- Formulaires pleine largeur

**Tablette (481px - 768px)**
- Navigation horizontale compacte
- Grilles 2 colonnes

**Desktop (769px+)**
- Navigation complète
- Grilles 3 colonnes
- Sidebar potentielle

---

# 5. Tests et Validation

## 5.1 Tests fonctionnels

### Tests d'authentification

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Inscription valide | Username + email + sexe + password (>6) | Compte créé | ✅ |
| Username court | Username < 3 caractères | Erreur affichée | ✅ |
| Email invalide | Email sans @ | Erreur affichée | ✅ |
| Password court | Password < 6 caractères | Erreur affichée | ✅ |
| Username existant | Réutiliser un username | "Déjà utilisé" | ✅ |
| Connexion valide | Bons identifiants | Connecté | ✅ |
| Connexion invalide | Mauvais password | "Incorrect" | ✅ |
| Session persistante | Fermer/rouvrir | Toujours connecté | ✅ |

### Tests de gestion des activités

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Ajout activité valide | Type + durée 30 min | Activité ajoutée | ✅ |
| Durée invalide | Durée = 0 | Erreur ">0" | ✅ |
| Durée excessive | Durée > 600 | Erreur "<600" | ✅ |
| Vitesse irréaliste | Course 100km en 10min | Erreur cohérence | ✅ |
| Suppression activité | Clic sur 🗑️ | Activité supprimée | ✅ |
| Barre progression | Ajouter 100 min (objectif 300) | Barre à 33% | ✅ |
| Réinitialisation | Clic reset + confirmer | Historique vide | ✅ |

### Tests IMC et objectifs

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| IMC normal | 70kg, 175cm | IMC 22.9, Normal | ✅ |
| Objectif suggéré | Intermédiaire, normal | 150 min/semaine | ✅ |
| Appliquer objectif | Clic "Appliquer" | Objectif mis à jour | ✅ |
| Sexe auto-rempli | Formulaire IMC | Sexe = inscription | ✅ |
| Poids invalide | Poids = 0 | Erreur affichée | ✅ |

### Tests exercices

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Filtrer exercices | Clic "Course" | Exercices course affichés | ✅ |
| Ajouter exercice | Clic "➕ Ajouter" | Exercice dans historique | ✅ |
| Détails exercice | Clic "Plus d'infos" | Page détails affichée | ✅ |
| Retour exercices | Page détails, "Retour" | Liste exercices | ✅ |

### Tests emails

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Toggle email | Clic toggle ON→OFF | État désactivé | ✅ |
| Email désactivé | Toggle OFF | Pas d'email envoyé | ✅ |
| Mode test | TEST_MODE=true, F5 | Email envoyé immédiatement | ✅ |
| Configuration | IDs EmailJS corrects | Email reçu | ✅ |

### Tests paramètres

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Modifier username | Nouveau username valide | Username changé | ✅ |
| Modifier email | Nouvel email valide | Email changé | ✅ |
| Username existant | Username déjà pris | Erreur affichée | ✅ |
| Déconnexion | Clic "Se déconnecter" | Retour auth | ✅ |
| Supprimer compte | Clic + confirmer | Compte supprimé | ✅ |

### Tests thème

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Toggle dark mode | Clic 🌙 | Mode sombre activé | ✅ |
| Toggle light mode | Clic ☀️ | Mode clair activé | ✅ |
| Persistance | F5 en dark mode | Dark mode conservé | ✅ |
| Tous composants | Navigation complète | Styles cohérents | ✅ |

### Tests navigation

| Test | Procédure | Résultat attendu | ✅ |
|------|-----------|------------------|---|
| Navigation Accueil | Clic menu "Accueil" | Page Accueil | ✅ |
| Navigation Activités | Clic menu "Activités" | Page Dashboard | ✅ |
| Navigation Exercices | Clic menu "Exercices" | Page Exercises | ✅ |
| Navigation Paramètres | Clic menu "Paramètres" | Page Settings | ✅ |
| Page 404 | URL inexistante | Page NotFound | ✅ |
| Lien actif | Page courante | Lien surligné | ✅ |

## 5.2 Tests de validation

### Validation Redux

```javascript
// Test : Ajout d'activité met à jour le store
dispatch(addActivity({ 
  id: 1, 
  type: 'course', 
  duration: 30, 
  date: '2025-02-09' 
}));

const state = store.getState();
expect(state.fitTracker.activities).toHaveLength(1);
expect(state.fitTracker.activities[0].duration).toBe(30);
```

### Validation API

```javascript
// Test : fetchMotivationalAdvice retourne des données
const result = await fetchMotivationalAdvice();

expect(result.success).toBe(true);
expect(result.data).toHaveProperty('text');
expect(result.data.text).toBeTruthy();
```

### Validation localStorage

```javascript
// Test : Sauvegarde des données utilisateur
saveUserData({ activities: [], weeklyGoal: 300 });

const users = JSON.parse(localStorage.getItem('fittracker_users'));
expect(users['testuser'].data.weeklyGoal).toBe(300);
```

### Validation Routing

```javascript
// Test : Route 404 fonctionne
render(
  <Router>
    <Routes>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

expect(screen.getByText(/404/i)).toBeInTheDocument();
```

---

# 6. Conclusion

## 6.1 Bilan du projet

### Objectifs atteints

✅ **Objectifs pédagogiques**
- Maîtrise de React et ses hooks
- Gestion d'état Redux Toolkit
- SPA avec React Router
- Consommation d'APIs
- Validation de formulaires

✅ **Objectifs fonctionnels**
- Authentification multi-utilisateurs ✅
- Suivi temps réel des activités ✅
- Calcul IMC et objectifs personnalisés ✅
- Emails hebdomadaires automatiques ✅
- Interface responsive + dark mode ✅

### Points forts

1. **Architecture solide**
   - Code modulaire et réutilisable
   - Séparation des responsabilités claire
   - Services centralisés

2. **Expérience utilisateur**
   - Interface intuitive et moderne
   - Feedback visuel immédiat
   - Gestion d'erreur gracieuse
   - Dark mode complet

3. **Fonctionnalités avancées**
   - IMC avec recommandations intelligentes
   - Emails automatiques
   - Validation complexe
   - Modification de profil

4. **Qualité du code**
   - 100% commenté et documenté
   - Tests fonctionnels complets
   - Pas de code mort
   - Conventions respectées

### Difficultés rencontrées et solutions

| Difficulté | Impact | Solution | Leçon apprise |
|------------|--------|----------|---------------|
| Synchro Redux ↔ localStorage | Moyen | store.subscribe() | Toujours penser persistance |
| Barre progression figée | Élevé | Sélecteurs Redux | Importance des sélecteurs |
| Config EmailJS complexe | Moyen | Documentation + logs | UX de configuration |
| Validation croisée | Faible | Calcul vitesse | Validation métier |
| Code inutilisé | Faible | Audit régulier | Maintenabilité |

### Métriques du projet

**Code :**
- 📁 **Composants** : 7
- 📄 **Pages** : 6
- 🔧 **Services** : 5
- 📦 **Lignes de code** : ~3000
- 📝 **Commentaires** : ~500

**Fonctionnalités :**
- ✅ **Exigences de base** : 6/6 (100%)
- ⭐ **Fonctionnalités bonus** : 3

**Documentation :**
- 📚 **Fichiers Markdown** : 6
- 📄 **Pages documentation** : ~50

## 6.2 Perspectives d'évolution

### Court terme (Sprint 1-2)

**Améliorations UX**
- [ ] Animations de transition entre pages
- [ ] Toast notifications au lieu d'alert()
- [ ] Graphiques de progression (Chart.js)
- [ ] Export PDF des statistiques

**Nouvelles fonctionnalités**
- [ ] Objectifs multiples (poids, distance, calories)
- [ ] Statistiques mensuelles et annuelles
- [ ] Partage social des achievements
- [ ] Défis entre amis

### Moyen terme (Sprint 3-6)

**Backend & API**
- [ ] API REST avec Node.js/Express
- [ ] Base de données PostgreSQL
- [ ] Authentification JWT
- [ ] Synchronisation multi-device

**Fonctionnalités avancées**
- [ ] Intégration GPS pour tracker runs
- [ ] Import de données depuis Strava/Garmin
- [ ] Reconnaissance vocale pour ajout rapide
- [ ] IA pour coaching personnalisé

### Long terme (6+ mois)

**Application mobile**
- [ ] Version React Native
- [ ] Notifications push
- [ ] Mode hors ligne
- [ ] Apple Health / Google Fit integration

**Fonctionnalités premium**
- [ ] Plans d'entraînement personnalisés
- [ ] Vidéos d'exercices
- [ ] Consultation avec coachs
- [ ] Analyses avancées (VO2 max, zones cardio)

**Infrastructure**
- [ ] CI/CD avec GitHub Actions
- [ ] Tests automatisés (Jest, React Testing Library)
- [ ] Monitoring (Sentry)
- [ ] Analytics (Mixpanel)

## 6.3 Retour d'expérience

### Apprentissages techniques

**React & Hooks**
- ✅ Hooks simplifient vraiment la logique
- ⚠️ useEffect nécessite attention (dépendances)
- 💡 Custom hooks pour réutilisabilité

**Redux Toolkit**
- ✅ Réduit drastiquement le boilerplate
- ✅ DevTools essentiels pour debug
- 💡 Sélecteurs pour données dérivées

**Architecture**
- ✅ Services séparés = code maintenable
- ✅ Composants petits = réutilisables
- 💡 Toujours penser "séparation des responsabilités"

### Apprentissages méthodologiques

**Gestion de projet**
- ✅ Commencer par une architecture solide
- ✅ Itérations courtes et tests fréquents
- ⚠️ Ne pas sous-estimer la documentation

**Qualité du code**
- ✅ Commentaires et JSDoc dès le début
- ✅ Audit régulier du code
- 💡 Un code propre = maintenance facile

### Conseils pour futurs projets

1. **Commencer simple** : MVP d'abord, fonctionnalités après
2. **Tester régulièrement** : Pas attendre la fin
3. **Documenter au fur et à mesure** : Plus facile que tout à la fin
4. **Penser UX** : Feedback utilisateur à chaque action
5. **Rester organisé** : Structure claire dès le début

---

# Annexes

## Annexe A : Technologies utilisées

| Technologie | Version | Usage |
|-------------|---------|-------|
| React | 18.2.0 | Framework UI |
| Redux Toolkit | 1.9.7 | État global |
| React Redux | 8.1.3 | Bindings Redux |
| React Router | 6.20.0 | Navigation SPA |
| EmailJS | 3.11.0 | Envoi emails |

## Annexe B : Structure complète des fichiers

```
fittracker-project/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ActivitiesList.js
│   │   ├── ActivityForm.js
│   │   ├── AuthForm.js
│   │   ├── BMICalculator.js
│   │   ├── GoalSettings.js
│   │   ├── Navigation.js
│   │   └── ProgressBar.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── ExerciseDetail.js
│   │   ├── Exercises.js
│   │   ├── Home.js
│   │   ├── NotFound.js
│   │   └── SettingsPage.js
│   ├── services/
│   │   ├── apiService.js
│   │   ├── authService.js
│   │   ├── bmiService.js
│   │   ├── emailService.js
│   │   └── themeService.js
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   │       └── fitTrackerSlice.js
│   ├── styles/
│   │   └── App.css
│   ├── App.js
│   └── index.js
├── package.json
├── README.md
├── CHANGELOG.md
├── AUTHENTICATION.md
├── TECHNICAL_REQUIREMENTS.md
├── EMAILJS_BMI_FEATURES.md
├── TEST_EMAIL.md
└── DIAGNOSTIC_EMAIL.md
```

## Annexe C : Commandes utiles

```bash
# Développement
npm start                 # Démarrer en mode dev
npm test                  # Lancer les tests
npm run build            # Build production

# Maintenance
npm audit                # Vérifier vulnérabilités
npm audit fix           # Corriger vulnérabilités
npm outdated            # Packages obsolètes

# Git
git status              # État des changements
git add .               # Ajouter tous les fichiers
git commit -m "..."     # Commit avec message
git push                # Pousser vers remote
```

## Annexe D : Ressources et liens

**Documentation officielle**
- React : https://react.dev/
- Redux Toolkit : https://redux-toolkit.js.org/
- React Router : https://reactrouter.com/
- EmailJS : https://www.emailjs.com/docs/

**Tutoriels et guides**
- React Hooks : https://react.dev/reference/react
- Redux Fundamentals : https://redux.js.org/tutorials/fundamentals/
- CSS Dark Mode : https://css-tricks.com/dark-modes/

**Outils de développement**
- VS Code : https://code.visualstudio.com/
- React DevTools : https://react.dev/learn/react-developer-tools
- Redux DevTools : https://github.com/reduxjs/redux-devtools

---

**Fin du rapport technique**

*Document rédigé le 9 février 2025*  
*Version 1.0*  
*FitTracker v3.0.0*
