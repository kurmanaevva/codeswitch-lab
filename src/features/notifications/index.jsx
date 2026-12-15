// Notifications and user settings
import { createSlice, nanoid } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { Card } from '../../shared/ui';

const slice = createSlice({
  name: 'notifications',
  initialState: { list: [], enabled: true, dark: false },
  reducers: {
    notify: {
      prepare: (message) => ({ payload: { id: nanoid(), message } }),
      reducer: (s, a) => { if (s.enabled) s.list.unshift(a.payload); },
    },
    clear: (s) => { s.list = []; },
    toggle: (s, a) => { s[a.payload] = !s[a.payload]; },
  },
});
export const { notify, clear, toggle } = slice.actions;
export const notificationsReducer = slice.reducer;

export function Notifications() {
  const { list, enabled, dark } = useSelector((s) => s.notifications);
  const dispatch = useDispatch();
  const option = (key, value, label) => (
    <label><input type="checkbox" checked={value} onChange={() => dispatch(toggle(key))} /> {label} </label>
  );
  return (
    <Card title="Notifications and settings">
      {option('enabled', enabled, 'Notifications')} {option('dark', dark, 'Dark theme')}
      <ul>{list.map((n) => <li key={n.id}>{n.message}</li>)}</ul>
      <button onClick={() => dispatch(clear())}>Clear</button>
    </Card>
  );
}
