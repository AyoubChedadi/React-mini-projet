import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setWeeklyGoal } from '../redux/slices/fitTrackerSlice';
import {
  calculateBMI,
  getBMICategory,
  suggestWeeklyGoal,
  calculateIdealWeight,
  generateActionPlan
} from '../services/bmiService';
import { getCurrentUser } from '../services/authService';

/**
 * Composant BMICalculator - Calcul d'IMC et suggestion d'objectifs
 * Permet à l'utilisateur de calculer son IMC et recevoir des recommandations personnalisées
 */
const BMICalculator = () => {
  const dispatch = useDispatch();
  const currentUser = getCurrentUser();
  const userGender = currentUser?.gender || 'homme'; // Utiliser le sexe de l'utilisateur

  // États du formulaire
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [fitnessLevel, setFitnessLevel] = useState('intermediaire');

  // États des résultats
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  const [idealWeight, setIdealWeight] = useState(null);
  const [actionPlan, setActionPlan] = useState(null);

  // États de validation
  const [errors, setErrors] = useState({});
  const [showResults, setShowResults] = useState(false);

  /**
   * Valide les entrées du formulaire
   * @returns {boolean} True si valide
   */
  const validateInputs = () => {
    const newErrors = {};

    if (!weight || parseFloat(weight) <= 0) {
      newErrors.weight = 'Le poids doit être supérieur à 0';
    } else if (parseFloat(weight) > 300) {
      newErrors.weight = 'Veuillez entrer un poids réaliste';
    }

    if (!height || parseFloat(height) <= 0) {
      newErrors.height = 'La taille doit être supérieure à 0';
    } else if (parseFloat(height) < 100 || parseFloat(height) > 250) {
      newErrors.height = 'La taille doit être entre 100 et 250 cm';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Gestionnaire de calcul
   */
  const handleCalculate = (e) => {
    e.preventDefault();

    if (!validateInputs()) {
      return;
    }

    const weightValue = parseFloat(weight);
    const heightValue = parseFloat(height);

    // Calculer l'IMC
    const calculatedBMI = calculateBMI(weightValue, heightValue);
    setBmi(calculatedBMI);

    // Obtenir la catégorie
    const bmiCategory = getBMICategory(calculatedBMI);
    setCategory(bmiCategory);

    // Suggérer un objectif
    const goalSuggestion = suggestWeeklyGoal(calculatedBMI, fitnessLevel);
    setSuggestion(goalSuggestion);

    // Calculer le poids idéal (utilise le sexe de l'utilisateur)
    const ideal = calculateIdealWeight(heightValue, userGender);
    setIdealWeight(ideal);

    // Générer le plan d'action si nécessaire
    if (ideal && Math.abs(weightValue - ideal.ideal) > 2) {
      const plan = generateActionPlan(
        weightValue,
        ideal.ideal,
        goalSuggestion.weeklyGoal
      );
      setActionPlan(plan);
    } else {
      setActionPlan(null);
    }

    setShowResults(true);
  };

  /**
   * Applique l'objectif suggéré au store Redux
   */
  const handleApplyGoal = () => {
    if (suggestion) {
      dispatch(setWeeklyGoal(suggestion.weeklyGoal));
      alert(`✅ Objectif mis à jour : ${suggestion.weeklyGoal} minutes par semaine`);
    }
  };

  /**
   * Réinitialise le formulaire
   */
  const handleReset = () => {
    setWeight('');
    setHeight('');
    setFitnessLevel('intermediaire');
    setBmi(null);
    setCategory(null);
    setSuggestion(null);
    setIdealWeight(null);
    setActionPlan(null);
    setShowResults(false);
    setErrors({});
  };

  return (
    <div className="card bmi-calculator-card">
      <h2>
        <span className="icon">📏</span>
        Calcul IMC & Objectifs Personnalisés
      </h2>

      <p className="bmi-description">
        Calculez votre IMC et recevez des recommandations d'objectifs adaptées à votre profil.
      </p>

      {/* Formulaire */}
      <form onSubmit={handleCalculate} className="bmi-form">
        <div className="form-row">
          <div className="form-group">
            <label>Poids (kg) *</label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="ex: 70"
              className={errors.weight ? 'input-error' : ''}
            />
            {errors.weight && (
              <span className="error-message">⚠️ {errors.weight}</span>
            )}
          </div>

          <div className="form-group">
            <label>Taille (cm) *</label>
            <input
              type="number"
              step="0.1"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="ex: 175"
              className={errors.height ? 'input-error' : ''}
            />
            {errors.height && (
              <span className="error-message">⚠️ {errors.height}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Sexe</label>
            <input
              type="text"
              value={userGender === 'homme' ? '👨 Homme' : '👩 Femme'}
              disabled
              className="input-disabled"
            />
            <small>Défini lors de l'inscription</small>
          </div>

          <div className="form-group">
            <label>Niveau d'activité actuel</label>
            <select value={fitnessLevel} onChange={(e) => setFitnessLevel(e.target.value)}>
              <option value="debutant">🌱 Débutant</option>
              <option value="intermediaire">💪 Intermédiaire</option>
              <option value="avance">🔥 Avancé</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            📊 Calculer mon IMC
          </button>
          {showResults && (
            <button type="button" onClick={handleReset} className="btn btn-secondary">
              🔄 Réinitialiser
            </button>
          )}
        </div>
      </form>

      {/* Résultats */}
      {showResults && bmi && category && (
        <div className="bmi-results">
          {/* IMC Principal */}
          <div className="bmi-result-main" style={{ borderColor: category.color }}>
            <div className="bmi-icon">{category.icon}</div>
            <div className="bmi-value">
              <span className="bmi-number">{bmi}</span>
              <span className="bmi-unit">IMC</span>
            </div>
            <div className="bmi-category" style={{ color: category.color }}>
              {category.label}
            </div>
            <p className="bmi-description-text">{category.description}</p>
          </div>

          {/* Échelle IMC */}
          <div className="bmi-scale">
            <div className="scale-bar">
              <div className="scale-section scale-underweight"></div>
              <div className="scale-section scale-normal"></div>
              <div className="scale-section scale-overweight"></div>
              <div className="scale-section scale-obese"></div>
              <div 
                className="scale-pointer" 
                style={{ left: `${Math.min((bmi / 40) * 100, 100)}%` }}
              >
                ▼
              </div>
            </div>
            <div className="scale-labels">
              <span>&lt;18.5</span>
              <span>18.5-25</span>
              <span>25-30</span>
              <span>&gt;30</span>
            </div>
          </div>

          {/* Poids idéal */}
          {idealWeight && (
            <div className="ideal-weight-section">
              <h3>🎯 Poids de forme</h3>
              <div className="weight-info">
                <div className="weight-item">
                  <span className="weight-label">Poids idéal :</span>
                  <span className="weight-value">{idealWeight.ideal} kg</span>
                </div>
                <div className="weight-item">
                  <span className="weight-label">Fourchette normale :</span>
                  <span className="weight-value">
                    {idealWeight.range.min} - {idealWeight.range.max} kg
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Objectif suggéré */}
          {suggestion && (
            <div className="goal-suggestion">
              <h3>💪 Objectif Recommandé</h3>
              
              <div className="suggestion-highlight">
                <div className="suggestion-main">
                  <span className="suggestion-number">{suggestion.weeklyGoal}</span>
                  <span className="suggestion-unit">minutes/semaine</span>
                </div>
                <div className="suggestion-intensity">
                  Intensité {suggestion.intensity}
                </div>
              </div>

              <p className="suggestion-recommendation">{suggestion.recommendation}</p>

              <div className="suggestion-breakdown">
                <h4>📅 Répartition suggérée</h4>
                <div className="breakdown-items">
                  <div className="breakdown-item">
                    <span className="breakdown-icon">📊</span>
                    <span className="breakdown-text">
                      {suggestion.breakdown.sessionsPerWeek} séances par semaine
                    </span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-icon">⏱️</span>
                    <span className="breakdown-text">
                      {suggestion.breakdown.sessionDuration} minutes par séance
                    </span>
                  </div>
                </div>
              </div>

              {/* Activités recommandées */}
              <div className="recommended-activities">
                <h4>🏃 Activités recommandées</h4>
                <div className="activities-grid">
                  {suggestion.breakdown.activities.map((activity, index) => (
                    <div key={index} className="activity-suggestion">
                      <span className="activity-icon">{activity.icon}</span>
                      <span className="activity-name">{activity.name}</span>
                      <span className="activity-impact">{activity.impact}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={handleApplyGoal} className="btn btn-primary">
                ✅ Appliquer cet objectif
              </button>
            </div>
          )}

          {/* Plan d'action */}
          {actionPlan && (
            <div className="action-plan">
              <h3>📋 Plan d'Action</h3>
              <div className="plan-header">
                <span className="plan-goal">{actionPlan.goal}</span>
                <span className="plan-weight">{actionPlan.weightDifference} kg</span>
                <span className="plan-timeline">{actionPlan.timeline}</span>
              </div>
              <div className="plan-tips">
                <h4>💡 Conseils</h4>
                <ul>
                  {actionPlan.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Informations */}
      <div className="bmi-info">
        <h4>ℹ️ À savoir</h4>
        <ul>
          <li>L'IMC est un indicateur, pas une mesure absolue</li>
          <li>Il ne prend pas en compte la masse musculaire</li>
          <li>Consultez un professionnel de santé pour un suivi personnalisé</li>
          <li>Les objectifs suggérés sont basés sur les recommandations de l'OMS</li>
        </ul>
      </div>
    </div>
  );
};

export default BMICalculator;
