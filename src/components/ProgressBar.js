import React from 'react';
import { useSelector } from 'react-redux';
import { selectWeekActivities, selectWeeklyGoal } from '../redux/slices/fitTrackerSlice';

const ProgressBar = () => {
  const weekActivities = useSelector(selectWeekActivities);
  const weeklyGoal = useSelector(selectWeeklyGoal);

  const totalMinutes = weekActivities.reduce((sum, activity) => sum + activity.duration, 0);
  const totalDistance = weekActivities.reduce((sum, activity) => sum + (activity.distance || 0), 0);
  const progressPercentage = Math.min((totalMinutes / weeklyGoal) * 100, 100);
  const isGoalReached = totalMinutes >= weeklyGoal;

  return (
    <div className="card progress-section">
      <div className="progress-header">
        <h2>
          <span className="icon">📊</span>
          Progression Hebdomadaire
        </h2>
        <div className="progress-stats">
          <div className="stat-item">
            <span className="stat-label">Minutes</span>
            <span className="stat-value">{totalMinutes}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Distance (km)</span>
            <span className="stat-value">{totalDistance.toFixed(1)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Activités</span>
            <span className="stat-value">{weekActivities.length}</span>
          </div>
        </div>
      </div>

      <div className="progress-bar-container">
        <div 
          className="progress-bar" 
          style={{ width: `${progressPercentage}%` }}
        >
          {progressPercentage > 10 && `${progressPercentage.toFixed(0)}%`}
        </div>
      </div>

      <div className="progress-text">
        {totalMinutes} / {weeklyGoal} minutes
        {isGoalReached && ' 🎉 Objectif atteint !'}
      </div>

      {isGoalReached && (
        <div className="goal-badges">
          <div className="badge badge-success">
            ✅ Félicitations ! Vous avez atteint votre objectif hebdomadaire !
          </div>
        </div>
      )}

      {!isGoalReached && totalMinutes > 0 && (
        <div className="goal-badges">
          <div className="badge badge-info">
            Plus que {weeklyGoal - totalMinutes} minutes pour atteindre votre objectif !
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
