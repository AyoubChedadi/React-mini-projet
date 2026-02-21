# 💪 FitTracker - Suivi d'Activités Sportives

Application React moderne pour suivre vos activités sportives et atteindre vos objectifs hebdomadaires avec système d'authentification multi-utilisateurs, calcul d'IMC, résumé hebdomadaire par email et mode sombre.

## 🚀 Fonctionnalités

### Authentification & Gestion
- ✅ **Authentification** : Système de login/password sécurisé
- 👥 **Multi-utilisateurs** : Chaque utilisateur a ses propres données privées
- 🔐 **Session persistante** : Restez connecté après fermeture du navigateur
- ✏️ **Modification du profil** : Changez votre nom d'utilisateur et email

### Suivi d'activités
- 📊 **Barre de progression** hebdomadaire avec Redux (mise à jour en temps réel)
- 🎯 **Objectifs personnalisables**
- 📋 **Historique complet** des activités
- 🔄 **Réinitialisation** de l'historique en un clic
- 📱 **Interface responsive** et moderne

### Fonctionnalités avancées ⭐
- 🌓 **Mode Sombre/Clair** : Toggle pour changer le thème (sauvegardé)
- 💪 **Calcul IMC** : Indice de masse corporelle avec suggestions d'objectifs personnalisés
- 🎯 **Objectifs intelligents** : Recommandations basées sur votre IMC et niveau de forme
- 🏃 **Activités recommandées** : Exercices adaptés à votre profil
- ➕ **Ajout rapide d'exercices** : Cliquez pour ajouter à votre historique
- 📧 **Résumé hebdomadaire** : Envoi automatique par email (activable/désactivable)
- 📈 **Plan d'action** : Conseils personnalisés pour atteindre vos objectifs

## 🛠️ Technologies utilisées

- **React 18** - Library UI
- **Redux Toolkit** - Gestion d'état
- **React Redux** - Intégration Redux avec React
- **React Router** - Navigation SPA (5 routes)
- **EmailJS** - Envoi d'emails automatique
- **localStorage** - Stockage des comptes utilisateurs et thème
- **CSS3** - Styling moderne avec gradients et dark mode

## 📦 Installation

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm start

# Build pour la production
npm run build
```

## 🎯 Types d'activités

- 🏃 **Course à pied**
- 🚴 **Vélo**
- 🏊 **Natation**
- 💪 **Musculation**
- 🚶 **Marche**

**Note** : L'option Yoga a été supprimée dans cette version.

## 🆕 Changements Version 3.0

### Ajouts
- ✅ Mode Sombre/Clair avec toggle
- ✅ Modification du profil utilisateur
- ✅ Bouton de réinitialisation de l'historique
- ✅ Correction barre de progression (update en temps réel)

### Suppressions
- ❌ Yoga (activités et exercices)
- ❌ Notes dans le formulaire d'activités
- ❌ Intensité dans le formulaire d'activités
- ❌ Champ sexe dans le formulaire IMC (auto-rempli)

Voir [CHANGELOG.md](./CHANGELOG.md) pour les détails complets.

## ✅ Conformité Technique

Le projet respecte **100%** des exigences :

1. ✅ **React Router** : 5 routes (/, /dashboard, /exercises, /exercises/:id, /settings, *)
2. ✅ **Hooks** : useState, useEffect, useSelector, useDispatch
3. ✅ **Redux Toolkit** : Store + Slices complets
4. ✅ **API** : 3 APIs avec Loading/Error states
5. ✅ **Formulaire validé** : ActivityForm avec validation multi-règles
6. ✅ **Code modulaire** : Commenté et structuré

**+3 Fonctionnalités bonus :**
7. ✅ **EmailJS** : Résumé hebdomadaire automatique (activable/désactivable)
8. ✅ **IMC** : Calcul et objectifs personnalisés
9. ✅ **Dark Mode** : Thème sombre complet

## 📝 Documentation

- **README.md** : Vue d'ensemble (ce fichier)
- **CHANGELOG.md** : Historique des modifications
- **AUTHENTICATION.md** : Système d'authentification
- **TECHNICAL_REQUIREMENTS.md** : Conformité technique
- **EMAILJS_BMI_FEATURES.md** : EmailJS & IMC (guide complet)

## 📝 License

MIT

## 👨‍💻 Auteur

FitTracker Team
