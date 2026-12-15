// One predictable lifecycle for every request: idle -> loading -> success | error
export const initialAsync = { status: 'idle', error: null };

export function addAsyncCases(builder, thunk, onSuccess) {
  builder
    .addCase(thunk.pending, (s) => { s.status = 'loading'; s.error = null; })
    .addCase(thunk.fulfilled, (s, a) => { s.status = 'success'; onSuccess(s, a); })
    .addCase(thunk.rejected, (s, a) => { s.status = 'error'; s.error = a.error.message; });
}
