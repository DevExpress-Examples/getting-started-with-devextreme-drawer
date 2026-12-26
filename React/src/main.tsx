import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import config from 'devextreme/core/config';
import './index.css';
import App from './App.tsx';
import { licenseKey } from './devextreme-license';

config({ licenseKey });

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
