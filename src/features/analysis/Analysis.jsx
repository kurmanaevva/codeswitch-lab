import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { analyze } from './analysisSlice';
import { AsyncView, Card } from '../../shared/ui';

export default function Analysis() {
  const [text, setText] = useState('Завтра Астанада экзамен в КазНУ');
  const { result, status, error } = useSelector((s) => s.analysis);
  const dispatch = useDispatch();
  return (
    <Card title="NER and search (mock: dictionary and word overlap, no ML model)">
      <textarea rows="3" value={text} onChange={(e) => setText(e.target.value)} />
      <button disabled={!text.trim() || status === 'loading'} onClick={() => dispatch(analyze(text))}>Analyze</button>
      <AsyncView status={status} error={error}>
        {result && <>
          <h3>Entities</h3>
          <ul>{result.entities.map((e, i) => <li key={i}>{e.text}: {e.type}</li>)}</ul>
          <h3>Similar documents</h3>
          <ul>{result.hits.map((h) => <li key={h.doc}>{h.doc} ({h.score})</li>)}</ul>
        </>}
      </AsyncView>
    </Card>
  );
}
