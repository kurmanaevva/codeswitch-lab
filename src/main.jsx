import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createAppStore } from './app/store';
import { api } from './shared/api';
import App from './app/App';
import './shared/styles.css';

createRoot(document.getElementById('root')).render(
  <Provider store={createAppStore(api)}><App /></Provider>
);
