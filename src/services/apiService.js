/**
 * Service API pour récupérer des conseils fitness et des données sportives
 * Simule une API REST avec fetch
 */

// URLs des APIs publiques
const ADVICE_API = 'https://api.adviceslip.com/advice';
const QUOTE_API = 'https://zenquotes.io/api/random';

/**
 * Récupère un conseil fitness aléatoire
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export const fetchMotivationalAdvice = async () => {
  try {
    const response = await fetch(ADVICE_API);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      success: true,
      data: {
        id: data.slip.id,
        text: data.slip.advice,
        type: 'advice'
      }
    };
  } catch (error) {
    console.error('Erreur lors de la récupération du conseil:', error);
    return {
      success: false,
      error: error.message || 'Impossible de récupérer le conseil'
    };
  }
};

/**
 * Récupère des statistiques fitness simulées
 * Simule un délai réseau pour tester le Loading state
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export const fetchFitnessStats = async () => {
  try {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simuler des données statistiques
    const stats = {
      globalUsers: Math.floor(Math.random() * 10000) + 5000,
      activitiesToday: Math.floor(Math.random() * 500) + 100,
      averageGoal: 250,
      topActivity: ['Course', 'Vélo', 'Natation'][Math.floor(Math.random() * 3)],
      successRate: Math.floor(Math.random() * 30) + 60 // 60-90%
    };
    
    return {
      success: true,
      data: stats
    };
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    return {
      success: false,
      error: error.message || 'Impossible de récupérer les statistiques'
    };
  }
};

/**
 * Récupère des exercices recommandés depuis une API mock
 * @param {string} activityType - Type d'activité (course, velo, etc.)
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export const fetchRecommendedExercises = async (activityType = 'course') => {
  try {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Données mock d'exercices recommandés
    const exercisesData = {
      course: [
        { id: 1, name: 'Interval Training', duration: 30, difficulty: 'Moyen' },
        { id: 2, name: 'Long Run', duration: 60, difficulty: 'Difficile' },
        { id: 3, name: 'Easy Jog', duration: 20, difficulty: 'Facile' }
      ],
      velo: [
        { id: 4, name: 'Hill Climbing', duration: 45, difficulty: 'Difficile' },
        { id: 5, name: 'Sprint Intervals', duration: 30, difficulty: 'Moyen' },
        { id: 6, name: 'Recovery Ride', duration: 40, difficulty: 'Facile' }
      ],
      natation: [
        { id: 7, name: 'Endurance Swim', duration: 45, difficulty: 'Moyen' },
        { id: 8, name: 'Sprint Sets', duration: 25, difficulty: 'Difficile' },
        { id: 9, name: 'Technique Practice', duration: 30, difficulty: 'Facile' }
      ],
      musculation: [
        { id: 10, name: 'Full Body Workout', duration: 60, difficulty: 'Moyen' },
        { id: 11, name: 'Upper Body Focus', duration: 45, difficulty: 'Moyen' },
        { id: 12, name: 'Core Strengthening', duration: 30, difficulty: 'Facile' }
      ],
      marche: [
        { id: 13, name: 'Brisk Walk', duration: 30, difficulty: 'Facile' },
        { id: 14, name: 'Nordic Walking', duration: 45, difficulty: 'Moyen' },
        { id: 15, name: 'Nature Hike', duration: 90, difficulty: 'Moyen' }
      ]
    };
    
    const exercises = exercisesData[activityType] || exercisesData.course;
    
    return {
      success: true,
      data: exercises
    };
  } catch (error) {
    console.error('Erreur lors de la récupération des exercices:', error);
    return {
      success: false,
      error: error.message || 'Impossible de récupérer les exercices'
    };
  }
};

/**
 * Récupère les activités d'un utilisateur depuis une "API"
 * En réalité, lit depuis localStorage mais simule une API
 * @param {string} username - Nom d'utilisateur
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export const fetchUserActivities = async (username) => {
  try {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Lire depuis localStorage (simule un backend)
    const users = JSON.parse(localStorage.getItem('fittracker_users') || '{}');
    const user = users[username];
    
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }
    
    return {
      success: true,
      data: user.data
    };
  } catch (error) {
    console.error('Erreur lors de la récupération des activités:', error);
    return {
      success: false,
      error: error.message || 'Impossible de récupérer les activités'
    };
  }
};
