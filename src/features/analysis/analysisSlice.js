import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { addAsyncCases, initialAsync } from '../../shared/asyncState';

export const analyze = createAsyncThunk('analysis/run', (text, { extra }) => extra.analyze(text));

const slice = createSlice({
  name: 'analysis',
  initialState: { result: null, ...initialAsync },
  reducers: {},
  extraReducers: (b) => addAsyncCases(b, analyze, (s, a) => { s.result = a.payload; }),
});
export default slice.reducer;
