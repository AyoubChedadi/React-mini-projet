import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activities: [],
  weeklyGoal: 300, // minutes par semaine
};

const fitTrackerSlice = createSlice({
  name: 'fitTracker',
  initialState,
  reducers: {
    addActivity: (state, action) => {
      state.activities.push(action.payload);
    },
    setWeeklyGoal: (state, action) => {
      state.weeklyGoal = action.payload;
    },
    removeActivity: (state, action) => {
      state.activities = state.activities.filter(
        activity => activity.id !== action.payload
      );
    },
    clearAllData: (state) => {
      state.activities = [];
      state.weeklyGoal = 300;
    },
    loadUserData: (state, action) => {
      state.activities = action.payload.activities || [];
      state.weeklyGoal = action.payload.weeklyGoal || 300;
    },
  },
});

export const { addActivity, setWeeklyGoal, removeActivity, clearAllData, loadUserData } = fitTrackerSlice.actions;

// Sélecteurs
export const selectActivities = (state) => state.fitTracker.activities;
export const selectWeeklyGoal = (state) => state.fitTracker.weeklyGoal;

// Sélecteur pour les activités de la semaine
export const selectWeekActivities = (state) => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay() + 1); // Lundi
  weekStart.setHours(0, 0, 0, 0);

  return state.fitTracker.activities.filter(activity => {
    const activityDate = new Date(activity.date);
    return activityDate >= weekStart;
  });
};

export default fitTrackerSlice.reducer;
