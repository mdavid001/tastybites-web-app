import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { DarkModeProvider } from './context/DarkModeContext'; // ✅ Import this

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <DarkModeProvider> {/* ✅ Wrap App in this */}
      <App />
    </DarkModeProvider>
  </React.StrictMode>
);

reportWebVitals();
