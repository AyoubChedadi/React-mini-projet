import React from 'react';
import { useSelector } from 'react-redux';
import { selectActivities } from '../redux/slices/fitTrackerSlice';

const ActivitiesList = () => {
  const activities = useSelector(selectActivities);

  const getActivityIcon = (type) => {
    const icons = {
      course: '🏃',
      velo: '🚴',
      natation: '🏊',
      musculation: '💪',
      yoga: '🧘',
      marche: '🚶'
    };
    return icons[type] || '🏃';
  };

  const getActivityLabel = (type) => {
    const labels = {
      course: 'Course à pied',
      velo: 'Vélo',
      natation: 'Natation',
      musculation: 'Musculation',
      yoga: 'Yoga',
      marche: 'Marche'
    };
    return labels[type] || type;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Trier par date décroissante
  const sortedActivities = [...activities].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="card activities-full-width">
      <h2>
        <span className="icon">📋</span>
        Historique des Activités
      </h2>
      
      {sortedActivities.length === 0 ? (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/>
          </svg>
          <p>Aucune activité enregistrée</p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
            Commencez à ajouter vos activités sportives !
          </p>
        </div>
      ) : (
        <div className="activities-list">
          {sortedActivities.map(activity => (
            <div key={activity.id} className="activity-item">
              <div className="activity-info">
                <div className="activity-type">
                  {getActivityIcon(activity.type)} {getActivityLabel(activity.type)}
                </div>
                <div className="activity-details">
                  {formatDate(activity.date)}
                  {activity.distance && ` • ${activity.distance} km`}
                </div>
              </div>
              <div className="activity-duration">
                {activity.duration} min
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivitiesList;
