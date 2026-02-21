import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Page 404 - Page non trouvée
 * Affichée quand l'utilisateur accède à une route inexistante
 */
const NotFound = () => {
  return (
    <div className="page-container">
      <div className="notfound-container">
        <div className="notfound-content">
          {/* Illustration 404 */}
          <div className="notfound-illustration">
            <div className="notfound-number">404</div>
            <div className="notfound-icon">🏃💨</div>
          </div>

          {/* Message */}
          <div className="notfound-message">
            <h1>Page non trouvée</h1>
            <p>Oups ! Il semble que cette page ait pris la fuite...</p>
            <p className="notfound-description">
              La page que vous recherchez n'existe pas ou a été déplacée.
            </p>
          </div>

          {/* Actions */}
          <div className="notfound-actions">
            <Link to="/" className="btn btn-primary">
              🏠 Retour à l'accueil
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              📊 Voir mes activités
            </Link>
          </div>

          {/* Liens utiles */}
          <div className="notfound-links">
            <h3>Pages populaires :</h3>
            <div className="notfound-links-grid">
              <Link to="/" className="notfound-link">
                🏠 Accueil
              </Link>
              <Link to="/dashboard" className="notfound-link">
                📊 Tableau de bord
              </Link>
              <Link to="/exercises" className="notfound-link">
                💪 Exercices
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
