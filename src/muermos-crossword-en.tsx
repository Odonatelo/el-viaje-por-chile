import { GuideFeedback } from './components/GuideFeedback';
import { createRoot } from 'react-dom/client';
import { LosMuermosCrossword } from './components/LosMuermosCrossword';
import './index.css';

const host = document.getElementById('los-muermos-crossword-root');
if (host) createRoot(host).render(<LosMuermosCrossword language="en" />);

const feedback = document.getElementById('los-muermos-feedback-root');
if (feedback) createRoot(feedback).render(<GuideFeedback language="en" tourId="tour-los-muermos-paraiso-perdido" />);
