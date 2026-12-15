// Composition root: the only place that knows about all features.
import { combineReducers, configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth';
import { experimentsReducer, runExperiment } from '../features/experiments';
import { analysisReducer, analyze } from '../features/analysis';
import { notificationsReducer, notify } from '../features/notifications';

export function createAppStore(api) {
  const listener = createListenerMiddleware();
  // Cross-feature communication without direct imports between features
  listener.startListening({ actionCreator: runExperiment.fulfilled,
    effect: (a, { dispatch }) => { dispatch(notify(`${a.payload.model}: experiment finished`)); } });
  listener.startListening({ actionCreator: analyze.fulfilled,
    effect: (a, { dispatch }) => { dispatch(notify(`Analysis: ${a.payload.entities.length} entities found`)); } });

  return configureStore({
    reducer: combineReducers({ auth: authReducer, experiments: experimentsReducer,
      analysis: analysisReducer, notifications: notificationsReducer }),
    middleware: (d) => d({ thunk: { extraArgument: api } }).prepend(listener.middleware), // dependency injection
  });
}
