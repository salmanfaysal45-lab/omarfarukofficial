import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

// Firebase config shim: the app reads __firebase_config / __app_id globals
// (originally injected by Gemini Canvas). In production these come from
// VITE_FIREBASE_CONFIG (JSON string) and VITE_APP_ID env vars — see .env.example.
const w = window as unknown as Record<string, unknown>;
if (import.meta.env.VITE_FIREBASE_CONFIG) {
  w.__firebase_config = import.meta.env.VITE_FIREBASE_CONFIG;
}
if (import.meta.env.VITE_APP_ID) {
  w.__app_id = import.meta.env.VITE_APP_ID;
}

(async () => {
  const { default: App } = await import('./App');
  createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
})();
