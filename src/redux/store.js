import { configureStore } from '@reduxjs/toolkit';
import fitTrackerReducer from './slices/fitTrackerSlice';

export const store = configureStore({
  reducer: {
    fitTracker: fitTrackerReducer,
  },
});

export default store;
