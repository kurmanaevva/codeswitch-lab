// Presenter only: receives data through props, knows nothing about other features.
import { Card } from '../../shared/ui';

export function Dashboard({ results }) {
  const avg = (key) => results.length
    ? (results.reduce((sum, r) => sum + r[key], 0) / results.length * 100).toFixed(1) + '%' : '–';
  return (
    <Card title="Monolingual vs code-switched quality (demo data)">
      <div className="stats">
        <div><strong>{results.length}</strong>Finished experiments</div>
        <div><strong>{avg('mono')}</strong>Average monolingual</div>
        <div><strong>{avg('mixed')}</strong>Average code-switched</div>
      </div>
      {results.map((r) => (
        <div className="row" key={r.id}>
          <strong>{r.model} · {r.task}</strong> — gap {((r.mono - r.mixed) * 100).toFixed(1)} points
          <div className="bar" style={{ width: `${r.mono * 100}%` }}>{Math.round(r.mono * 100)}%</div>
          <div className="bar mixed" style={{ width: `${r.mixed * 100}%` }}>{Math.round(r.mixed * 100)}%</div>
        </div>
      ))}
    </Card>
  );
}
