import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './i18n'; // must be before ./index.css so i18n is ready
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
