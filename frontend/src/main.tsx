import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/jost';
import { Demo } from '@/components/editorial-showcase-demo';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="grid min-h-svh place-items-start justify-items-center p-3 sm:items-center sm:p-6 lg:p-8">
      <Demo />
    </main>
  </StrictMode>,
);
