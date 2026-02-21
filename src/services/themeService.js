/**
 * Service de gestion du thème (Light/Dark mode)
 */

const THEME_KEY = 'fittracker_theme';

/**
 * Récupère le thème actuel depuis localStorage
 * @returns {string} 'light' ou 'dark'
 */
export const getTheme = () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  return savedTheme || 'light';
};

/**
 * Sauvegarde le thème dans localStorage
 * @param {string} theme - 'light' ou 'dark'
 */
export const setTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
};

/**
 * Applique le thème au document
 * @param {string} theme - 'light' ou 'dark'
 */
export const applyTheme = (theme) => {
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
};

/**
 * Initialise le thème au chargement
 */
export const initTheme = () => {
  const theme = getTheme();
  applyTheme(theme);
};
