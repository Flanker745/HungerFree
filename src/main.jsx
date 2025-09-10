import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// This finds the 'root' div in your public/index.html file
const rootElement = document.getElementById('root');

// This creates the main React root for the application
const root = ReactDOM.createRoot(rootElement);

// This renders your entire App component inside the root element
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);