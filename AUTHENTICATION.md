# 🔐 Documentation - Système d'Authentification

## Vue d'ensemble

FitTracker utilise un **système d'authentification multi-utilisateurs** avec login et mot de passe. Chaque utilisateur possède ses propres données privées et sécurisées.

## Architecture

### 1. Service d'Authentification (`src/services/authService.js`)

Le service gère toutes les opérations d'authentification :

#### Fonctions Principales

```javascript
// Inscription
register(username, password) → { success, message }

// Connexion
login(username, password) → { success, message, user }

// Déconnexion
logout() → void

// Utilisateur actuel
getCurrentUser() → { username, data } | null

// Vérifier l'authentification
isAuthenticated() → boolean

// Sauvegarder les données utilisateur
saveUserData(data) → boolean

// Supprimer le compte
deleteAccount() → boolean
```

### 2. Stockage des Données

Les données sont stockées dans **localStorage** avec cette structure :

```javascript
// Clé : 'fittracker_users'
{
  "user1": {
    "password": "hash_du_mot_de_passe",
    "createdAt": "2024-02-07T10:00:00.000Z",
    "data": {
      "activities": [...],
      "weeklyGoal": 300
    }
  },
  "user2": {
    // Données de user2
  }
}

// Clé : 'fittracker_current_user'
"user1" // Nom de l'utilisateur connecté
```

### 3. Sécurité du Mot de Passe

**Hash Simple** (pour la démo) :
```javascript
const hashPassword = (password) => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString();
};
```

⚠️ **IMPORTANT** : Ce hash est pour la démo uniquement. En production, utilisez **bcrypt** ou **argon2** côté serveur.

## Flux d'Authentification

### Inscription

1. L'utilisateur remplit le formulaire d'inscription
2. Validation :
   - Username ≥ 3 caractères
   - Password ≥ 6 caractères
   - Username unique
3. Création du compte avec hash du mot de passe
4. Stockage dans localStorage
5. Message de succès → basculement vers connexion

### Connexion

1. L'utilisateur entre ses identifiants
2. Vérification du username et du hash du password
3. Si correct :
   - Stockage de l'utilisateur actuel
   - Chargement de ses données dans Redux
   - Affichage de l'application
4. Si incorrect : message d'erreur

### Session

- La session persiste tant que l'utilisateur ne se déconnecte pas
- Même après fermeture du navigateur
- Restauration automatique au rechargement de la page

### Déconnexion

1. Suppression de l'utilisateur actuel du localStorage
2. Nettoyage du state Redux
3. Retour à l'écran de connexion

## Composants

### AuthForm (`src/components/AuthForm.js`)

Composant de connexion/inscription avec :
- **Onglets** pour basculer entre connexion et inscription
- **Validation** en temps réel
- **Messages d'erreur/succès**
- **Instructions** pour les nouveaux utilisateurs

### App (`src/App.js`)

Gestion de l'authentification :
```javascript
const [isAuthenticated, setIsAuthenticated] = useState(false);
const [currentUser, setCurrentUser] = useState(null);

// Vérification au chargement
useEffect(() => {
  const user = getCurrentUser();
  if (user) {
    setIsAuthenticated(true);
    dispatch(loadUserData(user.data));
  }
}, []);
```

### Settings (`src/components/Settings.js`)

Options de compte :
- **Affichage** du nom d'utilisateur
- **Export** des données personnelles
- **Déconnexion**
- **Suppression** du compte

## Redux Integration

### Nouvelle Action : loadUserData

```javascript
loadUserData: (state, action) => {
  state.activities = action.payload.activities || [];
  state.weeklyGoal = action.payload.weeklyGoal || 300;
}
```

### Sauvegarde Automatique

```javascript
// Dans App.js
useEffect(() => {
  if (!isAuthenticated) return;

  const unsubscribe = store.subscribe(() => {
    const state = store.getState();
    saveUserData(state.fitTracker); // Sauvegarde à chaque changement
  });

  return () => unsubscribe();
}, [isAuthenticated]);
```

## Règles de Validation

### Nom d'utilisateur
- ✅ Minimum 3 caractères
- ✅ Doit être unique
- ✅ Sensible à la casse

### Mot de passe
- ✅ Minimum 6 caractères
- ⚠️ Pas de règles de complexité (pour la démo)

## Fonctionnalités

### ✅ Multi-utilisateurs
- Plusieurs utilisateurs peuvent créer des comptes
- Chaque utilisateur a ses propres données
- Les données sont isolées et privées

### ✅ Persistance de Session
- La session persiste après fermeture du navigateur
- Reconnexion automatique
- Pas besoin de se reconnecter à chaque visite

