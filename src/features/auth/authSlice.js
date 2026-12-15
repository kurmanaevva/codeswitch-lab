import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { addAsyncCases, initialAsync } from '../../shared/asyncState';

export const login = createAsyncThunk('auth/login', (credentials, { extra }) => extra.login(credentials));

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, ...initialAsync },
  reducers: {
    logout: () => ({ user: null, ...initialAsync }),
    rename: (s, a) => { s.user.name = a.payload; },
  },
  extraReducers: (b) => addAsyncCases(b, login, (s, a) => { s.user = a.payload; }),
});
export const { logout, rename } = slice.actions;
export default slice.reducer;
