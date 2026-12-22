import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/chakra-petch/latin-600.css';
import '@fontsource/chakra-petch/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import App from './App.tsx';
import { LangProvider } from './i18n.tsx';
import './index.css';

// Left behind by earlier versions; the language is in the address now.
try {
  localStorage.removeItem('mjp-lang');
} catch {
  /* storage is blocked, so there is nothing to remove */
}

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <LangProvider path={window.location.pathname}>
      <App />
    </LangProvider>
  </StrictMode>
);

// The build ships finished pages; `npm run dev` starts from an empty one.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
