import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { addAsyncCases, initialAsync } from '../../shared/asyncState';

export const fetchExperiments = createAsyncThunk('experiments/fetch', (fail, { extra }) => extra.getExperiments(fail));
export const runExperiment = createAsyncThunk('experiments/run', (id, { extra }) => extra.runExperiment(id));

const slice = createSlice({
  name: 'experiments',
  initialState: { items: [], runningId: null, ...initialAsync },
  reducers: {},
  extraReducers: (b) => {
    addAsyncCases(b, fetchExperiments, (s, a) => { s.items = a.payload; });
    b.addCase(runExperiment.pending, (s, a) => { s.runningId = a.meta.arg; })
      .addCase(runExperiment.fulfilled, (s, a) => {
        s.runningId = null;
        s.items = s.items.map((e) => (e.id === a.payload.id ? a.payload : e));
      })
      .addCase(runExperiment.rejected, (s) => { s.runningId = null; });
  },
});
export default slice.reducer;
export const selectExperiments = (s) => s.experiments;
