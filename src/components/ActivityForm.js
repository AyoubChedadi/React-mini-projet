import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addActivity } from '../redux/slices/fitTrackerSlice';

/**
 * Composant ActivityForm - Formulaire d'ajout d'activité sportive
 * Inclut une validation complexe des données avec gestion d'erreurs
 */
const ActivityForm = () => {
  const dispatch = useDispatch();
  
  // États du formulaire
  const [activityType, setActivityType] = useState('course');
  const [duration, setDuration] = useState('');
  const [distance, setDistance] = useState('');
  
  // États de validation
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Valide tous les champs du formulaire
   * @returns {Object} Objet contenant les erreurs de validation
   */
  const validateForm = () => {
    const newErrors = {};

    // Validation de la durée
    if (!duration) {
      newErrors.duration = 'La durée est obligatoire';
    } else if (parseFloat(duration) <= 0) {
      newErrors.duration = 'La durée doit être supérieure à 0';
    } else if (parseFloat(duration) > 600) {
      newErrors.duration = 'La durée ne peut pas dépasser 600 minutes (10h)';
    }

    // Validation de la distance (si renseignée)
    if (distance) {
      if (parseFloat(distance) <= 0) {
        newErrors.distance = 'La distance doit être supérieure à 0';
      } else if (parseFloat(distance) > 500) {
        newErrors.distance = 'La distance ne peut pas dépasser 500 km';
      }
      
      // Vérification de cohérence durée/distance
      if (duration && distance) {
        const speed = (parseFloat(distance) / parseFloat(duration)) * 60; // km/h
        if (activityType === 'course' && speed > 30) {
          newErrors.distance = 'Vitesse irréaliste pour la course (>30 km/h)';
        } else if (activityType === 'marche' && speed > 10) {
          newErrors.distance = 'Vitesse irréaliste pour la marche (>10 km/h)';
        }
      }
    }

    return newErrors;
  };

  /**
   * Gestionnaire de soumission du formulaire
   * Valide les données avant de les envoyer au store Redux
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Marquer tous les champs comme touchés
    setTouched({
      duration: true,
      distance: true
    });

    // Valider le formulaire
    const formErrors = validateForm();
    setErrors(formErrors);

    // Si des erreurs existent, arrêter la soumission
    if (Object.keys(formErrors).length > 0) {
      setIsSubmitting(false);
      return;
    }

    // Créer la nouvelle activité
    const newActivity = {
      id: Date.now(),
      type: activityType,
      duration: parseFloat(duration),
      distance: distance ? parseFloat(distance) : null,
      date: new Date().toISOString(),
    };

    // Dispatcher l'action Redux
    dispatch(addActivity(newActivity));

    // Réinitialiser le formulaire
    setDuration('');
    setDistance('');
    setErrors({});
    setTouched({});
    setIsSubmitting(false);

    // Afficher un message de succès
    alert('✅ Activité ajoutée avec succès !');
  };

  /**
   * Gestionnaire de blur (perte de focus)
   * Marque le champ comme touché pour afficher les erreurs
   */
  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    setErrors(validateForm());
  };

  /**
   * Gestionnaire de changement de valeur
   * Met à jour l'état et revalide si le champ a été touché
   */
  const handleChange = (field, value) => {
    switch (field) {
      case 'duration':
        setDuration(value);
        break;
      case 'distance':
        setDistance(value);
        break;
      default:
        break;
    }

    // Revalider si le champ a été touché
    if (touched[field]) {
      setTimeout(() => setErrors(validateForm()), 0);
    }
  };

  return (
    <div className="card">
      <h2>
        <span className="icon">🏃</span>
        Ajouter une Activité
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Type d'activité */}
        <div className="form-group">
          <label>Type d'activité *</label>
          <select 
            value={activityType} 
            onChange={(e) => setActivityType(e.target.value)}
          >
            <option value="course">🏃 Course à pied</option>
            <option value="velo">🚴 Vélo</option>
            <option value="natation">🏊 Natation</option>
            <option value="musculation">💪 Musculation</option>
            <option value="marche">🚶 Marche</option>
          </select>
        </div>

        {/* Durée */}
        <div className="form-group">
          <label>Durée (minutes) *</label>
          <input 
            type="number" 
            value={duration}
            onChange={(e) => handleChange('duration', e.target.value)}
            onBlur={() => handleBlur('duration')}
            placeholder="ex: 30"
            min="1"
            max="600"
            className={touched.duration && errors.duration ? 'input-error' : ''}
          />
          {touched.duration && errors.duration && (
            <span className="error-message">⚠️ {errors.duration}</span>
          )}
        </div>

        {/* Distance */}
        <div className="form-group">
          <label>Distance (km) - optionnel</label>
          <input 
            type="number" 
            step="0.1"
            value={distance}
            onChange={(e) => handleChange('distance', e.target.value)}
            onBlur={() => handleBlur('distance')}
            placeholder="ex: 5.5"
            min="0"
            max="500"
            className={touched.distance && errors.distance ? 'input-error' : ''}
          />
          {touched.distance && errors.distance && (
            <span className="error-message">⚠️ {errors.distance}</span>
          )}
        </div>

        {/* Bouton de soumission */}
        <button type="submit" className="btn" disabled={isSubmitting}>
          {isSubmitting ? 'Ajout en cours...' : 'Ajouter l\'activité'}
        </button>
      </form>
    </div>
  );
};

export default ActivityForm;
