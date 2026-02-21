# 📧💪 Nouvelles Fonctionnalités - EmailJS & IMC

## Vue d'ensemble

Deux nouvelles fonctionnalités majeures ont été ajoutées au projet FitTracker :

1. **📧 Résumé hebdomadaire par email** (EmailJS)
2. **💪 Calcul IMC et objectifs personnalisés**

---

## 1. 📧 Résumé Hebdomadaire par Email (EmailJS)

### Description
Cette fonctionnalité permet à l'utilisateur de recevoir un email récapitulatif de ses activités de la semaine, incluant :
- Nombre d'activités réalisées
- Total de minutes d'exercice
- Progression vers l'objectif
- Minutes restantes pour atteindre l'objectif
- Message motivationnel personnalisé

### Architecture

#### Services
**Fichier :** `src/services/emailService.js`

Fonctions principales :
```javascript
// Initialisation d'EmailJS
initEmailJS()

// Envoi du résumé hebdomadaire
sendWeeklySummary({
  userEmail,
  username,
  weekActivities,
  totalMinutes,
  weeklyGoal,
  remainingMinutes
})

// Vérifier la configuration
isEmailJSConfigured()

// Planifier l'envoi automatique (dimanche 20h)
scheduleWeeklySummary(userData)
```

#### Composant
**Fichier :** `src/components/WeeklySummary.js`

Fonctionnalités :
- ✅ Formulaire de saisie d'email
- ✅ Affichage des statistiques de la semaine
- ✅ Aperçu du contenu de l'email
- ✅ Gestion des états Loading/Error
- ✅ Validation de l'email
- ✅ Instructions de configuration

### Configuration EmailJS

#### Étape 1 : Créer un compte EmailJS
1. Allez sur https://www.emailjs.com/
2. Créez un compte gratuit
3. Vérifiez votre email

#### Étape 2 : Configurer un service email
1. Dans le dashboard EmailJS, allez dans "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez votre fournisseur (Gmail, Outlook, etc.)
4. Suivez les instructions pour connecter votre compte
5. Notez votre **SERVICE_ID** (ex: `service_abc123`)

#### Étape 3 : Créer un template email
1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. Utilisez ce template :

```html
Subject: Résumé hebdomadaire FitTracker - {{week_start}}

Bonjour {{to_name}},

Voici votre résumé d'activités de la semaine :

📅 Période : {{week_start}} - {{week_end}}

📊 Statistiques :
━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Activités réalisées : {{total_activities}}
• Minutes d'exercice : {{total_minutes}} min
• Objectif hebdomadaire : {{weekly_goal}} min
• Progression : {{progress_percentage}}%
• {{status}}

📋 Détails de vos activités :
━━━━━━━━━━━━━━━━━━━━━━━━━━━
{{activities_list}}

💡 Message motivationnel :
━━━━━━━━━━━━━━━━━━━━━━━━━━━
{{motivational_message}}

Continuez vos efforts ! 💪

Cordialement,
L'équipe FitTracker
```

4. Sauvegardez et notez votre **TEMPLATE_ID** (ex: `template_xyz789`)

#### Étape 4 : Obtenir la clé publique
1. Allez dans "Account" → "General"
2. Copiez votre **Public Key** (ex: `AbC123XyZ456`)

#### Étape 5 : Configurer l'application
Ouvrez `src/services/emailService.js` et remplacez :

```javascript
const EMAILJS_SERVICE_ID = 'service_abc123'; // Votre SERVICE_ID
const EMAILJS_TEMPLATE_ID = 'template_xyz789'; // Votre TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = 'AbC123XyZ456'; // Votre Public Key
```

### Utilisation

#### Dans l'application
1. Allez dans le **Tableau de Bord**
2. Scrollez jusqu'à la section **"Résumé Hebdomadaire par Email"**
3. Entrez votre adresse email
4. Cliquez sur **"📧 Envoyer le résumé"**
5. Consultez votre boîte mail !

#### Envoi automatique (optionnel)
Pour activer l'envoi automatique chaque dimanche à 20h :

```javascript
// Dans App.js ou Dashboard.js
import { scheduleWeeklySummary } from './services/emailService';

useEffect(() => {
  if (isAuthenticated) {
    const cleanup = scheduleWeeklySummary({
      userEmail: 'user@example.com',
      username: currentUser.username,
      // ... autres données
    });
    
    return cleanup; // Nettoyage à la déconnexion
  }
}, [isAuthenticated]);
```

### Paramètres de l'email

