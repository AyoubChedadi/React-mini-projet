import emailjs from '@emailjs/browser';

/**
 * Service EmailJS pour l'envoi d'emails hebdomadaires
 * 
 * Configuration requise:
 * 1. Créer un compte sur https://www.emailjs.com/
 * 2. Créer un service email (Gmail, Outlook, etc.)
 * 3. Créer un template email
 * 4. Remplacer les IDs ci-dessous par vos propres IDs
 */

// ⚠️ CONFIGURATION - Remplacez par vos propres IDs EmailJS
const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

/**
 * Initialise EmailJS avec la clé publique
 */
export const initEmailJS = () => {
  emailjs.init(EMAILJS_PUBLIC_KEY);
};

/**
 * Envoie un résumé hebdomadaire par email
 * @param {Object} params - Paramètres de l'email
 * @param {string} params.userEmail - Email de l'utilisateur
 * @param {string} params.username - Nom de l'utilisateur
 * @param {Array} params.weekActivities - Activités de la semaine
 * @param {number} params.totalMinutes - Total de minutes d'activité
 * @param {number} params.weeklyGoal - Objectif hebdomadaire
 * @param {number} params.remainingMinutes - Minutes restantes pour atteindre l'objectif
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const sendWeeklySummary = async ({
  userEmail,
  username,
  weekActivities,
  totalMinutes,
  weeklyGoal,
  remainingMinutes
}) => {
  try {
    // Vérifier la configuration EmailJS
    if (!isEmailJSConfigured()) {
      return {
        success: false,
        message: '⚠️ EmailJS non configuré. Veuillez configurer SERVICE_ID, TEMPLATE_ID et PUBLIC_KEY dans emailService.js'
      };
    }

    // Validation des paramètres
    if (!userEmail || !username) {
      throw new Error('Email et nom d\'utilisateur requis');
    }

    console.log('📧 Configuration EmailJS:');
    console.log('   SERVICE_ID:', EMAILJS_SERVICE_ID);
    console.log('   TEMPLATE_ID:', EMAILJS_TEMPLATE_ID);
    console.log('   PUBLIC_KEY:', EMAILJS_PUBLIC_KEY.substring(0, 10) + '...');
    console.log('   Destinataire:', userEmail);

    // Formater les activités pour l'email
    const activitiesText = weekActivities.map((activity, index) => {
      const date = new Date(activity.date).toLocaleDateString('fr-FR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      });
      const distance = activity.distance ? ` - ${activity.distance} km` : '';
      return `${index + 1}. ${activity.type} - ${activity.duration} min${distance} (${date})`;
    }).join('\n');

    // Calculer le pourcentage de progression
    const progressPercentage = Math.min((totalMinutes / weeklyGoal) * 100, 100).toFixed(1);
    
    // Déterminer le statut
    const status = remainingMinutes <= 0 ? 'Objectif atteint ! 🎉' : `Il vous reste ${remainingMinutes} minutes`;

    // Paramètres du template EmailJS
    const templateParams = {
      to_email: userEmail,
      to_name: username,
      week_start: getWeekStartDate(),
      week_end: getWeekEndDate(),
      total_activities: weekActivities.length,
      total_minutes: totalMinutes,
      weekly_goal: weeklyGoal,
      remaining_minutes: remainingMinutes > 0 ? remainingMinutes : 0,
      progress_percentage: progressPercentage,
      status: status,
      activities_list: activitiesText || 'Aucune activité cette semaine',
      motivational_message: getMotivationalMessage(progressPercentage)
    };

    console.log('📋 Paramètres de l\'email:', templateParams);

    // Envoyer l'email via EmailJS
    console.log('🚀 Envoi en cours vers EmailJS...');
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('✅ Réponse EmailJS:', response);

    if (response.status === 200) {
      return {
        success: true,
        message: 'Email envoyé avec succès !'
      };
    } else {
      throw new Error(`EmailJS a retourné le status ${response.status}`);
    }
  } catch (error) {
    console.error('❌ Erreur EmailJS complète:', error);
    console.error('   Type:', error.name);
    console.error('   Message:', error.message);
    console.error('   Stack:', error.stack);
    
    let errorMessage = 'Impossible d\'envoyer l\'email';
    
    if (error.text) {
      errorMessage += ': ' + error.text;
    } else if (error.message) {
      errorMessage += ': ' + error.message;
    }
    
    // Messages d'erreur spécifiques
    if (error.message && error.message.includes('not found')) {
      errorMessage = 'Service ou Template EmailJS introuvable. Vérifiez vos IDs.';
    } else if (error.message && error.message.includes('Invalid')) {
      errorMessage = 'Clé publique EmailJS invalide.';
    } else if (error.message && error.message.includes('network')) {
      errorMessage = 'Erreur réseau. Vérifiez votre connexion internet.';
    }
    
    return {
      success: false,
      message: errorMessage
    };
  }
};

/**
 * Obtient la date de début de la semaine (lundi)
 * @returns {string} Date formatée
 */
const getWeekStartDate = () => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1); // Lundi
  return weekStart.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

/**
 * Obtient la date de fin de la semaine (dimanche)
 * @returns {string} Date formatée
 */
const getWeekEndDate = () => {
  const now = new Date();
  const weekEnd = new Date(now);
  weekEnd.setDate(now.getDate() - now.getDay() + 7); // Dimanche
  return weekEnd.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

/**
 * Génère un message motivationnel basé sur la progression
 * @param {number} progress - Pourcentage de progression
 * @returns {string} Message motivationnel
 */
const getMotivationalMessage = (progress) => {
  if (progress >= 100) {
    return 'Bravo ! Vous avez atteint votre objectif hebdomadaire ! Continuez sur cette lancée ! 🎉';
  } else if (progress >= 75) {
    return 'Excellent travail ! Vous êtes très proche de votre objectif. Encore un petit effort ! 💪';
  } else if (progress >= 50) {
    return 'Bon travail ! Vous êtes à mi-chemin de votre objectif. Continuez comme ça ! 👍';
  } else if (progress >= 25) {
    return 'C\'est un bon début ! Il reste encore du chemin, mais vous êtes sur la bonne voie ! 🌟';
  } else {
    return 'Ne vous découragez pas ! Chaque effort compte. La semaine prochaine sera meilleure ! 💪';
  }
};

/**
 * Vérifie si EmailJS est configuré
 * @returns {boolean} True si configuré
 */
export const isEmailJSConfigured = () => {
  return EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
         EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
         EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';
};
