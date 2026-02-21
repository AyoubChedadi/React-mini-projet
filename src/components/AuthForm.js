import React, { useState } from 'react';
import { login, register } from '../services/authService';

const AuthForm = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('homme');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isLogin) {
      // Connexion
      const result = login(username, password);
      if (result.success) {
        onLogin(result.user);
      } else {
        setError(result.message);
      }
    } else {
      // Inscription
      const result = register(username, password, email, gender);
      if (result.success) {
        setSuccess(result.message);
        setUsername('');
        setPassword('');
        setEmail('');
        setGender('homme');
        // Basculer vers le mode connexion après inscription
        setTimeout(() => {
          setIsLogin(true);
          setSuccess('');
        }, 2000);
      } else {
        setError(result.message);
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setUsername('');
    setPassword('');
    setEmail('');
    setGender('homme');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>💪 FitTracker</h1>
          <p>Suivez vos activités sportives</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
            type="button"
          >
            Connexion
          </button>
          <button
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
            type="button"
          >
            Inscription
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="alert alert-error">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              ✅ {success}
            </div>
          )}

          <div className="form-group">
            <label>Nom d'utilisateur</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Entrez votre nom d'utilisateur"
              required
              minLength="3"
            />
            {!isLogin && (
              <small>Au moins 3 caractères</small>
            )}
          </div>

          {!isLogin && (
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                required
              />
              <small>Pour recevoir vos résumés hebdomadaires</small>
            </div>
          )}

          {!isLogin && (
            <div className="form-group">
              <label>Sexe</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="homme">👨 Homme</option>
                <option value="femme">👩 Femme</option>
              </select>
              <small>Pour des recommandations personnalisées</small>
            </div>
          )}

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              required
              minLength="6"
            />
            {!isLogin && (
              <small>Au moins 6 caractères</small>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            {isLogin ? '🔐 Se connecter' : '✨ Créer un compte'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Pas encore de compte ? " : "Déjà un compte ? "}
            <button onClick={toggleMode} className="link-button">
              {isLogin ? "Créer un compte" : "Se connecter"}
            </button>
          </p>
        </div>

        <div className="auth-demo">
          <h3>🎯 À propos</h3>
          <p>FitTracker vous permet de :</p>
          <ul>
            <li><strong>Suivre</strong> vos activités sportives</li>
            <li><strong>Recevoir</strong> un résumé hebdomadaire par email</li>
            <li><strong>Calculer</strong> votre IMC et objectifs personnalisés</li>
            <li><strong>Progresser</strong> vers vos objectifs fitness</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
