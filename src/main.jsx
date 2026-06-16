import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import "./styles/variables.css";
import "./styles/global.css";

import App from './App.jsx';
import { CursorProvider } from './context/CursorProvider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CursorProvider>
      <App />
    </CursorProvider>
  </StrictMode>,
);