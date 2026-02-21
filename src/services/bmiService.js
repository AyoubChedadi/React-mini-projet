/**
 * Service BMI (Body Mass Index / Indice de Masse Corporelle)
 * Calcule l'IMC et suggère des objectifs d'activité personnalisés
 */

/**
 * Calcule l'IMC (Indice de Masse Corporelle)
 * Formule : IMC = poids (kg) / taille² (m²)
 * 
 * @param {number} weight - Poids en kilogrammes
 * @param {number} height - Taille en centimètres
 * @returns {number} IMC arrondi à 1 décimale
 */
export const calculateBMI = (weight, height) => {
  if (!weight || !height || weight <= 0 || height <= 0) {
    return null;
  }
  
  // Convertir la taille de cm en mètres
  const heightInMeters = height / 100;
  
  // Calculer l'IMC
  const bmi = weight / (heightInMeters * heightInMeters);
  
  // Arrondir à 1 décimale
  return Math.round(bmi * 10) / 10;
};

/**
 * Détermine la catégorie de l'IMC selon l'OMS
 * 
 * @param {number} bmi - Indice de Masse Corporelle
 * @returns {Object} Catégorie et description
 */
export const getBMICategory = (bmi) => {
  if (!bmi || bmi <= 0) {
    return null;
  }

  if (bmi < 18.5) {
    return {
      category: 'insuffisance',
      label: 'Insuffisance pondérale',
      color: '#3498db', // Bleu
      icon: '📉',
      description: 'Votre poids est en dessous de la normale'
    };
  } else if (bmi >= 18.5 && bmi < 25) {
    return {
      category: 'normal',
      label: 'Poids normal',
      color: '#27ae60', // Vert
      icon: '✅',
      description: 'Votre poids est dans la fourchette normale'
    };
  } else if (bmi >= 25 && bmi < 30) {
    return {
      category: 'surpoids',
      label: 'Surpoids',
      color: '#f39c12', // Orange
      icon: '⚠️',
      description: 'Vous êtes en surpoids'
    };
  } else {
    return {
      category: 'obese',
      label: 'Obésité',
      color: '#e74c3c', // Rouge
      icon: '🚨',
      description: 'Vous êtes en situation d\'obésité'
    };
  }
};

/**
 * Suggère un objectif d'activité hebdomadaire personnalisé basé sur l'IMC
 * 
 * @param {number} bmi - Indice de Masse Corporelle
 * @param {string} fitnessLevel - Niveau de forme actuel ('debutant', 'intermediaire', 'avance')
 * @returns {Object} Recommandation d'objectif
 */
export const suggestWeeklyGoal = (bmi, fitnessLevel = 'intermediaire') => {
  if (!bmi || bmi <= 0) {
    return null;
  }

  const category = getBMICategory(bmi);
  let baseGoal = 150; // Recommandation OMS de base (minutes/semaine)
  let intensity = 'modérée';
  let recommendation = '';

  // Ajuster selon l'IMC
  switch (category.category) {
    case 'insuffisance':
      // Augmentation progressive avec focus sur renforcement
      baseGoal = 120;
      intensity = 'légère à modérée';
      recommendation = 'Focus sur le renforcement musculaire et les activités douces. Privilégiez la régularité plutôt que l\'intensité.';
      break;

    case 'normal':
      // Maintien avec activité standard
      baseGoal = 150;
      intensity = 'modérée';
      recommendation = 'Maintenez votre poids avec des activités variées. Équilibrez cardio et renforcement musculaire.';
      break;

    case 'surpoids':
      // Augmentation progressive pour perte de poids
      baseGoal = 200;
      intensity = 'modérée à intense';
      recommendation = 'Augmentez progressivement votre activité pour favoriser la perte de poids. Privilégiez le cardio et les exercices complets.';
      break;

    case 'obese':
      // Approche progressive et douce
      baseGoal = 180;
      intensity = 'légère à modérée';
      recommendation = 'Commencez doucement avec des activités à faible impact (marche, natation, vélo). Consultez un professionnel de santé.';
      break;

    default:
      baseGoal = 150;
  }

  // Ajuster selon le niveau de forme
  const levelMultipliers = {
    'debutant': 0.7,
    'intermediaire': 1.0,
    'avance': 1.3
  };

  const finalGoal = Math.round(baseGoal * (levelMultipliers[fitnessLevel] || 1.0));

  return {
    weeklyGoal: finalGoal,
    intensity,
    recommendation,
    breakdown: {
      sessionsPerWeek: Math.ceil(finalGoal / 30), // Sessions de ~30 min
      sessionDuration: Math.round(finalGoal / Math.ceil(finalGoal / 30)),
      activities: getSuggestedActivities(category.category, fitnessLevel)
    }
  };
};