### ✅ Export de Données
- Chaque utilisateur peut exporter ses propres données
- Format JSON avec username inclus

### ✅ Suppression de Compte
- Option pour supprimer définitivement son compte
- Confirmation requise
- Suppression de toutes les données associées

## Sécurité

### ⚠️ Limitations (Démo)

Cette implémentation est pour **démonstration uniquement** :

❌ Hash simple (pas cryptographiquement sécurisé)  
❌ Stockage côté client (accessible via DevTools)  
❌ Pas de protection contre les attaques brute-force  
❌ Pas de vérification d'email  
❌ Pas de récupération de mot de passe  

### ✅ Pour la Production

Pour une application réelle, vous devriez :

1. **Backend sécurisé** avec API REST ou GraphQL
2. **Bcrypt/Argon2** pour hasher les mots de passe
3. **JWT** ou sessions pour l'authentification
4. **HTTPS** obligatoire
5. **Rate limiting** pour prévenir les attaques
6. **Validation** côté serveur
7. **Authentification à deux facteurs** (2FA)
8. **Récupération de mot de passe** par email

### Exemple Backend (Node.js/Express)

```javascript
// Avec bcrypt pour hasher le mot de passe
const bcrypt = require('bcrypt');

// Inscription
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  
  // Hasher le mot de passe
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Sauvegarder dans la base de données
  await db.users.create({
    username,
    password: hashedPassword
  });
  
  res.json({ success: true });
});

// Connexion
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  
  const user = await db.users.findOne({ username });
  
  // Vérifier le mot de passe
  const valid = await bcrypt.compare(password, user.password);
  
  if (valid) {
    // Générer un JWT token
    const token = jwt.sign({ userId: user.id }, SECRET_KEY);
    res.json({ success: true, token });
  } else {
    res.status(401).json({ success: false });
  }
});
```

## Tests

### Créer un Compte de Test

1. Lancez l'application
2. Cliquez sur "Inscription"
3. Entrez :
   - Username : `demo`
   - Password : `demo123`
4. Cliquez sur "Créer un compte"
5. Connectez-vous avec ces identifiants

### Tester Multi-utilisateurs

1. Créez un compte `user1` / `password1`
2. Ajoutez des activités
3. Déconnectez-vous
4. Créez un compte `user2` / `password2`
5. Ajoutez d'autres activités
6. Vérifiez que les données sont séparées

### Vérifier dans localStorage

**Chrome/Firefox DevTools :**
1. F12 → Application/Stockage → Local Storage
2. Voir les clés :
   - `fittracker_users` : Tous les utilisateurs
   - `fittracker_current_user` : Utilisateur connecté

## FAQ

**Q: Les mots de passe sont-ils sécurisés ?**  
R: Non, cette implémentation utilise un hash simple pour la démo. En production, utilisez bcrypt avec un backend.

**Q: Puis-je récupérer mon mot de passe oublié ?**  
R: Non, cette fonctionnalité nécessite un backend avec envoi d'emails. Vous devrez créer un nouveau compte.

**Q: Combien d'utilisateurs peuvent s'inscrire ?**  
R: Techniquement illimité, mais limité par l'espace localStorage (~5-10 MB).

**Q: Les données sont-elles synchronisées entre navigateurs ?**  
R: Non, localStorage est spécifique à chaque navigateur. Pour synchroniser, il faut un backend.

**Q: Puis-je voir les données d'autres utilisateurs ?**  
R: Non via l'interface, mais comme tout est stocké dans localStorage, quelqu'un avec accès aux DevTools pourrait techniquement les voir.

**Q: Comment migrer vers un vrai backend ?**  
R: Remplacez les fonctions dans `authService.js` par des appels API (fetch/axios) vers votre serveur.

## Migration vers API

Pour connecter à un vrai backend :

```javascript
// authService.js
export const login = async (username, password) => {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Stocker le token JWT
      localStorage.setItem('token', data.token);
      return { success: true, user: data.user };
    }
    
    return { success: false, message: data.message };
  } catch (error) {
    return { success: false, message: 'Erreur de connexion' };
  }
};
```

## Résumé

✅ **Système d'authentification complet** avec login/password  
✅ **Multi-utilisateurs** avec données privées  
✅ **Session persistante** après fermeture du navigateur  
✅ **Export de données** personnelles  
✅ **Suppression de compte** sécurisée  

⚠️ **Pour démo uniquement** - Utilisez un vrai backend en production !

---

**Note** : Cette implémentation est parfaite pour apprendre React, Redux et l'authentification, mais nécessite un backend sécurisé pour une utilisation réelle. 🔐
