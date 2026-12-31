import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Cache the app shell so the web admin can reopen after its first online visit.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js').catch((error) => {
      console.warn('Offline app-shell registration failed:', error);
    });
  });
}

// Reset link that landed on the wrong page: forward it to the admin screen
if (window.location.hash.includes('type=recovery') && window.location.pathname !== '/admin') {
  window.location.replace(`/admin${window.location.hash}`);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
