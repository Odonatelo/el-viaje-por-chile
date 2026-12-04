import { createRoot } from 'react-dom/client';
import { ChiloeCrossword } from './components/ChiloeCrossword';
import './index.css';

document.querySelectorAll<HTMLElement>('[data-chiloe-crossword]').forEach((host) => {
  createRoot(host).render(<ChiloeCrossword routeId={host.dataset.chiloeCrossword ?? ''} language="en" />);
});