Le template EmailJS reçoit ces variables :

| Variable | Type | Description |
|----------|------|-------------|
| `to_email` | string | Email du destinataire |
| `to_name` | string | Nom de l'utilisateur |
| `week_start` | string | Date de début (lundi) |
| `week_end` | string | Date de fin (dimanche) |
| `total_activities` | number | Nombre d'activités |
| `total_minutes` | number | Total de minutes |
| `weekly_goal` | number | Objectif hebdomadaire |
| `remaining_minutes` | number | Minutes restantes |
| `progress_percentage` | number | % de progression |
| `status` | string | "Objectif atteint" ou minutes restantes |
| `activities_list` | string | Liste formatée des activités |
| `motivational_message` | string | Message motivationnel |

### Limitations du plan gratuit EmailJS
- ✅ 200 emails/mois
- ✅ 1 service email
- ✅ Templates illimités

Pour plus : https://www.emailjs.com/pricing/

---

## 2. 💪 Calcul IMC et Objectifs Personnalisés

### Description
Cette fonctionnalité permet à l'utilisateur de :
- Calculer son IMC (Indice de Masse Corporelle)
- Obtenir sa catégorie de poids (insuffisance, normal, surpoids, obésité)
- Recevoir un objectif d'activité personnalisé selon son IMC
- Connaître son poids idéal
- Obtenir un plan d'action détaillé
- Voir les activités recommandées pour son profil

### Architecture

#### Service
**Fichier :** `src/services/bmiService.js`

Fonctions principales :
```javascript
// Calculer l'IMC
calculateBMI(weight, height) // IMC = poids / taille²

// Obtenir la catégorie
getBMICategory(bmi) // insuffisance, normal, surpoids, obésité

// Suggérer un objectif
suggestWeeklyGoal(bmi, fitnessLevel)

// Calculer le poids idéal
calculateIdealWeight(height, gender)

// Générer un plan d'action
generateActionPlan(currentWeight, targetWeight, weeklyGoal)
```

#### Composant
**Fichier :** `src/components/BMICalculator.js`

Fonctionnalités :
- ✅ Formulaire de saisie (poids, taille, sexe, niveau)
- ✅ Validation des données
- ✅ Affichage de l'IMC avec échelle visuelle
- ✅ Catégorie de poids colorée
- ✅ Poids idéal et fourchette normale
- ✅ Objectif suggéré avec répartition
- ✅ Activités recommandées
- ✅ Plan d'action personnalisé
- ✅ Bouton pour appliquer l'objectif suggéré

### Calcul de l'IMC

#### Formule
```
IMC = Poids (kg) / Taille² (m²)
```

#### Catégories OMS
| IMC | Catégorie | Couleur | Icône |
|-----|-----------|---------|-------|
| < 18.5 | Insuffisance pondérale | Bleu | 📉 |
| 18.5 - 24.9 | Poids normal | Vert | ✅ |
| 25.0 - 29.9 | Surpoids | Orange | ⚠️ |
| ≥ 30.0 | Obésité | Rouge | 🚨 |

### Suggestion d'objectifs

#### Logique de calcul

L'objectif suggéré prend en compte :
1. **L'IMC** : Base de calcul
2. **Le niveau de forme** : Multiplicateur
3. **Les recommandations OMS** : 150 min/semaine minimum

#### Objectifs par catégorie

```javascript
Insuffisance pondérale:
  Base: 120 min/semaine
  Intensité: Légère à modérée
  Focus: Renforcement musculaire

Poids normal:
  Base: 150 min/semaine
  Intensité: Modérée
  Focus: Maintien et équilibre

Surpoids:
  Base: 200 min/semaine
  Intensité: Modérée à intense
  Focus: Cardio et perte de poids

Obésité:
  Base: 180 min/semaine
  Intensité: Légère à modérée
  Focus: Faible impact, progression douce
```

#### Ajustement selon le niveau

| Niveau | Multiplicateur |
|--------|----------------|
| Débutant | 0.7x |
| Intermédiaire | 1.0x |
| Avancé | 1.3x |

**Exemple :**
```
Utilisateur surpoids, niveau débutant:
Base = 200 min
Ajusté = 200 × 0.7 = 140 min/semaine
```

### Activités recommandées

#### Par catégorie d'IMC

**Insuffisance pondérale :**
- 💪 Musculation légère
- 🧘 Yoga
- 🚶 Marche rapide
- 🏊 Natation douce

**Poids normal :**
- 🏃 Course à pied
- 🚴 Vélo
- 🏊 Natation
- 💪 Musculation
- ⚽ Sports collectifs

