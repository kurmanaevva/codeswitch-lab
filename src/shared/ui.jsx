export const Card = ({ title, children }) => <section className="card"><h2>{title}</h2>{children}</section>;

export function AsyncView({ status, error, onRetry, children }) {
  if (status === 'loading') return <p role="status">Loading…</p>;
  if (status === 'error')
    return <p role="alert" className="error">{error} {onRetry && <button onClick={onRetry}>Retry</button>}</p>;
  return children;
}
