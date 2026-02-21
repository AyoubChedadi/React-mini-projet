import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Navigation from './components/Navigation';
import AuthForm from './components/AuthForm';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Exercises from './pages/Exercises';
import ExerciseDetail from './pages/ExerciseDetail';
import SettingsPage from './pages/SettingsPage';
import NotFound from './pages/NotFound';
import { loadUserData } from './redux/slices/fitTrackerSlice';
import { getCurrentUser, saveUserData, getEmailPreference } from './services/authService';
import { sendWeeklySummary, initEmailJS } from './services/emailService';
import { initTheme } from './services/themeService';
import { store } from './redux/store';
import './styles/App.css';

/**
 * Composant principal de l'application
 * Gère l'authentification, le routing et l'envoi automatique d'emails
 */
function App() {
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  /**
   * Effet : Initialiser le thème au chargement
   */
  useEffect(() => {
    initEmailJS();
    initTheme();
  }, []);

  /**
   * Effet : Vérifier si l'utilisateur est connecté au chargement
   * Restaure la session si un utilisateur est trouvé dans localStorage
   */
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      dispatch(loadUserData(user.data));
    }
  }, [dispatch]);

  /**
   * Effet : Sauvegarder les données utilisateur à chaque changement du store
   * S'abonne aux changements Redux pour synchroniser avec localStorage
   */
  useEffect(() => {
    if (!isAuthenticated) return;

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      saveUserData(state.fitTracker);
    });

    return () => unsubscribe();
  }, [isAuthenticated]);

  /**
   * Effet : Envoi automatique d'email hebdomadaire chaque dimanche
   * Vérifie la préférence de l'utilisateur avant d'envoyer
   * 
   * MODE TEST : Mettez TEST_MODE = true pour tester l'envoi immédiat
   */
  useEffect(() => {
    if (!isAuthenticated || !currentUser) return;

    // ⚠️ MODE TEST - Changez à true pour tester l'envoi immédiat
    const TEST_MODE = false;

    // Fonction pour vérifier et envoyer l'email
    const checkAndSendEmail = () => {
      // Vérifier si l'utilisateur a activé les emails
      const emailEnabled = getEmailPreference();
      if (!emailEnabled) {
        console.log('📧 Emails désactivés par l\'utilisateur');
        return; // Ne pas envoyer si désactivé
      }

      const now = new Date();
      const dayOfWeek = now.getDay(); // 0 = Dimanche
      const hour = now.getHours();
      const minute = now.getMinutes();

      // MODE TEST : Envoyer immédiatement au chargement
      const shouldSendInTestMode = TEST_MODE;
      
      // MODE PRODUCTION : Envoyer le dimanche à 20h00
      const shouldSendInProduction = !TEST_MODE && dayOfWeek === 0 && hour === 20 && minute === 0;

      if (shouldSendInTestMode || shouldSendInProduction) {
        console.log('📧 Envoi de l\'email en cours...');
        
        const state = store.getState();
        const weekActivities = state.fitTracker.activities.filter(activity => {
          const activityDate = new Date(activity.date);
          const weekStart = new Date(now);
          weekStart.setDate(now.getDate() - 7); // 7 jours en arrière
          return activityDate >= weekStart;
        });

        const totalMinutes = weekActivities.reduce((sum, act) => sum + act.duration, 0);
        const weeklyGoal = state.fitTracker.weeklyGoal;
        const remainingMinutes = Math.max(weeklyGoal - totalMinutes, 0);

        console.log('📊 Données de l\'email:', {
          email: currentUser.email,
          activités: weekActivities.length,
          minutes: totalMinutes,
          objectif: weeklyGoal
        });

        // Envoyer l'email
        sendWeeklySummary({
          userEmail: currentUser.email,
          username: currentUser.username,
          weekActivities,
          totalMinutes,
          weeklyGoal,
          remainingMinutes
        }).then(result => {
          if (result.success) {
            console.log('✅ Email hebdomadaire envoyé avec succès');
            alert('✅ Email de test envoyé ! Vérifiez votre boîte mail : ' + currentUser.email);
          } else {
            console.error('❌ Erreur envoi email:', result.message);
            alert('❌ Erreur : ' + result.message);
          }
        });
      }
    };

    if (TEST_MODE) {
      // En mode test : envoyer UNE SEULE FOIS au chargement
      checkAndSendEmail();
    } else {
      // En mode production : vérifier toutes les minutes
      const intervalId = setInterval(checkAndSendEmail, 60000); // 1 minute
      return () => clearInterval(intervalId);
    }
  }, [isAuthenticated, currentUser]);

  /**
   * Gestionnaire : Connexion réussie
   * @param {Object} user - Données de l'utilisateur connecté
   */
  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    dispatch(loadUserData(user.data));
  };

  /**
   * Gestionnaire : Déconnexion
   * Nettoie l'état et redirige vers l'écran de connexion
   */
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  // Si non authentifié, afficher le formulaire de connexion
  if (!isAuthenticated) {
    return <AuthForm onLogin={handleLogin} />;
  }

  // Sinon, afficher l'application avec React Router
  return (
    <Router>
      <div className="app-wrapper">
        {/* Barre de navigation */}
        <Navigation />

        {/* Contenu principal avec routes */}
        <main className="app-main">
          <Routes>
            {/* Route : Accueil */}
            <Route path="/" element={<Home />} />
            
            {/* Route : Tableau de bord (Activités) */}
            <Route path="/dashboard" element={<Dashboard />} />
            
            {/* Route : Exercices recommandés */}
            <Route path="/exercises" element={<Exercises />} />

            {/* Route : Détails d'un exercice */}
            <Route path="/exercises/:id" element={<ExerciseDetail />} />
            
            {/* Route : Paramètres */}
            <Route path="/settings" element={<SettingsPage onLogout={handleLogout} />} />
            
            {/* Route : Page 404 - Toutes les routes non définies */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
