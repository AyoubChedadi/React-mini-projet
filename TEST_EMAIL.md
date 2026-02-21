# 🧪 Guide de Test - EmailJS

## Mode TEST activé ✅

Le code a été configuré en **MODE TEST** pour vous permettre de tester l'envoi d'email immédiatement.

## 📋 Instructions de test

### Étape 1 : Configuration EmailJS (OBLIGATOIRE)

Avant de tester, vous **DEVEZ** configurer vos clés EmailJS :

1. Ouvrez le fichier : `src/services/emailService.js`

2. Remplacez ces lignes (lignes 13-15) :
```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';     // ← Remplacez
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';   // ← Remplacez
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';     // ← Remplacez
```

Par vos vraies clés EmailJS :
```javascript
const EMAILJS_SERVICE_ID = 'service_abc123';      // Votre ID
const EMAILJS_TEMPLATE_ID = 'template_xyz789';    // Votre ID
const EMAILJS_PUBLIC_KEY = 'AbC123XyZ456';        // Votre clé
```

**Comment obtenir ces clés ?**
- Allez sur https://www.emailjs.com/
- Créez un compte gratuit
- Suivez les instructions dans `EMAILJS_BMI_FEATURES.md`

### Étape 2 : Préparer le test

1. **Démarrez l'application** :
```bash
npm start
```

2. **Connectez-vous** avec votre compte (ou créez-en un)

3. **Vérifiez dans Paramètres** :
   - Que votre email est correct
   - Que le toggle "Résumé hebdomadaire" est **ACTIVÉ** ✅

4. **Ajoutez quelques activités** (optionnel mais recommandé) :
   - Allez dans Activités
   - Ajoutez 2-3 activités
   - Cela permettra de tester avec des données réelles

### Étape 3 : Lancer le test

**Option A : Rechargez la page**
- Appuyez sur `F5` ou `Ctrl+R` (Windows/Linux)
- Appuyez sur `Cmd+R` (Mac)
- L'email sera envoyé automatiquement !

**Option B : Reconnectez-vous**
- Déconnectez-vous
- Reconnectez-vous
- L'email sera envoyé automatiquement !

### Étape 4 : Vérifier l'envoi

#### Dans la Console du navigateur :
Ouvrez la console (`F12` → onglet Console) et cherchez :

✅ **Succès :**
```
📧 Envoi de l'email en cours...
📊 Données de l'email: { email: "...", activités: X, ... }
✅ Email hebdomadaire envoyé avec succès
```

❌ **Erreur :**
```
❌ Erreur envoi email: [message d'erreur]
```

#### Alerte navigateur :
- **Succès** : `✅ Email de test envoyé ! Vérifiez votre boîte mail`
- **Erreur** : `❌ Erreur : [message]`

#### Dans votre boîte mail :
- Vérifiez votre inbox
- Cherchez un email de votre service EmailJS
- Sujet : "Résumé hebdomadaire FitTracker"

### Étape 5 : Désactiver le mode test

**IMPORTANT** : Après vos tests, désactivez le mode test !

Ouvrez `src/App.js` (ligne ~73) et changez :
```javascript
const TEST_MODE = true;   // ← Mode test
```

En :
```javascript
const TEST_MODE = false;  // ← Mode production
```

Cela empêchera l'envoi d'email à chaque rechargement de page.

## 🐛 Dépannage

### L'email n'est pas envoyé

#### 1. Vérifiez la configuration EmailJS
```javascript
// Dans emailService.js, vérifiez que vous avez remplacé :
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';  // ❌ À changer
```

#### 2. Vérifiez le toggle email
- Allez dans Paramètres
- Le toggle doit être **VERT** (activé)

#### 3. Vérifiez la console
- Ouvrez la console (`F12`)
- Cherchez les messages d'erreur
- Message typique : `⚠️ EmailJS n'est pas configuré`

#### 4. Vérifiez votre compte EmailJS
- Limite gratuite : 200 emails/mois
- Vérifiez que vous n'avez pas dépassé la limite

### L'email est envoyé mais je ne le reçois pas

#### 1. Vérifiez votre boîte spam
- Cherchez dans les courriers indésirables

#### 2. Vérifiez l'email enregistré
- Paramètres → Informations du compte
- L'email doit être correct

#### 3. Vérifiez EmailJS Dashboard
- Connectez-vous à https://www.emailjs.com/
- Vérifiez les logs d'envoi
- Vérifiez le statut de votre service

## 📊 Exemple de console en mode test

```
📧 Envoi de l'email en cours...
📊 Données de l'email: {
  email: "test@example.com",
  activités: 3,
  minutes: 150,
  objectif: 300
}
✅ Email hebdomadaire envoyé avec succès
```

## ✅ Checklist de test

- [ ] EmailJS configuré (service, template, clé publique)
- [ ] Application démarrée (`npm start`)
- [ ] Connecté avec un compte
- [ ] Email correct dans Paramètres
- [ ] Toggle email activé (vert)
- [ ] Quelques activités ajoutées (optionnel)
- [ ] Page rechargée (`F5`)
- [ ] Console vérifiée (messages de log)
- [ ] Boîte mail vérifiée
- [ ] Mode test désactivé après tests

## 🔄 Retour en mode production

**N'oubliez pas** de passer en mode production après vos tests :

```javascript
// src/App.js, ligne ~73
const TEST_MODE = false;  // ✅ Mode production
```

En mode production, l'email sera envoyé **automatiquement chaque dimanche à 20h00**.

## 📞 Besoin d'aide ?

Consultez la documentation complète :
- `EMAILJS_BMI_FEATURES.md` - Guide complet EmailJS
- `README.md` - Vue d'ensemble du projet
- https://www.emailjs.com/docs/ - Documentation EmailJS officielle
