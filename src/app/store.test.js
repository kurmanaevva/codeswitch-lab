import { expect, test } from 'vitest';
import { createAppStore } from './store';
import { login } from '../features/auth/authSlice';
import { analyze } from '../features/analysis';
import { fetchExperiments } from '../features/experiments';
import { api } from '../shared/api';

test('success path notifies another feature', async () => {
  const store = createAppStore(api);
  await store.dispatch(analyze('Астанада КазНУ'));
  expect(store.getState().analysis.status).toBe('success');
  expect(store.getState().notifications.list).toHaveLength(1);
});

test('error states, with an injected fake API', async () => {
  const fail = async () => { throw new Error('boom'); };
  const store = createAppStore({ login: fail, getExperiments: fail });
  await store.dispatch(login({}));
  await store.dispatch(fetchExperiments());
  expect(store.getState().auth.status).toBe('error');
  expect(store.getState().experiments.error).toBe('boom');
});
