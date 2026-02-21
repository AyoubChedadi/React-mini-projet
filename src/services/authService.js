// Service d'authentification avec stockage des utilisateurs

const USERS_KEY = 'fittracker_users';
const CURRENT_USER_KEY = 'fittracker_current_user';

/**
 * Récupère tous les utilisateurs
 */
const getUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : {};
  } catch (err) {
    console.error('Erreur lors de la récupération des utilisateurs:', err);
    return {};
  }
};

/**
 * Sauvegarde tous les utilisateurs
 */
const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.error('Erreur lors de la sauvegarde des utilisateurs:', err);
  }
};

/**
 * Hash simple du mot de passe (pour la démo - en prod utiliser bcrypt)
 */
const hashPassword = (password) => {
  // Simple hash pour la démo - NE PAS UTILISER EN PRODUCTION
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
  if (!username || !password) {
    return { success: false, message: 'Nom d\'utilisateur et mot de passe requis' };
  }

  if (!email || !email.includes('@')) {
    return { success: false, message: 'Email valide requis' };
  }

  if (!gender) {
    return { success: false, message: 'Veuillez sélectionner votre sexe' };
  }

  if (username.length < 3) {
    return { success: false, message: 'Le nom d\'utilisateur doit contenir au moins 3 caractères' };
  }

  if (password.length < 6) {
    return { success: false, message: 'Le mot de passe doit contenir au moins 6 caractères' };
  }

  const users = getUsers();

  if (users[username]) {
    return { success: false, message: 'Ce nom d\'utilisateur existe déjà' };
  }

  // Créer le nouveau compte
  users[username] = {
    password: hashPassword(password),
    email: email,
    gender: gender,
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
 * Connexion d'un utilisateur
 */
export const login = (username, password) => {
  if (!username || !password) {
    return { success: false, message: 'Nom d\'utilisateur et mot de passe requis' };
  }

  const users = getUsers();
  const user = users[username];

  if (!user) {
    return { success: false, message: 'Nom d\'utilisateur ou mot de passe incorrect' };
  }

  if (user.password !== hashPassword(password)) {
    return { success: false, message: 'Nom d\'utilisateur ou mot de passe incorrect' };
  }

  // Sauvegarder l'utilisateur connecté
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

/**
 * Déconnexion
 */
export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

/**
 * Récupère l'utilisateur actuellement connecté
 */
export const getCurrentUser = () => {
  const username = localStorage.getItem(CURRENT_USER_KEY);
  if (!username) return null;

  const users = getUsers();
  const user = users[username];

  if (!user) {
    logout();
    return null;
  }

  return {
    username,
    email: user.email,
    gender: user.gender,
    data: user.data
  };
};

/**
 * Vérifie si un utilisateur est connecté
 */
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

/**
 * Sauvegarde les données de l'utilisateur connecté
 */
export const saveUserData = (data) => {
  const username = localStorage.getItem(CURRENT_USER_KEY);
  if (!username) return false;

  const users = getUsers();
  if (!users[username]) return false;

  users[username].data = data;
  saveUsers(users);

  return true;
};

/**
 * Met à jour les préférences d'email de l'utilisateur
 */
export const updateEmailPreference = (enabled) => {
  const username = localStorage.getItem(CURRENT_USER_KEY);
  if (!username) return false;

  const users = getUsers();
  if (!users[username]) return false;

  users[username].emailEnabled = enabled;
  saveUsers(users);

  return true;
};

/**
 * Récupère la préférence d'email de l'utilisateur
 */
export const getEmailPreference = () => {
  const username = localStorage.getItem(CURRENT_USER_KEY);
  if (!username) return true; // Par défaut activé

  const users = getUsers();
  const user = users[username];

  if (!user) return true;

  // Par défaut activé si non défini
  return user.emailEnabled !== undefined ? user.emailEnabled : true;
};

/**
 * Met à jour le profil de l'utilisateur (nom et email)
 */
export const updateUserProfile = (username, newEmail) => {
  const currentUsername = localStorage.getItem(CURRENT_USER_KEY);
  if (!currentUsername) return { success: false, message: 'Non connecté' };

  const users = getUsers();
  if (!users[currentUsername]) return { success: false, message: 'Utilisateur non trouvé' };

  // Vérifier si le nouveau nom d'utilisateur est déjà pris (si changement)
  if (username !== currentUsername && users[username]) {
    return { success: false, message: 'Ce nom d\'utilisateur est déjà utilisé' };
  }

  // Validation email
  if (!newEmail || !newEmail.includes('@')) {
    return { success: false, message: 'Email invalide' };
  }

  // Si le nom d'utilisateur change, copier les données
  if (username !== currentUsername) {
    users[username] = { ...users[currentUsername] };
    delete users[currentUsername];
    localStorage.setItem(CURRENT_USER_KEY, username);
  }

  // Mettre à jour l'email
  users[username].email = newEmail;
  saveUsers(users);

  return { success: true, message: 'Profil mis à jour avec succès' };
};

/**
 * Supprime le compte de l'utilisateur connecté
 */
export const deleteAccount = () => {
  const username = localStorage.getItem(CURRENT_USER_KEY);
  if (!username) return false;

  const users = getUsers();
  delete users[username];
  saveUsers(users);
  logout();

  return true;
};
