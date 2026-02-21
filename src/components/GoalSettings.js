import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWeeklyGoal, selectWeeklyGoal } from '../redux/slices/fitTrackerSlice';

const GoalSettings = () => {
  const dispatch = useDispatch();
  const currentGoal = useSelector(selectWeeklyGoal);
  const [goal, setGoal] = useState(currentGoal);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goal && parseFloat(goal) > 0) {
      dispatch(setWeeklyGoal(parseFloat(goal)));
    }
  };

  return (
    <div className="card">
      <h2>
        <span className="icon">🎯</span>
        Objectif Hebdomadaire
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Minutes d'activité par semaine</label>
          <input 
            type="number" 
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="ex: 300"
            required
            min="1"
          />
        </div>

        <button type="submit" className="btn">
          Mettre à jour l'objectif
        </button>
      </form>

      <div className="goal-badges">
        <div className="badge badge-info">
          Objectif actuel: {currentGoal} min/semaine
        </div>
        <div className="badge badge-warning">
          Recommandation OMS: 150 min/semaine
        </div>
      </div>
    </div>
  );
};

export default GoalSettings;
