import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectWeekActivities } from '../redux/slices/fitTrackerSlice';
import { fetchMotivationalAdvice } from '../services/apiService';
import { getCurrentUser } from '../services/authService';

/**
 * Page d'accueil - Dashboard principal
 * Affiche un résumé des activités et un conseil motivationnel
 */
const Home = () => {
  const weekActivities = useSelector(selectWeekActivities);
  const weeklyGoal = useSelector((state) => state.fitTracker.weeklyGoal); // ✅ Objectif depuis Redux
  const currentUser = getCurrentUser();
  
  // États pour l'API
  const [advice, setAdvice] = useState(null);
  const [loadingAdvice, setLoadingAdvice] = useState(true);
  const [errorAdvice, setErrorAdvice] = useState(null);

  // Charger le conseil motivationnel
  useEffect(() => {
    const loadAdvice = async () => {
      setLoadingAdvice(true);
      setErrorAdvice(null);
      
      const result = await fetchMotivationalAdvice();
      
      if (result.success) {
        setAdvice(result.data);
      } else {
        setErrorAdvice(result.error);
      }
      
      setLoadingAdvice(false);
    };
    
    loadAdvice();
  }, []);

  // Calculer le résumé de la semaine
  const totalMinutes = weekActivities.reduce((sum, act) => sum + act.duration, 0);
  const totalActivities = weekActivities.length;

  return (
    <div className="page-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1>🏠 Accueil</h1>
        <p className="hero-subtitle">
          Bienvenue, <strong>{currentUser?.username}</strong> !
        </p>
        <p className="hero-description">
          Consultez votre tableau de bord et suivez vos progrès
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="quick-stats-grid">
        <div className="stat-card stat-card-primary">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Cette Semaine</h3>
            <div className="stat-number">{totalMinutes} min</div>
            <p>{totalActivities} activité{totalActivities > 1 ? 's' : ''}</p>
          </div>
        </div>

        <div className="stat-card stat-card-success">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>Objectif</h3>
            <div className="stat-number">{weeklyGoal} min</div>
            <p>Par semaine</p>
          </div>
        </div>

        <div className="stat-card stat-card-info">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <h3>Progression</h3>
            <div className="stat-number">
              {weeklyGoal > 0 ? Math.round((totalMinutes / weeklyGoal) * 100) : 0}%
            </div>
            <p>De l'objectif</p>
          </div>
        </div>
      </div>

      {/* Motivation Section - API avec Loading/Error */}
      <div className="card motivation-card">
        <h2>💡 Conseil du Jour</h2>
        
        {loadingAdvice && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Chargement du conseil...</p>
          </div>
        )}
        
        {errorAdvice && (
          <div className="error-state">
            <p>❌ {errorAdvice}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="btn btn-secondary btn-sm"
            >
              Réessayer
            </button>
          </div>
        )}
        
        {!loadingAdvice && !errorAdvice && advice && (
          <div className="advice-content">
            <p className="advice-text">"{advice.text}"</p>
            <small className="advice-id">Conseil #{advice.id}</small>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
