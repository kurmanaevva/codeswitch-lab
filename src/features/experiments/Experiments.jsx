// Container / Presenter pair
import { useDispatch, useSelector } from 'react-redux';
import { fetchExperiments, runExperiment, selectExperiments } from './experimentsSlice';
import { AsyncView, Card } from '../../shared/ui';

function ExperimentTable({ items, runningId, onRun }) {
  return (
    <table>
      <thead><tr><th>Model</th><th>Task</th><th>Status</th><th /></tr></thead>
      <tbody>{items.map((e) => (
        <tr key={e.id}>
          <td>{e.model}</td><td>{e.task}</td><td><span className={`badge ${e.status}`}>{e.status}</span></td>
          <td>{e.status === 'planned' &&
            <button disabled={runningId !== null} onClick={() => onRun(e.id)}>{runningId === e.id ? 'Running…' : 'Run'}</button>}</td>
        </tr>
      ))}</tbody>
    </table>
  );
}

export default function Experiments() {
  const { items, runningId, status, error } = useSelector(selectExperiments);
  const dispatch = useDispatch();
  return (
    <Card title="Experiments">
      <button onClick={() => dispatch(fetchExperiments())}>Reload</button>{' '}
      <button onClick={() => dispatch(fetchExperiments(true))}>Simulate error</button>
      <AsyncView status={status} error={error} onRetry={() => dispatch(fetchExperiments())}>
        <ExperimentTable items={items} runningId={runningId} onRun={(id) => dispatch(runExperiment(id))} />
      </AsyncView>
    </Card>
  );
}
