import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const container = document.getElementById('root');
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  // Graceful fallback for non-browser environments or missing container
  // eslint-disable-next-line no-console
  console.error('Root container not found: unable to mount React app');
}
