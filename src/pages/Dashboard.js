import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import ActivityForm from '../components/ActivityForm';
import GoalSettings from '../components/GoalSettings';
import ProgressBar from '../components/ProgressBar';
import ActivitiesList from '../components/ActivitiesList';
import BMICalculator from '../components/BMICalculator';
import { clearAllData } from '../redux/slices/fitTrackerSlice';

/**
 * Page Dashboard - Gestion des activités sportives
 * Contient tous les composants pour ajouter et suivre les activités
 */
const Dashboard = () => {
  const dispatch = useDispatch();
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const handleReset = () => {
    setShowConfirmReset(true);
  };

  const confirmReset = () => {
    dispatch(clearAllData());
    setShowConfirmReset(false);
    alert('✅ Historique réinitialisé !');
  };

  const cancelReset = () => {
    setShowConfirmReset(false);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <h1>📊 Tableau de Bord</h1>
        <p>Gérez vos activités et suivez vos objectifs</p>
      </div>

      {/* Calculateur IMC et Objectifs personnalisés */}
      <BMICalculator />

      {/* Formulaires */}
      <div className="main-grid">
        <ActivityForm />
        <GoalSettings />
      </div>

      {/* Progression */}
      <ProgressBar />

      {/* Bouton de réinitialisation */}
      <div className="card reset-card">
        <h3>🔄 Réinitialiser l'historique</h3>
        <p>Supprime toutes les activités et réinitialise la barre de progression.</p>
        <button onClick={handleReset} className="btn btn-danger">
          🗑️ Réinitialiser
        </button>
      </div>

      {/* Modal de confirmation */}
      {showConfirmReset && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>⚠️ Confirmation</h3>
            <p>Êtes-vous sûr de vouloir réinitialiser votre historique ?</p>
            <p><strong>Toutes vos activités seront supprimées !</strong></p>
            <div className="modal-buttons">
              <button onClick={confirmReset} className="btn btn-danger">
                Oui, réinitialiser
              </button>
              <button onClick={cancelReset} className="btn btn-secondary">
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Historique */}
      <ActivitiesList />
    </div>
  );
};

export default Dashboard;
