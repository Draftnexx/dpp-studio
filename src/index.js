import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// Prefer explicit .jsx import to ensure we load the Router-based App
import App from './App.jsx';

// Mount React App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
