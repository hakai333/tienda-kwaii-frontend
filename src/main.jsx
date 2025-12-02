import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Nota la extensión .jsx
import './styles/kawaii.css'; 

// Renderiza el componente App en el elemento con id="root" en el HTML
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);