# 🔍 Diagnostic EmailJS - Résolution de l'erreur

## ❌ Erreur : "Impossible d'envoyer l'email"

Cette erreur signifie généralement que la configuration EmailJS n'est pas correcte.

## 📋 Checklist de diagnostic

### 1️⃣ Vérifier la console du navigateur

Ouvrez la console (`F12` → onglet Console) et cherchez les messages détaillés :

```
📧 Configuration EmailJS:
   SERVICE_ID: service_xxxxx
   TEMPLATE_ID: template_xxxxx
   PUBLIC_KEY: AbC123XyZ4...
   Destinataire: votre@email.com
```

**Vérifiez que :**
- ✅ Les IDs ne sont PAS `YOUR_SERVICE_ID` ou `YOUR_TEMPLATE_ID`
- ✅ Les IDs correspondent à ceux de votre compte EmailJS
- ✅ L'email destinataire est correct

### 2️⃣ Vérifier votre configuration EmailJS

#### Ouvrez `src/services/emailService.js` (lignes 13-15)

**❌ Configuration par défaut (NE FONCTIONNE PAS) :**
```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
```

**✅ Configuration correcte (exemple) :**
```javascript
const EMAILJS_SERVICE_ID = 'service_abc123';
const EMAILJS_TEMPLATE_ID = 'template_xyz789';
const EMAILJS_PUBLIC_KEY = 'AbC123XyZ456';
```

### 3️⃣ Obtenir vos clés EmailJS

#### A. Créer un compte EmailJS

1. Allez sur **https://www.emailjs.com/**
2. Cliquez sur **"Sign Up"** (gratuit)
3. Vérifiez votre email
4. Connectez-vous

#### B. Créer un service email

1. Dans le dashboard, cliquez sur **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Choisissez votre fournisseur :
   - **Gmail** (recommandé si vous avez Gmail)
   - Outlook
   - Yahoo
   - Autre
4. Suivez les instructions de connexion
5. **Copiez le SERVICE_ID** affiché (ex: `service_abc123`)

#### C. Créer un template email

1. Cliquez sur **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Donnez un nom : `fittracker_weekly_summary`
4. Dans l'éditeur, utilisez ce template :

**Subject:**
```
Résumé hebdomadaire FitTracker - {{week_start}}
```

**Content:**
```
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

5. Cliquez sur **"Save"**
6. **Copiez le TEMPLATE_ID** affiché (ex: `template_xyz789`)

#### D. Obtenir la clé publique

1. Cliquez sur **"Account"** (en haut à droite)
2. Allez dans **"General"**
3. Scrollez jusqu'à **"Public Key"**
4. **Copiez la clé publique** (ex: `AbC123XyZ456`)

### 4️⃣ Mettre à jour le code

Ouvrez `src/services/emailService.js` et remplacez les lignes 13-15 :

```javascript
const EMAILJS_SERVICE_ID = 'service_abc123';      // ← VOTRE SERVICE_ID
const EMAILJS_TEMPLATE_ID = 'template_xyz789';    // ← VOTRE TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = 'AbC123XyZ456';        // ← VOTRE PUBLIC_KEY
```

**⚠️ ATTENTION :**
- Respectez les apostrophes simples `'...'`
- Pas d'espaces avant/après
- Pas de points-virgules manquants

### 5️⃣ Tester à nouveau

1. **Sauvegardez** le fichier `emailService.js`
2. **Rechargez** la page dans le navigateur (`F5`)
3. Si l'app ne recharge pas automatiquement, arrêtez et redémarrez :
   ```bash
   Ctrl+C
   npm start
   ```
4. **Reconnectez-vous** à l'application
5. L'email devrait être envoyé !

## 🔍 Messages d'erreur spécifiques

### "Service ou Template EmailJS introuvable"
- ❌ Votre SERVICE_ID ou TEMPLATE_ID est incorrect
- ✅ Vérifiez les IDs dans votre dashboard EmailJS
- ✅ Copiez-collez les IDs (ne les tapez pas manuellement)

### "Clé publique EmailJS invalide"
- ❌ Votre PUBLIC_KEY est incorrecte
- ✅ Vérifiez dans Account → General → Public Key
- ✅ Copiez la clé complète

### "Erreur réseau"
- ❌ Pas de connexion internet
- ❌ Firewall bloque EmailJS
- ✅ Vérifiez votre connexion
- ✅ Essayez de désactiver temporairement votre VPN

### "EmailJS non configuré"
- ❌ Vous n'avez pas remplacé les valeurs par défaut
- ✅ Vérifiez que vous avez bien modifié `emailService.js`
- ✅ Les IDs ne doivent PAS contenir "YOUR_"

## 📊 Exemple de console RÉUSSIE

```
📧 Envoi de l'email en cours...
📧 Configuration EmailJS:
   SERVICE_ID: service_abc123
   TEMPLATE_ID: template_xyz789
   PUBLIC_KEY: AbC123XyZ4...
   Destinataire: test@example.com
📋 Paramètres de l'email: {...}
🚀 Envoi en cours vers EmailJS...
✅ Réponse EmailJS: {status: 200, text: "OK"}
✅ Email hebdomadaire envoyé avec succès
```

## 🆘 Toujours bloqué ?

### Vérifiez votre compte EmailJS

1. Connectez-vous à https://www.emailjs.com/
2. Allez dans **"Dashboard"**
3. Vérifiez :
   - ✅ Votre service est **"Active"** (pas "Disabled")
   - ✅ Votre template existe
   - ✅ Vous n'avez pas dépassé la limite (200 emails/mois gratuit)

### Testez directement dans EmailJS

1. Allez dans **"Email Templates"**
2. Cliquez sur votre template
3. Cliquez sur **"Test it"**
4. Remplissez les variables
5. Envoyez un test
6. Si ça ne marche pas ici, le problème vient de votre configuration EmailJS

### Vérifiez votre email

1. Allez dans **Paramètres** de FitTracker
2. Vérifiez que votre email est correct
3. Essayez avec un autre email

## 📸 Captures d'écran utiles

Voici les éléments à copier dans EmailJS :

```
Dashboard EmailJS → Email Services → [Votre Service]
  → Copiez le "Service ID" 📋

Dashboard EmailJS → Email Templates → [Votre Template]
  → Copiez le "Template ID" 📋

Dashboard EmailJS → Account → General
  → Copiez la "Public Key" 📋
```

## ✅ Configuration finale vérifiée

Une fois configuré, votre `emailService.js` devrait ressembler à :

```javascript
// Ligne 13-15 de emailService.js
const EMAILJS_SERVICE_ID = 'service_abc123';      // Vos vraies valeurs
const EMAILJS_TEMPLATE_ID = 'template_xyz789';    // Pas de "YOUR_"
const EMAILJS_PUBLIC_KEY = 'AbC123XyZ456';        // Vos clés réelles
```

**Si vous voyez encore "YOUR_SERVICE_ID", c'est ça le problème !**
