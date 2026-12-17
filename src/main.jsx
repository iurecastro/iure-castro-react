import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// ===== ÍCONES =====
import 'boxicons/css/boxicons.min.css';           // bx bx-envelope, bx bx-map, etc.
import 'bootstrap-icons/font/bootstrap-icons.css'; // bi bi-linkedin, bi bi-github, etc.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);