**Surpoids :**
- 🚶 Marche rapide
- 🏊 Natation
- 🚴 Vélo
- 🏋️ Elliptique
- 💧 Aquagym

**Obésité :**
- 🚶 Marche
- 🏊 Natation (zéro impact)
- 🚴 Vélo d'appartement
- 💧 Aquagym
- 🧘 Yoga adapté

### Poids idéal

#### Formule de Lorentz

**Homme :**
```
Poids idéal = Taille - 100 - ((Taille - 150) / 4)
```

**Femme :**
```
Poids idéal = Taille - 100 - ((Taille - 150) / 2.5)
```

#### Fourchette normale
Basée sur l'IMC 18.5 - 25 :
```
Min = 18.5 × Taille²
Max = 25 × Taille²
```

### Plan d'action

Si la différence de poids > 2 kg, un plan d'action est généré :

#### Perte de poids
- Objectif : 0.5-1 kg/semaine
- Déficit calorique : 500 kcal/jour
- Conseils nutritionnels
- Conseils d'activité

#### Prise de poids
- Objectif : 0.5 kg/semaine
- Surplus calorique progressif
- Focus musculation
- Conseils alimentaires

### Utilisation

#### Dans l'application
1. Allez dans le **Tableau de Bord**
2. Section **"Calcul IMC & Objectifs Personnalisés"**
3. Remplissez le formulaire :
   - Poids (kg)
   - Taille (cm)
   - Sexe
   - Niveau d'activité actuel
4. Cliquez sur **"📊 Calculer mon IMC"**
5. Consultez vos résultats détaillés
6. Cliquez sur **"✅ Appliquer cet objectif"** pour mettre à jour votre objectif hebdomadaire

### Intégration Redux

Le bouton "Appliquer cet objectif" dispatch une action Redux :

```javascript
const handleApplyGoal = () => {
  dispatch(setWeeklyGoal(suggestion.weeklyGoal));
};
```

L'objectif est automatiquement :
- ✅ Sauvegardé dans Redux
- ✅ Reflété dans la barre de progression
- ✅ Utilisé pour les calculs de progression
- ✅ Persisté dans localStorage (par utilisateur)

### Validation

Le formulaire valide :
- ✅ Poids > 0 et < 300 kg
- ✅ Taille entre 100 et 250 cm
- ✅ Données réalistes

### Avertissements

L'application affiche :
- ⚠️ L'IMC est un indicateur, pas une mesure absolue
- ⚠️ Il ne prend pas en compte la masse musculaire
- ⚠️ Consultez un professionnel pour un suivi personnalisé
- ⚠️ Basé sur les recommandations de l'OMS

---

## Installation des dépendances

```bash
npm install @emailjs/browser
```

## Fichiers créés

```
src/
├── services/
│   ├── emailService.js        # Service EmailJS
│   └── bmiService.js           # Service calcul IMC
├── components/
│   ├── WeeklySummary.js        # Composant email
│   └── BMICalculator.js        # Composant IMC
└── pages/
    └── Dashboard.js            # ✨ Mis à jour

package.json                    # ✨ @emailjs/browser ajouté
```

## Tests recommandés

### EmailJS
1. ✅ Configurer EmailJS avec vos clés
2. ✅ Entrer un email valide
3. ✅ Vérifier la réception de l'email
4. ✅ Tester avec 0 activité (désactivé)
5. ✅ Tester avec plusieurs activités

### IMC
1. ✅ Calculer avec poids/taille normaux
2. ✅ Tester chaque catégorie (insuffisance, normal, surpoids, obésité)
3. ✅ Changer le niveau de forme (débutant, intermédiaire, avancé)
4. ✅ Appliquer l'objectif suggéré
5. ✅ Vérifier la mise à jour dans Redux
6. ✅ Tester la validation (valeurs négatives, hors limites)

---

## Résumé

✅ **EmailJS configuré** pour envoi d'emails hebdomadaires  
✅ **Calcul IMC** avec catégorisation OMS  
✅ **Objectifs personnalisés** selon l'IMC et le niveau  
✅ **Activités recommandées** adaptées au profil  
✅ **Plan d'action** pour atteindre le poids idéal  
✅ **Intégration Redux** pour appliquer les objectifs  
✅ **Validation complète** des formulaires  
✅ **Documentation exhaustive** incluse  

Les deux fonctionnalités sont **production-ready** et respectent toutes les exigences techniques du projet ! 🎉
