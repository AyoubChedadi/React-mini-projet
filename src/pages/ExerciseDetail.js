import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

/**
 * Page ExerciseDetail - Détails d'un exercice
 * Affiche les informations complètes d'un exercice
 */
const ExerciseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const exercise = location.state?.exercise;

  if (!exercise) {
    return (
      <div className="page-container">
        <div className="card">
          <h2>❌ Exercice non trouvé</h2>
          <p>Impossible de charger les détails de l'exercice.</p>
          <button onClick={() => navigate('/exercises')} className="btn btn-primary">
            Retour aux exercices
          </button>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Facile': return 'difficulty-easy';
      case 'Moyen': return 'difficulty-medium';
      case 'Difficile': return 'difficulty-hard';
      default: return '';
    }
  };

  // Générer des détails d'exercice basés sur le type
  const getExerciseDetails = () => {
    const details = {
      description: `Un exercice de ${exercise.difficulty.toLowerCase()} niveau pour améliorer vos performances en ${exercise.name.toLowerCase()}.`,
      benefits: [
        'Améliore l\'endurance cardiovasculaire',
        'Renforce les muscles principaux',
        'Augmente la flexibilité',
        'Brûle des calories efficacement'
      ],
      equipment: exercise.difficulty === 'Facile' 
        ? ['Tenue de sport confortable', 'Bouteille d\'eau']
        : ['Tenue de sport', 'Chaussures adaptées', 'Bouteille d\'eau', 'Chronomètre'],
      steps: [
        {
          title: 'Échauffement',
          duration: '5-10 minutes',
          description: 'Commencez par un échauffement léger pour préparer vos muscles et articulations.'
        },
        {
          title: 'Exercice principal',
          duration: `${exercise.duration} minutes`,
          description: `Effectuez l'exercice ${exercise.name} en maintenant un rythme régulier et une bonne posture.`
        },
        {
          title: 'Récupération active',
          duration: '5 minutes',
          description: 'Terminez par une période de récupération active avec des étirements doux.'
        }
      ],
      tips: [
        'Hydratez-vous régulièrement pendant l\'exercice',
        'Écoutez votre corps et adaptez l\'intensité',
        'Respirez profondément et de manière contrôlée',
        'Maintenez une bonne posture tout au long de l\'exercice',
        'Ne forcez pas au-delà de vos limites'
      ]
    };
    return details;
  };

  const details = getExerciseDetails();

  return (
    <div className="page-container">
      {/* Header */}
      <div className="exercise-detail-header">
        <button onClick={() => navigate('/exercises')} className="back-button">
          ← Retour
        </button>
        <h1>{exercise.name}</h1>
        <div className="exercise-meta">
          <span className={`difficulty-badge ${getDifficultyColor(exercise.difficulty)}`}>
            {exercise.difficulty}
          </span>
          <span className="duration-badge">⏱️ {exercise.duration} minutes</span>
        </div>
      </div>

      {/* Description */}
      <div className="card">
        <h2>📝 Description</h2>
        <p className="exercise-detail-description">{details.description}</p>
      </div>

      {/* Bénéfices */}
      <div className="card">
        <h2>💪 Bénéfices</h2>
        <ul className="benefits-list">
          {details.benefits.map((benefit, index) => (
            <li key={index}>✓ {benefit}</li>
          ))}
        </ul>
      </div>

      {/* Équipement nécessaire */}
      <div className="card">
        <h2>🎒 Équipement nécessaire</h2>
        <div className="equipment-grid">
          {details.equipment.map((item, index) => (
            <div key={index} className="equipment-item">
              <span className="equipment-icon">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Étapes */}
      <div className="card">
        <h2>📋 Déroulement</h2>
        <div className="steps-list">
          {details.steps.map((step, index) => (
            <div key={index} className="step-item">
              <div className="step-number">{index + 1}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p className="step-duration">⏱️ {step.duration}</p>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conseils */}
      <div className="card tips-card">
        <h2>💡 Conseils</h2>
        <ul className="tips-detail-list">
          {details.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      {/* Action button */}
      <div className="exercise-actions">
        <button onClick={() => navigate('/exercises')} className="btn btn-primary btn-large">
          Voir d'autres exercices
        </button>
      </div>
    </div>
  );
};

export default ExerciseDetail;