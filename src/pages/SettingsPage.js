import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { clearAllData } from '../redux/slices/fitTrackerSlice';
import { logout, deleteAccount, getCurrentUser, updateEmailPreference, getEmailPreference, updateUserProfile } from '../services/authService';

/**
 * Page Settings - Paramètres du compte
 * Permet à l'utilisateur de gérer son compte et ses préférences
 */
const SettingsPage = ({ onLogout }) => {
  const dispatch = useDispatch();
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editUsername, setEditUsername] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [updateMessage, setUpdateMessage] = useState('');
  const currentUser = getCurrentUser();

  // Charger la préférence d'email au montage du composant
  useEffect(() => {
    const preference = getEmailPreference();
    setEmailEnabled(preference);
    if (currentUser) {
      setEditUsername(currentUser.username);
      setEditEmail(currentUser.email);
    }
  }, [currentUser]);

  const handleLogout = () => {
    logout();
    dispatch(clearAllData());
    if (onLogout) {
      onLogout();
    }
  };

  const handleDeleteAccount = () => {
    setShowConfirmDelete(true);
  };

  const confirmDeleteAccount = () => {
    deleteAccount();
    dispatch(clearAllData());
    setShowConfirmDelete(false);
    if (onLogout) {
      onLogout();
    }
  };

  const cancelDeleteAccount = () => {
    setShowConfirmDelete(false);
  };

  // Gérer le changement de préférence d'email
  const handleEmailToggle = () => {
    const newValue = !emailEnabled;
    setEmailEnabled(newValue);
    updateEmailPreference(newValue);
  };

  // Activer le mode édition
  const handleEdit = () => {
    setIsEditing(true);
    setUpdateMessage('');
  };

  // Annuler l'édition
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditUsername(currentUser.username);
    setEditEmail(currentUser.email);
    setUpdateMessage('');
  };

  // Sauvegarder les modifications
  const handleSaveProfile = () => {
    const result = updateUserProfile(editUsername, editEmail);
    if (result.success) {
      setUpdateMessage('✅ ' + result.message);
      setIsEditing(false);
      // Rafraîchir la page pour charger le nouveau profil
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } else {
      setUpdateMessage('❌ ' + result.message);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <h1>⚙️ Paramètres</h1>
        <p>Gérez votre compte et vos préférences</p>
      </div>

      <div className="card settings-card">
        <h2>
          <span className="icon">👤</span>
          Informations du Compte
        </h2>

        {updateMessage && (
          <div className={`alert ${updateMessage.includes('✅') ? 'alert-success' : 'alert-error'}`}>
            {updateMessage}
          </div>
        )}

        <div className="settings-section">
          {!isEditing ? (
            <>
              <div className="settings-info-grid">
                <div className="info-item">
                  <span className="info-label">Nom d'utilisateur :</span>
                  <span className="info-value">{currentUser?.username}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email :</span>
                  <span className="info-value">{currentUser?.email}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Sexe :</span>
                  <span className="info-value">
                    {currentUser?.gender === 'homme' ? '👨 Homme' : '👩 Femme'}
                  </span>
                </div>
              </div>
              <button onClick={handleEdit} className="btn btn-secondary" style={{marginTop: '15px'}}>
                ✏️ Modifier mes informations
              </button>
            </>
          ) : (
            <div className="edit-profile-form">
              <div className="form-group">
                <label>Nom d'utilisateur</label>
                <input 
                  type="text" 
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  minLength="3"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                />
              </div>
              <div className="edit-actions">
                <button onClick={handleSaveProfile} className="btn btn-primary">
                  ✅ Enregistrer
                </button>
                <button onClick={handleCancelEdit} className="btn btn-secondary">
                  ❌ Annuler
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="settings-section">
          <h3>📧 Résumé Hebdomadaire</h3>
          <p className="settings-info">
            Recevez automatiquement un résumé de vos activités chaque dimanche à 20h00 à l'adresse : <strong>{currentUser?.email}</strong>
          </p>
          
          <div className="email-preference-toggle">
            <div className="toggle-info">
              <span className={`toggle-label ${emailEnabled ? 'active' : ''}`}>
                {emailEnabled ? '✅ Résumé hebdomadaire activé' : '❌ Résumé hebdomadaire désactivé'}
              </span>
            </div>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={emailEnabled}
                onChange={handleEmailToggle}
              />
              <span className="slider"></span>
            </label>
          </div>

          {emailEnabled && (
            <div className="email-info-box">
              <p>📅 Prochaine envoi : Dimanche à 20h00</p>
              <p>📊 Contenu : Statistiques, progression et conseils personnalisés</p>
            </div>
          )}
        </div>

        <div className="settings-section">
          <h3>🔐 Gestion du Compte</h3>
          <div className="settings-buttons">
            <button onClick={handleLogout} className="btn btn-secondary">
              🚪 Se déconnecter
            </button>
            <button onClick={handleDeleteAccount} className="btn btn-danger">
              🗑️ Supprimer mon compte
            </button>
          </div>
        </div>

        {showConfirmDelete && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>⚠️ Confirmation</h3>
              <p>Êtes-vous sûr de vouloir supprimer votre compte ?</p>
              <p><strong>Cette action est irréversible !</strong></p>
              <p>Toutes vos activités seront définitivement supprimées.</p>
              <div className="modal-buttons">
                <button onClick={confirmDeleteAccount} className="btn btn-danger">
                  Oui, supprimer mon compte
                </button>
                <button onClick={cancelDeleteAccount} className="btn btn-secondary">
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="settings-section">
          <h3>ℹ️ À propos</h3>
          <p className="settings-info">
            FitTracker - Suivi d'activités sportives multi-utilisateurs
          </p>
          <p className="settings-info">
            🔐 Vos données sont privées et sécurisées par votre mot de passe
          </p>
          <p className="settings-info">
            📧 Résumés hebdomadaires envoyés automatiquement via EmailJS
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;