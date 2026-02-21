import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addActivity } from '../redux/slices/fitTrackerSlice';
import { fetchRecommendedExercises } from '../services/apiService';

/**
 * Page Exercices - Affiche des exercices recommandés par type d'activité
 * Consomme une API avec gestion des états Loading et Error
 */
const Exercises = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // États locaux
  const [selectedType, setSelectedType] = useState('course');
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les exercices quand le type change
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

  // Gestion du changement de type
  const handleTypeChange = (type) => {
    setSelectedType(type);
  };

  // Fonction pour obtenir la couleur selon la difficulté
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Facile':
        return 'difficulty-easy';
      case 'Moyen':
        return 'difficulty-medium';
      case 'Difficile':
        return 'difficulty-hard';
      default:
        return '';
    }
  };

  // Fonction pour ajouter un exercice aux activités
  const handleAddExercise = (exercise) => {
    const newActivity = {
      id: Date.now(),
      type: selectedType,
      duration: exercise.duration,
      distance: null,
      notes: `Exercice: ${exercise.name}`,
      intensity: exercise.difficulty === 'Facile' ? 'faible' : exercise.difficulty === 'Moyen' ? 'moyen' : 'intense',
      date: new Date().toISOString(),
    };

    dispatch(addActivity(newActivity));
    alert(`✅ "${exercise.name}" ajouté à votre historique d'activités !`);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <h1>💪 Exercices Recommandés</h1>
        <p>Découvrez des exercices adaptés à votre niveau</p>
      </div>

      {/* Filtres par type d'activité */}
      <div className="card filter-card">
        <h2>🎯 Choisissez votre activité</h2>
        <div className="activity-filters">
          <button
            className={`filter-btn ${selectedType === 'course' ? 'active' : ''}`}
            onClick={() => handleTypeChange('course')}
          >
            🏃 Course
          </button>
          <button
            className={`filter-btn ${selectedType === 'velo' ? 'active' : ''}`}
            onClick={() => handleTypeChange('velo')}
          >
            🚴 Vélo
          </button>
          <button
            className={`filter-btn ${selectedType === 'natation' ? 'active' : ''}`}
            onClick={() => handleTypeChange('natation')}
          >
            🏊 Natation
          </button>
          <button
            className={`filter-btn ${selectedType === 'musculation' ? 'active' : ''}`}
            onClick={() => handleTypeChange('musculation')}
          >
            💪 Musculation
          </button>
          <button
            className={`filter-btn ${selectedType === 'marche' ? 'active' : ''}`}
            onClick={() => handleTypeChange('marche')}
          >
            🚶 Marche
          </button>
        </div>
      </div>

      {/* Liste des exercices - Gestion Loading/Error */}
      <div className="card exercises-card">
        <h2>📋 Exercices disponibles</h2>

        {/* État Loading */}
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Chargement des exercices...</p>
          </div>
        )}

        {/* État Error */}
        {error && (
          <div className="error-state">
            <div className="error-icon">❌</div>
            <h3>Erreur de chargement</h3>
            <p>{error}</p>
            <button 
              onClick={() => handleTypeChange(selectedType)} 
              className="btn btn-primary"
            >
              🔄 Réessayer
            </button>
          </div>
        )}

        {/* État Success */}
        {!loading && !error && exercises.length > 0 && (
          <div className="exercises-grid">
            {exercises.map((exercise) => (
              <div key={exercise.id} className="exercise-card">
                <div className="exercise-header">
                  <h3>{exercise.name}</h3>
                  <span className={`difficulty-badge ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div className="exercise-body">
                  <div className="exercise-info">
                    <span className="exercise-icon">⏱️</span>
                    <span>{exercise.duration} minutes</span>
                  </div>
                  <p className="exercise-description">
                    Exercice de niveau {exercise.difficulty.toLowerCase()} pour améliorer vos performances.
                  </p>
                </div>
                <div className="exercise-footer">
                  <button 
                    onClick={() => handleAddExercise(exercise)}
                    className="btn btn-primary btn-sm"
                  >
                    ➕ Ajouter
                  </button>
                  <button 
                    onClick={() => navigate(`/exercises/${exercise.id}`, { state: { exercise } })}
                    className="btn btn-secondary btn-sm"
                  >
                    Plus d'infos
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* État vide */}
        {!loading && !error && exercises.length === 0 && (
          <div className="empty-state">
            <p>Aucun exercice disponible pour cette activité.</p>
          </div>
        )}
      </div>

      {/* Informations supplémentaires */}
      <div className="card info-card">
        <h2>ℹ️ Conseils</h2>
        <ul className="tips-list">
          <li>
            <strong>Échauffement :</strong> Toujours commencer par 5-10 minutes d'échauffement
          </li>
          <li>
            <strong>Hydratation :</strong> Buvez de l'eau avant, pendant et après l'exercice
          </li>
          <li>
            <strong>Progression :</strong> Augmentez l'intensité progressivement
          </li>
          <li>
            <strong>Récupération :</strong> Accordez-vous des jours de repos
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Exercises;
