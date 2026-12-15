import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LoginPage, Profile } from '../features/auth';
import { Experiments, fetchExperiments, selectExperiments } from '../features/experiments';
import { Dashboard } from '../features/dashboard';
import { Analysis } from '../features/analysis';
import { Notifications } from '../features/notifications';

const pages = ['Dashboard', 'Experiments', 'Analysis', 'Notifications', 'Profile'];

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const user = useSelector((s) => s.auth.user);
  const { dark, list } = useSelector((s) => s.notifications);
  const { items, status } = useSelector(selectExperiments);
  const dispatch = useDispatch();

  useEffect(() => { document.body.className = dark ? 'dark' : ''; }, [dark]);
  useEffect(() => { if (user && status === 'idle') dispatch(fetchExperiments()); }, [user, status, dispatch]);

  if (!user) return <LoginPage />;
  const views = {
    Dashboard: <Dashboard results={items.filter((e) => e.status === 'done')} />,
    Experiments: <Experiments />, Analysis: <Analysis />,
    Notifications: <Notifications />, Profile: <Profile />,
  };
  return (
    <>
      <h1>CodeSwitch Lab</h1>
      <nav>{pages.map((p) => (
        <button key={p} aria-current={p === page} onClick={() => setPage(p)}>
          {p}{p === 'Notifications' && ` (${list.length})`}
        </button>
      ))}</nav>
      {views[page]}
    </>
  );
}
