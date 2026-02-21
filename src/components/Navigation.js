import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { getCurrentUser } from '../services/authService';
import { getTheme, setTheme } from '../services/themeService';

/**
 * Composant de navigation - Barre de menu principale
 * Utilise NavLink pour le styling des liens actifs
 */
const Navigation = () => {
  const currentUser = getCurrentUser();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const theme = getTheme();
    setIsDarkMode(theme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    setTheme(newTheme);
    setIsDarkMode(!isDarkMode);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-brand">
          <span className="nav-logo">💪</span>
          <span className="nav-title">FitTracker</span>
        </div>

        {/* Menu de navigation */}
        <div className="nav-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            end
          >
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Accueil</span>
          </NavLink>

          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            <span className="nav-icon">📊</span>
            <span className="nav-text">Activités</span>
          </NavLink>

          <NavLink 
            to="/exercises" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            <span className="nav-icon">💪</span>
            <span className="nav-text">Exercices</span>
          </NavLink>

          <NavLink 
            to="/settings" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            <span className="nav-icon">⚙️</span>
            <span className="nav-text">Paramètres</span>
          </NavLink>
        </div>

        {/* User info et Theme toggle */}
        <div className="nav-user">
          <button onClick={toggleTheme} className="theme-toggle" title={isDarkMode ? "Mode clair" : "Mode sombre"}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <span className="nav-username">👤 {currentUser?.username}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