/**
 * Suggère des activités adaptées selon l'IMC et le niveau
 * 
 * @param {string} bmiCategory - Catégorie d'IMC
 * @param {string} fitnessLevel - Niveau de forme
 * @returns {Array} Liste d'activités recommandées
 */
const getSuggestedActivities = (bmiCategory, fitnessLevel) => {
  const activities = {
    insuffisance: [
      { name: 'Musculation légère', icon: '💪', impact: 'Renforcement' },
      { name: 'Marche rapide', icon: '🚶', impact: 'Cardio léger' },
      { name: 'Natation douce', icon: '🏊', impact: 'Cardio complet' },
      { name: 'Vélo léger', icon: '🚴', impact: 'Endurance douce' }
    ],
    normal: [
      { name: 'Course à pied', icon: '🏃', impact: 'Cardio' },
      { name: 'Vélo', icon: '🚴', impact: 'Endurance' },
      { name: 'Natation', icon: '🏊', impact: 'Complet' },
      { name: 'Musculation', icon: '💪', impact: 'Force' },
      { name: 'Sports collectifs', icon: '⚽', impact: 'Cardio + Fun' }
    ],
    surpoids: [
      { name: 'Marche rapide', icon: '🚶', impact: 'Faible impact' },
      { name: 'Natation', icon: '🏊', impact: 'Cardio complet' },
      { name: 'Vélo', icon: '🚴', impact: 'Cardio articulaire doux' },
      { name: 'Elliptique', icon: '🏋️', impact: 'Cardio sans impact' },
      { name: 'Aquagym', icon: '💧', impact: 'Tonification' }
    ],
    obese: [
      { name: 'Marche', icon: '🚶', impact: 'Très faible impact' },
      { name: 'Natation', icon: '🏊', impact: 'Zéro impact articulaire' },
      { name: 'Vélo d\'appartement', icon: '🚴', impact: 'Cardio contrôlé' },
      { name: 'Aquagym', icon: '💧', impact: 'Doux et efficace' },
      { name: 'Marche dans l\'eau', icon: '🌊', impact: 'Mobilité' }
    ]
  };

  return activities[bmiCategory] || activities.normal;
};

/**
 * Calcule le poids idéal selon la formule de Lorentz
 * 
 * @param {number} height - Taille en cm
 * @param {string} gender - Sexe ('homme' ou 'femme')
 * @returns {Object} Poids idéal et fourchette
 */
export const calculateIdealWeight = (height, gender = 'homme') => {
  if (!height || height <= 0) {
    return null;
  }

  const heightInCm = parseFloat(height);

  // Formule de Lorentz
  let idealWeight;
  if (gender === 'homme') {
    idealWeight = heightInCm - 100 - ((heightInCm - 150) / 4);
  } else {
    idealWeight = heightInCm - 100 - ((heightInCm - 150) / 2.5);
  }

  // Fourchette de poids normal (IMC 18.5 - 25)
  const heightInMeters = heightInCm / 100;
  const minWeight = 18.5 * heightInMeters * heightInMeters;
  const maxWeight = 25 * heightInMeters * heightInMeters;

  return {
    ideal: Math.round(idealWeight * 10) / 10,
    range: {
      min: Math.round(minWeight * 10) / 10,
      max: Math.round(maxWeight * 10) / 10
    }
  };
};

/**
 * Génère un plan d'action personnalisé
 * 
 * @param {number} currentWeight - Poids actuel en kg
 * @param {number} targetWeight - Poids cible en kg
 * @param {number} weeklyGoal - Objectif hebdomadaire en minutes
 * @returns {Object} Plan d'action détaillé
 */
export const generateActionPlan = (currentWeight, targetWeight, weeklyGoal) => {
  const weightDifference = currentWeight - targetWeight;
  const isWeightLoss = weightDifference > 0;

  // Perte de poids saine : 0.5-1 kg par semaine
  const weeksNeeded = Math.abs(Math.ceil(weightDifference / 0.5));
  
  return {
    goal: isWeightLoss ? 'Perte de poids' : 'Prise de poids',
    weightDifference: Math.abs(weightDifference),
    timeline: `${weeksNeeded} semaines`,
    weeklyActivity: weeklyGoal,
    tips: isWeightLoss ? [
      'Créez un déficit calorique de 500 kcal/jour',
      'Privilégiez les protéines maigres',
      'Hydratez-vous abondamment',
      'Dormez 7-8h par nuit',
      'Évitez les aliments transformés'
    ] : [
      'Augmentez votre apport calorique progressivement',
      'Consommez plus de protéines',
      'Faites de la musculation',
      'Mangez fréquemment (5-6 repas/jour)',
      'Priorisez le repos et la récupération'
    ]
  };
};
